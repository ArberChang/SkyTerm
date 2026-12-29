/**
 * SkyTerm 宿主：webServer HTTP + SSE 桥接，会话注册 + 适配器分发 + 审计 + 背压。
 *
 * 桥接方案对齐 dsh-task-board（已稳定运行的本地插件）：
 * - HTTP API：`/skyterm/api` —— connect/send/close/list/config/saveConfig
 * - SSE 流：`/skyterm/stream?sessionId=xxx` —— 宿主 → 客户端实时输出
 * - 版本兼容：`ctx.connection?.requestRejection` 存在才做旧版鉴权，
 *   新版本（0.2.3+）WebServer 已自行鉴权（特性检测，见 dsh-task-board）。
 */

import { randomUUID } from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Context } from '@deepseek-ai/cordis'
import type { ConnectOptions, EtermSessionSnapshot, EtermStatus, ServerProfile } from './types.ts'
import { loadConfig, saveConfig, mergeConfig, type SkyTermConfig } from './config.ts'
import type { EtermAdapter } from './adapters/adapter.ts'
import { OfflineAdapter } from './adapters/offline.ts'
import { TcpAdapter } from './adapters/tcp.ts'
import { GatewayAdapter } from './adapters/gateway.ts'
import { ConnectionRegistry, resolveServer } from './security/registry.ts'
import { AuditLog } from './security/audit.ts'
import { isDangerous } from './eterm/commands.ts'

export type SkyTermFrame =
  | { readonly type: 'output'; readonly data: string }
  | { readonly type: 'status'; readonly status: EtermStatus; readonly error?: string }

const API_ROUTE = '/skyterm/api'
const STREAM_ROUTE = '/skyterm/stream'
const MAX_BODY_BYTES = 1024 * 1024

function frameSize(frame: SkyTermFrame): number {
  return frame.type === 'output' ? frame.data.length : 64
}

interface ActiveSession {
  readonly sessionId: string
  readonly adapter: EtermAdapter
  snapshot: EtermSessionSnapshot
  readonly opts: ConnectOptions
  readonly outbox: SkyTermFrame[]
  outboxBytes: number
  readonly maxBufferedBytes: number
  readonly subscribers: Set<(frame: SkyTermFrame) => void>
  closed: boolean
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  if (res.writableEnded) return
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  res.end(body)
}

async function readJson<T>(req: IncomingMessage): Promise<T | undefined> {
  const declared = Number(req.headers['content-length'])
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
    req.resume()
    return undefined
  }
  let size = 0
  const chunks: Buffer[] = []
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    size += buf.length
    if (size > MAX_BODY_BYTES) return undefined
    chunks.push(buf)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf-8')) as T
  } catch {
    return undefined
  }
}

export class SkyTermHost {
  private config: SkyTermConfig = loadConfig()
  private readonly registry = new ConnectionRegistry()
  private readonly audit = new AuditLog()
  private readonly sessions = new Map<string, ActiveSession>()
  /** 版本兼容：旧版（<0.2.3）用 connection.requestRejection 鉴权。 */
  private legacyRejection: ((req: IncomingMessage) => number | undefined) | undefined

  apply(ctx: Context): void {
    // DSH 0.2.3+ 默认鉴权 Web 路由；旧版 runtime（下至 0.1.7-rc.2）需手动调用。
    this.legacyRejection = (req) => {
      const connection = ctx.get('connection') as { requestRejection?: (arg: { headers: IncomingMessage['headers'] }) => number } | undefined
      if (typeof connection?.requestRejection !== 'function') return undefined
      return connection.requestRejection({ headers: req.headers })
    }

    ctx.effect(() => ctx.webServer.register({
      kind: 'prefix',
      path: API_ROUTE,
      handler: (req, res) => this.handleApi(req, res),
    }), 'dsh-skyterm: HTTP API')

    ctx.effect(() => ctx.webServer.register({
      kind: 'prefix',
      path: STREAM_ROUTE,
      handler: (req, res) => this.handleStream(req, res),
    }), 'dsh-skyterm: SSE stream')

    // 卸载时关闭所有会话。
    ctx.effect(() => () => {
      for (const session of this.sessions.values()) {
        session.closed = true
        void session.adapter.close()
      }
      this.sessions.clear()
    }, 'dsh-skyterm: cleanup')
  }

  private reject(req: IncomingMessage, res: ServerResponse): boolean {
    const status = this.legacyRejection?.(req)
    if (status === undefined) return false
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' })
    res.end(status === 401 ? 'unauthorized' : 'forbidden')
    return true
  }

