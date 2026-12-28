/**
 * SkyTerm 客户端服务：封装 `ctx.remote.skyterm`（Typert 远程命名空间），
 * 提供连接/收发/状态订阅的 React-free 模型，供主面板组件消费。
 */

import { Service, type Context } from '@deepseek-ai/cordis'
import type { ClientRemote } from '@deepseek-ai/dsh-api-gateway/client'
import type { RemoteResult } from '@deepseek-ai/dsh-typert-protocol'
import { createSnapshotStore, type SnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { ConnectOptions, EtermSessionSnapshot, EtermStatus, ServerProfile, SkinMode, ConnectionPolicy } from '../types.ts'
import type { SkyTermFrame } from '../service.ts'

/** 客户端侧远程命名空间（由 Typert Gateway 生成）。 */
export type SkyTermRemote = ClientRemote['skyterm']

export interface SkyTermClientState {
  readonly snapshot: EtermSessionSnapshot | undefined
  readonly output: string
  readonly error: string | undefined
}

export interface SkyTermConfigState {
  readonly servers: readonly ServerProfile[]
  readonly defaultMode: 'offline' | 'online'
  readonly cols: number
  readonly rows: number
  readonly skin: SkinMode
  readonly fontSize: number
  readonly auditEnabled: boolean
  readonly policy: ConnectionPolicy
}

declare module '@deepseek-ai/cordis' {
  interface Context {
    skytermClient: SkyTermClient
  }
}

function valueOf<T>(result: RemoteResult<T>): T {
  // RemoteResult 是携带错误码的 Promise 包装；直接 await 后取值为最简路径。
  return result as unknown as T
}

export class SkyTermClient extends Service {
  static inject = ['remote', 'remote:skyterm']

  readonly state: SnapshotStore<SkyTermClientState> = createSnapshotStore<SkyTermClientState>({
    snapshot: undefined, output: '', error: undefined,
  })

  readonly config: SnapshotStore<SkyTermConfigState> = createSnapshotStore<SkyTermConfigState>({
    servers: [], defaultMode: 'offline', cols: 80, rows: 24, skin: 'follow-dsh', fontSize: 15, auditEnabled: true,
    policy: {
      heartbeatIntervalMs: 30_000, heartbeatString: '\r', heartbeatTimeoutMs: 90_000,
      keepAlive: true, keepAliveDelayMs: 30_000, reconnect: true, maxReconnect: 0,
      backoffBaseMs: 1_000, backoffMaxMs: 30_000, maxBufferedBytes: 2 * 1024 * 1024,
    },
  })

  private sessionId: string | undefined
  private readonly remote: SkyTermRemote

  constructor(ctx: Context) {
    super(ctx, 'skytermClient')
    this.remote = ctx.remote.skyterm
  }

  /** 拉取宿主配置快照。 */
  async refreshConfig(): Promise<void> {
    const cfg = valueOf(await this.remote.config())
    this.config.set(cfg)
  }

  /** 保存配置（设置卡编辑）。 */
  async saveConfig(patch: Partial<SkyTermConfigState>): Promise<void> {
    const cfg = valueOf(await this.remote.saveConfig(patch))
    this.config.set(cfg)
  }

  /** 建立连接。 */
  async connect(opts: ConnectOptions): Promise<void> {
    this.setState({ snapshot: undefined, output: '', error: undefined })
    const snapshot = valueOf(await this.remote.connect(opts, new AbortController().signal))
    this.sessionId = snapshot.sessionId
    this.setState({ snapshot, output: '', error: undefined })
    this.attach()
  }

  /** 发送指令。 */
  async send(data: string): Promise<void> {
    if (!this.sessionId) return
    valueOf(await this.remote.send(this.sessionId, data))
  }

  /** 断开。 */
  async disconnect(): Promise<void> {
    if (!this.sessionId) return
    await this.remote.close(this.sessionId)
    this.sessionId = undefined
    this.setState({ snapshot: { ...this.state.getSnapshot().snapshot!, status: 'closed' }, error: undefined })
  }

  /** 附加输出流：回推 output / status 帧。 */
  private attach(): void {
    const sessionId = this.sessionId
    if (!sessionId) return
    const stream = this.ctx.remote.$stream<SkyTermFrame>({
      name: 'SkyTerm output',
      open: async function* (this: SkyTermClient, signal: AbortSignal) {
        const handle = this.remote.attach(sessionId, signal)
        for await (const frame of handle) yield frame
      }.bind(this),
      ended: () => undefined,
      carrierFailed: () => undefined,
    })
    void this.consume(stream)
  }

  private async consume(stream: AsyncIterable<SkyTermFrame>): Promise<void> {
    for await (const frame of stream) {
      const prev = this.state.getSnapshot()
      if (frame.type === 'output') {
        this.setState({ output: prev.output + frame.data })
      } else if (frame.type === 'status') {
        this.setState({ snapshot: { ...prev.snapshot!, status: frame.status }, error: frame.error })
      }
    }
  }

  private setState(patch: Partial<SkyTermClientState>): void {
    const prev = this.state.getSnapshot()
    this.state.set({ ...prev, ...patch })
  }

  get status(): EtermStatus {
    return this.state.getSnapshot().snapshot?.status ?? 'idle'
  }
}
