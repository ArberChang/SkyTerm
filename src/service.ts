/**
 * SkyTerm 宿主服务：会话注册 + 适配器分发 + 审计 + 输出背压。
 *
 * 通过 TypertRemoteService 暴露给客户端（design.md §5、§6）：
 * - connect / send / close / list / config / saveConfig  直接 Remote 方法
 * - attach  流式方法，回推数据/状态，接受上行输入
 *
 * 资源消耗控制：会话输出统一走有界 outbox（maxBufferedBytes），
 * 超限丢弃最旧帧、保留最新画面，主机刷屏不撑爆内存；无轮询，纯事件驱动。
 */

import { randomUUID } from 'node:crypto'
import { Remote, TypertRemoteService, type RemoteStream } from '@deepseek-ai/dsh-typert-protocol'
import type { Config } from './config.ts'
import type { ConnectionPolicy, ConnectOptions, EtermSessionSnapshot, EtermStatus, ServerProfile, SkinMode } from './types.ts'
import type { EtermAdapter } from './adapters/adapter.ts'
import { OfflineAdapter } from './adapters/offline.ts'
import { TcpAdapter } from './adapters/tcp.ts'
import { GatewayAdapter } from './adapters/gateway.ts'
import { ConnectionRegistry, resolveServer } from './security/registry.ts'
import { AuditLog } from './security/audit.ts'
import { isDangerous } from './eterm/commands.ts'

/** 回推给客户端的一帧。 */
export type SkyTermFrame =
  | { readonly type: 'output'; readonly data: string }
  | { readonly type: 'status'; readonly status: EtermStatus; readonly error?: string }

/** 客户端上行的输入。 */
export interface SkyTermInput {
  readonly data: string
}

/** 单帧字节估算（用于背压记账）。 */
function frameSize(frame: SkyTermFrame): number {
  return frame.type === 'output' ? frame.data.length : 64
}

interface ActiveSession {
  readonly sessionId: string
  readonly adapter: EtermAdapter
  snapshot: EtermSessionSnapshot
  readonly opts: ConnectOptions
  /** 唯一输出缓冲（有界），attach 前暂存、attach 后实时消费。 */
  readonly outbox: SkyTermFrame[]
  outboxBytes: number
  readonly maxBufferedBytes: number
  /** 唤醒 attach 生成器。 */
  wake: (() => void) | undefined
  closed: boolean
}

/** 生效配置（从 Volatile 配置播种，可运行时编辑）。 */
export interface EffectiveConfig {
  readonly servers: readonly ServerProfile[]
  readonly defaultMode: 'offline' | 'online'
  readonly cols: number
  readonly rows: number
  readonly skin: SkinMode
  readonly fontSize: number
  readonly auditEnabled: boolean
  readonly policy: ConnectionPolicy
}

function seedConfig(config: Config): EffectiveConfig {
  return {
    servers: config.servers.get(),
    defaultMode: config.defaultMode.get(),
    cols: config.cols.get(),
    rows: config.rows.get(),
    skin: config.skin.get(),
    fontSize: config.fontSize.get(),
    auditEnabled: config.auditEnabled.get(),
    policy: config.policy.get(),
  }
}

declare module '@deepseek-ai/cordis' {
  interface Context {
    skyterm: SkyTermService
  }
}

export class SkyTermService extends TypertRemoteService {
  static inject = ['typert']

  private readonly registry = new ConnectionRegistry()
  private readonly audit = new AuditLog()
  private readonly sessions = new Map<string, ActiveSession>()
  private effective: EffectiveConfig

  constructor(ctx: import('@deepseek-ai/cordis').Context, private readonly config: Config) {
    super(ctx, 'skyterm')
    this.effective = seedConfig(config)
    this.audit.setEnabled(config.auditEnabled.get())
    ctx.on('loader/volatile-update', () => {
      this.effective = seedConfig(config)
      this.audit.setEnabled(config.auditEnabled.get())
    })
  }

  /** 当前所有会话快照。 */
  @Remote
  list(): EtermSessionSnapshot[] {
    return [...this.sessions.values()].map((s) => s.snapshot)
  }

  /** 当前配置快照（供客户端工具栏/设置读取）。 */
  @Remote
  config(): EffectiveConfig {
    return this.effective
  }

  /** 运行时保存配置（设置卡编辑入口），合并到生效配置。 */
  @Remote
  saveConfig(patch: Partial<EffectiveConfig>): EffectiveConfig {
    this.effective = { ...this.effective, ...patch }
    this.audit.record({ event: 'register', mode: 'online', detail: '保存配置' })
    return this.effective
  }

