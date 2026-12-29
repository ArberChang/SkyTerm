/**
 * SkyTerm 客户端服务：多会话模型 + fetch / EventSource 桥接宿主 HTTP+SSE。
 *
 * 零运行时依赖（不 extends cordis Service、不用 dsh-client-store），
 * client bundle 只需 `require('react')` 与 `react/jsx-runtime`。
 */

import type { ConnectOptions, EtermSessionSnapshot, EtermStatus, ServerProfile, SkinMode, ConnectionPolicy, EtermSystem } from '../types.ts'
import type { AppearanceSettings } from './ParamSettings.ts'

const API = '/skyterm/api'
const STREAM = '/skyterm/stream'

/** 一个前端会话（对应宿主侧一个 ETERM 连接 + 一条 SSE 流）。 */
export interface SessionRecord {
  readonly id: string
  readonly title: string
  readonly mode: 'offline' | 'online'
  readonly serverId?: string
  readonly serverName?: string
  readonly system?: EtermSystem
  readonly account?: string
  readonly status: EtermStatus
  readonly output: string
  readonly error?: string
}

/** 客户端事件日志。 */
export interface LogEntry {
  readonly ts: number
  readonly level: 'info' | 'warn' | 'error'
  readonly text: string
}

export interface SkyTermClientState {
  readonly sessions: readonly SessionRecord[]
  readonly activeId: string | undefined
  readonly logs: readonly LogEntry[]
  readonly lastMessage: string
  /** 按会话保存的字体/颜色覆盖（没有键表示跟随皮肤）。 */
  readonly appearances: Readonly<Record<string, AppearanceSettings>>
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

export const DEFAULT_CONFIG: SkyTermConfigState = {
  servers: [], defaultMode: 'offline', cols: 80, rows: 24, skin: 'eterm-light', fontSize: 15, auditEnabled: true,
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

export interface ConnectRequest extends ConnectOptions {
  readonly account?: string
}

type Listener = (state: SkyTermClientState) => void

const MAX_LOGS = 600

export class SkyTermClient {
  private readonly streams = new Map<string, EventSource>()
  private state: SkyTermClientState = { sessions: [], activeId: undefined, logs: [], lastMessage: '', appearances: {} }
  private readonly listeners = new Set<Listener>()
  private readonly configListeners = new Set<(config: SkyTermConfigState) => void>()
  private configCache: SkyTermConfigState = DEFAULT_CONFIG
  private seq = 0

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    listener(this.state)
    return () => this.listeners.delete(listener)
  }

  getState(): SkyTermClientState {
    return this.state
  }

  getConfig(): SkyTermConfigState {
    return this.configCache
  }

  /** 订阅配置变更（DSH 设置页 / 面板设置对话框保存后同步到主面板）。 */
  subscribeConfig(listener: (config: SkyTermConfigState) => void): () => void {
    this.configListeners.add(listener)
    return () => this.configListeners.delete(listener)
  }

  private notifyConfig(): void {
    for (const listener of this.configListeners) listener(this.configCache)
  }

  getActive(): SessionRecord | undefined {
    return this.state.sessions.find((s) => s.id === this.state.activeId)
  }

  /** 建立连接并打开 SSE；成功返回新会话 id，失败返回 undefined 并记日志。 */
  async connect(opts: ConnectRequest): Promise<string | undefined> {
    const res = await this.api('connect', opts)
    if (!res.ok) {
      const message = String(res.error ?? '连接失败')
      this.appendLog('error', message)
      return undefined
    }
    const snapshot = res.snapshot as EtermSessionSnapshot
    if (this.state.sessions.length === 0) this.seq = 0
    this.seq += 1
    const existing = this.state.sessions.map((s) => (s.title === 'SESSION 1' ? { ...s, title: 'SESSION 1:1' } : s))
    const record: SessionRecord = {
      id: snapshot.sessionId,
      title: this.seq === 1 ? 'SESSION 1' : `SESSION 1:${this.seq}`,
      mode: snapshot.mode,
      serverId: snapshot.serverId,
      serverName: snapshot.serverName,
      system: snapshot.system,
      account: opts.account,
      status: snapshot.status,
      output: '',
    }
    this.state = {
      ...this.state,
      sessions: [...existing, record],
      activeId: record.id,
    }
    this.appendLog('info', `已连接 ${record.mode === 'online' ? `在线主机 ${record.serverName ?? record.serverId ?? ''}${record.system ? ` [${record.system}]` : ''}` : '离线模拟器'} · ${record.title}`)
    this.openStream(record.id)
    this.notify()
    return record.id
  }

  /** 发送指令。 */
  async send(sessionId: string, data: string): Promise<void> {
    const session = this.find(sessionId)
    if (!session) return
    const res = await this.api('send', { sessionId, data })
    if (!res.ok) {
      const message = String(res.error ?? '发送失败')
      this.patchSession(sessionId, { error: message })
      this.appendLog('error', `${session.title}: ${message}`)
      return
    }
    if (session.error) this.patchSession(sessionId, { error: undefined })
    this.appendLog('info', `${session.title} → ${data}`)
  }

  /** 断开连接（保留标签，便于重新连接）。 */
  async disconnect(sessionId: string): Promise<void> {
    const session = this.find(sessionId)
    if (!session) return
    await this.api('close', { sessionId })
    this.closeStream(sessionId)
    this.patchSession(sessionId, { status: 'closed' })
    this.appendLog('info', `${session.title} 已断开`)
  }

  /** 关闭并移除会话标签。 */
  async closeSession(sessionId: string): Promise<void> {
    const session = this.find(sessionId)
    if (!session) return
    await this.api('close', { sessionId })
    this.closeStream(sessionId)
    const sessions = this.state.sessions.filter((s) => s.id !== sessionId)
    let activeId = this.state.activeId
    if (activeId === sessionId) activeId = sessions[sessions.length - 1]?.id
    const appearances = { ...this.state.appearances }
    delete appearances[sessionId]
    this.state = { ...this.state, sessions, activeId, appearances }
    this.appendLog('info', `已关闭 ${session.title}`)
  }

  setActive(sessionId: string): void {
    if (sessionId === this.state.activeId) return
    if (!this.find(sessionId)) return
    this.state = { ...this.state, activeId: sessionId }
    this.notify()
  }

  /** 设置或清除某个会话的字体/颜色覆盖；设置页与终端都订阅同一份状态。 */
  setAppearance(sessionId: string, appearance: AppearanceSettings | undefined): void {
    const appearances = { ...this.state.appearances }
    if (appearance) appearances[sessionId] = appearance
    else delete appearances[sessionId]
    this.state = { ...this.state, appearances }
    this.notify()
  }

  /** 重命名会话标签。 */
  renameSession(sessionId: string, title: string): void {
    const clean = title.trim().slice(0, 40)
    if (!clean) return
    this.patchSession(sessionId, { title: clean })
    this.notify()
  }

  /** 拉取配置。 */
  async refreshConfig(): Promise<SkyTermConfigState> {
    const res = await this.api('config', {})
    if (res.ok) { this.configCache = res.config as SkyTermConfigState; this.notifyConfig() }
    return this.configCache
  }

  /** 保存配置。 */
  async saveConfig(patch: Partial<SkyTermConfigState>): Promise<SkyTermConfigState> {
    const res = await this.api('saveConfig', { config: patch })
    if (res.ok) { this.configCache = res.config as SkyTermConfigState; this.notifyConfig() }
    else this.appendLog('error', String(res.error ?? '保存配置失败'))
    return this.configCache
  }

  /** 拉取宿主审计日志（在线/离线连接与指令留痕）。 */
  async fetchAudit(): Promise<readonly Record<string, unknown>[]> {
    const res = await this.api('audit', {})
    if (res.ok && Array.isArray(res.entries)) return res.entries as Record<string, unknown>[]
    return []
  }

  /** 记录一条客户端消息（同时进入消息栏与 Log 窗口）。 */
  log(text: string, level: LogEntry['level'] = 'info'): void {
    this.appendLog(level, text)
  }

  private find(sessionId: string): SessionRecord | undefined {
    return this.state.sessions.find((s) => s.id === sessionId)
  }

  private patchSession(sessionId: string, patch: Partial<SessionRecord>): void {
    const sessions = this.state.sessions.map((s) => (s.id === sessionId ? { ...s, ...patch } : s))
    this.state = { ...this.state, sessions }
    this.notify()
  }

  private openStream(sessionId: string): void {
    this.closeStream(sessionId)
    const es = new EventSource(`${STREAM}?sessionId=${encodeURIComponent(sessionId)}`)
    this.streams.set(sessionId, es)
    es.onmessage = (event) => {
      try {
        const frame = JSON.parse(event.data) as Frame
        this.applyFrame(sessionId, frame)
      } catch {
        // 忽略非 JSON 帧。
      }
    }
    es.onerror = () => {
      const session = this.find(sessionId)
      if (session && !session.error) this.patchSession(sessionId, { error: '实时输出流中断，正在重试…' })
    }
  }

  private applyFrame(sessionId: string, frame: Frame): void {
    const session = this.find(sessionId)
    if (!session) return
    if (frame.type === 'output' && frame.data !== undefined) {
      this.patchSession(sessionId, { output: session.output + frame.data })
    } else if (frame.type === 'status' && frame.status) {
      const status = frame.status as EtermStatus
      const changed = status !== session.status
      this.patchSession(sessionId, {
        status,
        error: frame.error ?? (status === 'connected' ? undefined : session.error),
      })
      if (changed && (status === 'reconnecting' || status === 'connected' || status === 'error' || status === 'closed')) {
        const label: Record<string, string> = { reconnecting: '重连中', connected: '已连接', error: '连接错误', closed: '已断开' }
        this.appendLog(status === 'error' ? 'error' : 'info', `${session.title} 状态：${label[status] ?? status}${frame.error ? `（${frame.error}）` : ''}`)
      }
    }
  }

  private closeStream(sessionId: string): void {
    const es = this.streams.get(sessionId)
    if (es) {
      es.close()
      this.streams.delete(sessionId)
    }
  }

  private appendLog(level: LogEntry['level'], text: string): void {
    const entry: LogEntry = { ts: Date.now(), level, text }
    const logs = [...this.state.logs, entry].slice(-MAX_LOGS)
    this.state = { ...this.state, logs, lastMessage: text }
    this.notify()
  }

  private notify(): void {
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

/** 宿主实际探测到的打印机状态。 */
export interface PrinterStatusInfo {
  readonly detected: boolean
  readonly systemPrinter: string | null
  readonly localStatus: '可用' | '不可用' | '未知'
  readonly port: string
  readonly type: string
  readonly detail: string
  readonly checkedAt: number
}

declare module './service.ts' {
  interface SkyTermClient {
    detectPrinters(): Promise<PrinterStatusInfo | undefined>
  }
}

SkyTermClient.prototype.detectPrinters = async function detectPrinters(this: SkyTermClient): Promise<PrinterStatusInfo | undefined> {
  const res = await (this as unknown as { api(action: string, payload: Record<string, unknown>): Promise<Record<string, unknown>> }).api('printers', {})
  if (res.ok && res.printers && typeof res.printers === 'object') return res.printers as PrinterStatusInfo
  return undefined
}