  private async handleApi(req: IncomingMessage, res: ServerResponse): Promise<void> {
    if (this.reject(req, res)) return
    if (req.method === 'OPTIONS') {
      res.writeHead(204, { Allow: 'POST, OPTIONS' })
      res.end()
      return
    }
    if (req.method !== 'POST') {
      sendJson(res, 405, { ok: false, error: 'method_not_allowed' })
      return
    }
    const body = await readJson<Record<string, unknown>>(req)
    if (body === undefined || typeof body.action !== 'string') {
      sendJson(res, 400, { ok: false, error: 'invalid_request' })
      return
    }
    try {
      const result = await this.dispatch(body)
      sendJson(res, 200, { ok: true, ...result })
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : String(error) })
    }
  }

  private async dispatch(body: Record<string, unknown>): Promise<Record<string, unknown>> {
    switch (body.action) {
      case 'connect':
        return { snapshot: await this.connect(body as unknown as ConnectOptions & { account?: string }) }
      case 'send':
        this.send(String(body.sessionId), String(body.data))
        return {}
      case 'close':
        await this.close(String(body.sessionId))
        return {}
      case 'list':
        return { sessions: [...this.sessions.values()].map((s) => s.snapshot) }
      case 'config':
        return { config: this.config }
      case 'saveConfig':
        this.config = saveConfig(mergeConfig(this.config, body.config as Partial<SkyTermConfig>))
        return { config: this.config }
      case 'audit':
        return { entries: this.audit.read().slice(-300) }
      default:
        throw new Error(`未知操作: ${String(body.action)}`)
    }
  }

  private async connect(opts: ConnectOptions & { account?: string }): Promise<EtermSessionSnapshot> {
    const sessionId = randomUUID()
    let serverName: string | undefined

    if (opts.mode === 'online') {
      if (!opts.serverId) throw new Error('在线模式需指定已登记服务器')
      const server = resolveServer(this.config.servers, opts.serverId)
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
      maxBufferedBytes: this.config.policy.maxBufferedBytes,
      subscribers: new Set(), closed: false,
    }
    this.sessions.set(sessionId, session)

    adapter.onData((data) => this.push(session, { type: 'output', data }))
    adapter.onStatus((status, error) => {
      session.snapshot = { ...session.snapshot, status }
      this.push(session, { type: 'status', status, error: error?.message })
    })

    this.audit.record({ event: 'connect', mode: opts.mode, serverId: opts.serverId, account: opts.account, detail: sessionId })
    await adapter.connect(opts, opts.serverId ? resolveServer(this.config.servers, opts.serverId) : undefined)
    return session.snapshot
  }

  private send(sessionId: string, data: string): void {
    const session = this.sessions.get(sessionId)
    if (!session) throw new Error(`会话不存在: ${sessionId}`)
    if (session.snapshot.mode === 'online' && isDangerous(data) && !this.registry.canRunDangerous(session.opts.account ?? '')) {
      this.audit.record({ event: 'deny', mode: 'online', serverId: session.opts.serverId, account: session.opts.account, detail: `危险指令被拒: ${data}` })
      throw new Error('危险指令需管理员权限确认')
    }
    this.audit.record({ event: 'command', mode: session.snapshot.mode, serverId: session.opts.serverId, account: session.opts.account, detail: data })
    session.adapter.send(data)
  }

  private async close(sessionId: string): Promise<void> {
    const session = this.sessions.get(sessionId)
    if (!session) return
    this.sessions.delete(sessionId)
    session.closed = true
    this.audit.record({ event: 'disconnect', mode: session.snapshot.mode, serverId: session.opts.serverId, account: session.opts.account, detail: sessionId })
    await session.adapter.close()
  }

  /** SSE 流式输出。 */
  private handleStream(req: IncomingMessage, res: ServerResponse): void {
    if (this.reject(req, res)) return
    const url = new URL(req.url ?? '/', 'http://skyterm.invalid')
    const sessionId = url.searchParams.get('sessionId')
    const session = sessionId ? this.sessions.get(sessionId) : undefined
    if (!session) {
      sendJson(res, 404, { ok: false, error: '会话不存在' })
      return
    }

    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',
    })
    res.write(': connected\n\n')

    const send = (frame: SkyTermFrame): void => {
      if (res.writableEnded) return
      res.write(`data: ${JSON.stringify(frame)}\n\n`)
    }

    // 先 flush 已有 outbox。
    while (session.outbox.length > 0) {
      const frame = session.outbox.shift()!
      session.outboxBytes -= frameSize(frame)
      send(frame)
    }
    session.subscribers.add(send)

    const heartbeat = setInterval(() => {
      if (res.writableEnded) return
      res.write(': keepalive\n\n')
    }, 25_000)
    heartbeat.unref?.()

    req.on('close', () => {
      clearInterval(heartbeat)
      session.subscribers.delete(send)
    })
  }

  private createAdapter(opts: ConnectOptions): EtermAdapter {
    if (opts.mode === 'offline') return new OfflineAdapter()
    const server = opts.serverId ? resolveServer(this.config.servers, opts.serverId) : undefined
    if (server?.protocol === 'gateway') return new GatewayAdapter()
    return new TcpAdapter(this.config.policy)
  }

  private push(session: ActiveSession, frame: SkyTermFrame): void {
    const size = frameSize(frame)
    while (session.outboxBytes + size > session.maxBufferedBytes && session.outbox.length > 0) {
      const dropped = session.outbox.shift()!
      session.outboxBytes -= frameSize(dropped)
    }
    session.outbox.push(frame)
    session.outboxBytes += size
    for (const sub of session.subscribers) sub(frame)
  }
}