  /** 建立连接（离线或在线）。 */
  @Remote
  async connect(opts: ConnectOptions, signal: AbortSignal): Promise<EtermSessionSnapshot> {
    signal.throwIfAborted()
    const sessionId = randomUUID()

    // 在线模式需校验服务器登记与账号权限。
    let serverName: string | undefined
    if (opts.mode === 'online') {
      if (!opts.serverId) throw new Error('在线模式需指定已登记服务器')
      const server = resolveServer(this.effective.servers, opts.serverId)
      if (!server) throw new Error(`未登记的服务器: ${opts.serverId}`)
      if (opts.account && !this.registry.canConnect(opts.account, opts.serverId)) {
        this.audit.record({ event: 'deny', mode: 'online', serverId: opts.serverId, account: opts.account, detail: '权限校验失败' })
        throw new Error('账号无权限连接该服务器')
      }
      serverName = server.name
    }

    const adapter = this.createAdapter(opts)
    const snapshot: EtermSessionSnapshot = {
      sessionId, status: 'connecting', mode: opts.mode, serverId: opts.serverId, serverName,
    }
    const session: ActiveSession = {
      sessionId, adapter, snapshot, opts,
      outbox: [], outboxBytes: 0,
      maxBufferedBytes: this.effective.policy.maxBufferedBytes,
      wake: undefined, closed: false,
    }
    this.sessions.set(sessionId, session)

    adapter.onData((data) => this.push(session, { type: 'output', data }))
    adapter.onStatus((status, error) => {
      session.snapshot = { ...session.snapshot, status }
      this.push(session, { type: 'status', status, error: error?.message })
    })

    this.audit.record({ event: 'connect', mode: opts.mode, serverId: opts.serverId, account: opts.account, detail: sessionId })
    await adapter.connect(opts, opts.serverId ? resolveServer(this.effective.servers, opts.serverId) : undefined)
    return session.snapshot
  }

  /** 发送指令。 */
  @Remote
  send(sessionId: string, data: string): void {
    const session = this.sessions.get(sessionId)
    if (!session) throw new Error(`会话不存在: ${sessionId}`)
    if (session.snapshot.mode === 'online' && isDangerous(data) && !this.registry.canRunDangerous(session.opts.account ?? '')) {
      this.audit.record({ event: 'deny', mode: 'online', serverId: session.opts.serverId, account: session.opts.account, detail: `危险指令被拒: ${data}` })
      throw new Error('危险指令需管理员权限确认')
    }
    this.audit.record({ event: 'command', mode: session.snapshot.mode, serverId: session.opts.serverId, account: session.opts.account, detail: data })
    session.adapter.send(data)
  }

  /** 关闭会话。 */
  @Remote
  async close(sessionId: string): Promise<void> {
    const session = this.sessions.get(sessionId)
    if (!session) return
    this.sessions.delete(sessionId)
    session.closed = true
    session.wake?.() // 唤醒 attach 让它结束
    this.audit.record({ event: 'disconnect', mode: session.snapshot.mode, serverId: session.opts.serverId, account: session.opts.account, detail: sessionId })
    await session.adapter.close()
  }

  /** 流式附加：从会话 outbox 逐帧回推，接受上行输入。 */
  @Remote({ mode: 'stream' })
  attach(sessionId: string, signal: AbortSignal): RemoteStream<SkyTermFrame, SkyTermInput> {
    const invocation = this.ctx.invocation
    if (invocation === undefined) throw new Error('attach requires a Remote invocation')
    const session = this.sessions.get(sessionId)
    if (!session) throw new Error(`会话不存在: ${sessionId}`)

    const uplink = invocation.uplink<SkyTermInput>()
    signal.addEventListener('abort', () => { session.wake?.() }, { once: true })

    return (async function* () {
      try {
        while (!signal.aborted && !session.closed) {
          const frame = session.outbox.shift()
          if (frame) {
            session.outboxBytes -= frameSize(frame)
            yield frame
            continue
          }
          await new Promise<void>((resolve) => { session.wake = resolve })
          session.wake = undefined
        }
      } finally {
        if (session.wake) {
          const w = session.wake
          session.wake = undefined
          w()
        }
      }
    })() as RemoteStream<SkyTermFrame, SkyTermInput>
  }

  /** 登记账号授权（供管理端调用）。 */
  registerGrant(grant: Parameters<ConnectionRegistry['register']>[0]): void {
    this.registry.register(grant)
    this.audit.record({ event: 'register', mode: 'online', account: grant.account, detail: `授权角色 ${grant.role}` })
  }

  /** 审计日志读取（供诊断导出）。 */
  get auditPath(): string {
    return this.audit.path
  }

  readAudit(): readonly import('./types.ts').AuditEntry[] {
    return this.audit.read()
  }

  private createAdapter(opts: ConnectOptions): EtermAdapter {
    if (opts.mode === 'offline') return new OfflineAdapter()
    const server = opts.serverId ? resolveServer(this.effective.servers, opts.serverId) : undefined
    if (server?.protocol === 'gateway') return new GatewayAdapter()
    return new TcpAdapter(this.effective.policy)
  }

  /** 入队一帧，带背压：超限丢最旧、保最新。 */
  private push(session: ActiveSession, frame: SkyTermFrame): void {
    const size = frameSize(frame)
    while (session.outboxBytes + size > session.maxBufferedBytes && session.outbox.length > 0) {
      const dropped = session.outbox.shift()!
      session.outboxBytes -= frameSize(dropped)
    }
    session.outbox.push(frame)
    session.outboxBytes += size
    session.wake?.()
  }
}
