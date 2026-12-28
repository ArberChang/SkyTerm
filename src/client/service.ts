/**
 * SkyTerm 客户端服务：通过 fetch + EventSource 与宿主 HTTP/SSE 桥接通信。
 *
 * 零运行时依赖（不 extends cordis Service、不用 dsh-client-store），
 * 只用浏览器 fetch/EventSource + 简单订阅，确保 client bundle 的 factory
 * 只需 `require('react')`（与 dsh-task-board 相同的最小依赖面）。
 */

import type { ConnectOptions, EtermSessionSnapshot, ServerProfile, SkinMode, ConnectionPolicy } from '../types.ts'

const API = '/skyterm/api'
const STREAM = '/skyterm/stream'

export interface SkyTermSnapshot {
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

const DEFAULT_CONFIG: SkyTermConfigState = {
  servers: [], defaultMode: 'offline', cols: 80, rows: 24, skin: 'follow-dsh', fontSize: 15, auditEnabled: true,
  policy: {
    heartbeatIntervalMs: 30_000, heartbeatString: '\r', heartbeatTimeoutMs: 90_000,
    keepAlive: true, keepAliveDelayMs: 30_000, reconnect: true, maxReconnect: 0,
    backoffBaseMs: 1_000, backoffMaxMs: 30_000, maxBufferedBytes: 2 * 1024 * 1024,
  },
}

interface Frame {
  readonly type: 'output' | 'status'
  readonly data?: string
  readonly status?: string
  readonly error?: string
}

type Listener = (state: SkyTermSnapshot) => void

export class SkyTermClient {
  private stream: EventSource | undefined
  private state: SkyTermSnapshot = { snapshot: undefined, output: '', error: undefined }
  private readonly listeners = new Set<Listener>()
  private configCache: SkyTermConfigState = DEFAULT_CONFIG

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    listener(this.state)
    return () => this.listeners.delete(listener)
  }

  getState(): SkyTermSnapshot {
    return this.state
  }

  /** 建立连接，并打开 SSE 输出流。失败时把错误写入 state.error。 */
  async connect(opts: ConnectOptions): Promise<void> {
    this.disposeStream()
    this.setState({ snapshot: undefined, output: '', error: undefined })
    const res = await this.api('connect', opts)
    if (!res.ok) {
      this.setState({ error: String(res.error ?? '连接失败') })
      return
    }
    const snapshot = res.snapshot as EtermSessionSnapshot
    this.setState({ snapshot, output: '' })
    this.openStream(snapshot.sessionId)
  }

  /** 发送指令。 */
  async send(data: string): Promise<void> {
    const sessionId = this.state.snapshot?.sessionId
    if (!sessionId) return
    this.setState({ error: undefined })
    const res = await this.api('send', { sessionId, data })
    if (!res.ok) this.setState({ error: String(res.error ?? '发送失败') })
  }

  /** 断开。 */
  async disconnect(): Promise<void> {
    const sessionId = this.state.snapshot?.sessionId
    if (!sessionId) return
    await this.api('close', { sessionId })
    this.disposeStream()
    const snapshot = this.state.snapshot
    if (snapshot) this.setState({ snapshot: { ...snapshot, status: 'closed' } })
  }

  /** 拉取配置。 */
  async refreshConfig(): Promise<SkyTermConfigState> {
    const res = await this.api('config', {})
    if (res.ok) {
      this.configCache = res.config as SkyTermConfigState
      return this.configCache
    }
    return this.configCache
  }

  /** 保存配置。 */
  async saveConfig(patch: Partial<SkyTermConfigState>): Promise<SkyTermConfigState> {
    const res = await this.api('saveConfig', { config: patch })
    if (res.ok) {
      this.configCache = res.config as SkyTermConfigState
      return this.configCache
    }
    return this.configCache
  }

  private openStream(sessionId: string): void {
    this.disposeStream()
    const es = new EventSource(`${STREAM}?sessionId=${encodeURIComponent(sessionId)}`)
    this.stream = es
    es.onmessage = (event) => {
      try {
        this.applyFrame(JSON.parse(event.data) as Frame)
      } catch {
        // 忽略非 JSON 帧。
      }
    }
    // EventSource 断线自动重连，无需额外处理。
  }

  private applyFrame(frame: Frame): void {
    const prev = this.state
    if (frame.type === 'output' && frame.data !== undefined) {
      this.setState({ output: prev.output + frame.data })
    } else if (frame.type === 'status' && frame.status) {
      this.setState({
        snapshot: prev.snapshot ? { ...prev.snapshot, status: frame.status as EtermSessionSnapshot['status'] } : prev.snapshot,
        error: frame.error,
      })
    }
  }

  private disposeStream(): void {
    this.stream?.close()
    this.stream = undefined
  }

  private setState(patch: Partial<SkyTermSnapshot>): void {
    this.state = { ...this.state, ...patch }
    for (const listener of this.listeners) listener(this.state)
  }

  private async api(action: string, payload: Record<string, unknown>): Promise<Record<string, unknown>> {
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, ...payload }),
      })
      return (await res.json()) as Record<string, unknown>
    } catch (error) {
      return { ok: false, error: error instanceof Error ? error.message : '网络错误' }
    }
  }
}
