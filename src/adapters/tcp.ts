/**
 * TCP / TLS 在线适配器：直连远程 ETERM 主机/网关。
 *
 * 连接可靠性（三件套，均按 ConnectionPolicy 可配）：
 * - 心跳保活：定时发心跳串，超时无数据判死并主动断线触发重连；
 * - TCP keepalive：OS 层保活，零应用开销，防中间设备空闲断连；
 * - 断线重连：指数退避 + 抖动，上限可配，意外断线自动恢复。
 *
 * 资源消耗控制：
 * - 事件驱动，无轮询；
 * - 每次重连创建全新 socket，旧 socket 先 removeAllListeners + destroy，
 *   监听器不累积、不泄漏；
 * - 单一心跳定时器同时负责「发心跳」与「超时判定」；
 * - dispose() 一次性清空定时器与 socket，彻底释放。
 */

import { EventEmitter } from 'node:events'
import net from 'node:net'
import tls from 'node:tls'
import type { ConnectionPolicy, ConnectOptions, EtermEol, EtermStatus, ServerProfile } from '../types.ts'
import type { EtermAdapter } from './adapter.ts'
import { normalizeHostChunk } from '../eterm/charmap.ts'

const EOL_BYTES: Readonly<Record<EtermEol, string>> = { CR: '\r', LF: '\n', CRLF: '\r\n' }

export class TcpAdapter implements EtermAdapter {
  readonly kind = 'tcp' as const
  private readonly events = new EventEmitter()
  private socket: net.Socket | tls.TLSSocket | undefined
  private status: EtermStatus = 'idle'
  private opts: ConnectOptions | undefined
  private profile: ServerProfile | undefined
  private readonly policy: ConnectionPolicy
  private attempt = 0
  private heartbeatTimer: NodeJS.Timeout | undefined
  private reconnectTimer: NodeJS.Timeout | undefined
  private lastActivity = 0
  private closed = false
  private disposed = false

  constructor(policy: ConnectionPolicy) {
    this.policy = policy
  }

  async connect(opts: ConnectOptions, profile?: ServerProfile): Promise<void> {
    this.opts = opts
    this.profile = profile
    this.closed = false
    this.disposed = false
    this.attempt = 0
    this.setStatus('connecting')
    await this.open()
  }

  private async open(): Promise<void> {
    if (this.disposed || this.closed) return
    const profile = this.profile
    const opts = this.opts
    if (!profile || !opts) return

    // 清掉可能残留的旧 socket 与定时器，防止重连时累积。
    this.teardownSocket()

    const isTls = profile.protocol === 'tls'
    const socket = isTls
      ? tls.connect({ host: profile.host, port: profile.port, rejectUnauthorized: true })
      : net.connect({ host: profile.host, port: profile.port })
    this.socket = socket

    if (this.policy.keepAlive) {
      socket.setKeepAlive(true, this.policy.keepAliveDelayMs)
    }
    socket.setNoDelay(true)

    socket.on('connect', () => {
      if (this.socket !== socket) return // 已过期连接，忽略
      this.attempt = 0
      this.lastActivity = Date.now()
      this.setStatus('connected')
      if (profile.handshake) this.writeRaw(profile.handshake)
      this.startHeartbeat()
    })

    socket.on('data', (buf: Buffer) => {
      if (this.socket !== socket) return
      this.lastActivity = Date.now()
      const text = normalizeHostChunk(buf.toString(profile.encoding ?? 'utf-8'))
      this.emit(text)
    })

    socket.on('error', (error: Error) => {
      if (this.socket !== socket) return
      this.setStatus('error', error)
    })

    socket.on('close', () => {
      if (this.socket !== socket) return
      this.socket = undefined
      this.stopHeartbeat()
      if (this.disposed || this.closed) {
        this.setStatus('closed')
        return
      }
      // 意外断线 → 自动重连。
      this.scheduleReconnect()
    })
  }

  /** 单一定时器：发心跳 + 判超时。 */
  private startHeartbeat(): void {
    this.stopHeartbeat()
    const interval = this.policy.heartbeatIntervalMs
    if (interval <= 0) return
    this.lastActivity = Date.now()
    this.heartbeatTimer = setInterval(() => { this.tick() }, interval)
    // 让定时器不阻止进程退出。
    this.heartbeatTimer.unref?.()
  }

  private stopHeartbeat(): void {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer)
      this.heartbeatTimer = undefined
    }
  }

  private tick(): void {
    const socket = this.socket
    if (!socket || socket.destroyed) return
    const now = Date.now()
    if (this.policy.heartbeatTimeoutMs > 0 && now - this.lastActivity > this.policy.heartbeatTimeoutMs) {
      this.emit('\r\n[心跳超时，连接已中断，尝试重连…]\r\n')
      socket.destroy() // 触发 close → scheduleReconnect
      return
    }
    if (this.policy.heartbeatString) this.writeRaw(this.policy.heartbeatString)
  }

  private scheduleReconnect(): void {
    if (this.disposed || this.closed || !this.policy.reconnect) {
      this.setStatus('closed')
      return
    }
    if (this.policy.maxReconnect > 0 && this.attempt >= this.policy.maxReconnect) {
      this.setStatus('closed')
      return
    }
    if (this.status === 'reconnecting') return
    this.setStatus('reconnecting')
    const delay = this.backoffDelay(this.attempt)
    this.attempt += 1
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = undefined
      void this.open()
    }, delay)
    this.reconnectTimer.unref?.()
  }

  /** 指数退避 + 抖动（50%–100%），避免雷鸣群效应。 */
  private backoffDelay(attempt: number): number {
    const exp = Math.min(this.policy.backoffBaseMs * 2 ** attempt, this.policy.backoffMaxMs)
    return Math.round(exp * (0.5 + Math.random() * 0.5))
  }

  send(data: string): void {
    this.writeRaw(data)
  }

  private writeRaw(data: string): void {
    const profile = this.profile
    if (!profile) return
    const eol = EOL_BYTES[profile.eol ?? 'CR']
    this.socket?.write(data + eol, profile.encoding ?? 'utf-8')
  }

  onData(cb: (chunk: string) => void): () => void {
    this.events.on('data', cb)
    return () => this.events.off('data', cb)
  }

  onStatus(cb: (status: EtermStatus, error?: Error) => void): () => void {
    this.events.on('status', cb)
    return () => this.events.off('status', cb)
  }

  /** 主动关闭：不再重连。 */
  async close(): Promise<void> {
    this.closed = true
    this.stopHeartbeat()
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = undefined
    }
    this.teardownSocket()
    this.setStatus('closed')
  }

  /** 彻底销毁：释放全部资源，永不重连。 */
  dispose(): void {
    this.disposed = true
    void this.close()
  }

  /** 清空 socket 与心跳定时器，先解绑监听再销毁，防止泄漏。 */
  private teardownSocket(): void {
    this.stopHeartbeat()
    const socket = this.socket
    this.socket = undefined
    if (socket) {
      socket.removeAllListeners()
      socket.destroy()
    }
  }

  private emit(chunk: string): void {
    this.events.emit('data', chunk)
  }

  private setStatus(status: EtermStatus, error?: Error): void {
    this.status = status
    this.events.emit('status', status, error)
  }
}
