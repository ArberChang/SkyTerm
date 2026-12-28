/**
 * TCP / TLS 在线适配器：直连远程 ETERM 主机/网关。
 *
 * - `tcp` 走 net.connect，`tls` 走 tls.connect。
 * - 编码、EOL、握手串均可配。
 * - 断线自动重连（指数退避），状态机 connecting → connected → reconnecting → closed。
 */

import { EventEmitter } from 'node:events'
import net from 'node:net'
import tls from 'node:tls'
import type { ConnectOptions, EtermEol, EtermStatus, ServerProfile } from '../types.ts'
import type { EtermAdapter } from './adapter.ts'
import { normalizeHostChunk } from '../eterm/charmap.ts'

const EOL_BYTES: Readonly<Record<EtermEol, string>> = { CR: '\r', LF: '\n', CRLF: '\r\n' }
const MAX_BACKOFF_MS = 30_000

export class TcpAdapter implements EtermAdapter {
  readonly kind = 'tcp' as const
  private readonly events = new EventEmitter()
  private socket: net.Socket | tls.TLSSocket | undefined
  private status: EtermStatus = 'idle'
  private opts: ConnectOptions | undefined
  private profile: ServerProfile | undefined
  private backoffMs = 1_000
  private reconnectTimer: NodeJS.Timeout | undefined

  async connect(opts: ConnectOptions, profile?: ServerProfile): Promise<void> {
    this.opts = opts
    this.profile = profile
    this.setStatus('connecting')
    await this.open()
  }

  private async open(): Promise<void> {
    const profile = this.profile
    const opts = this.opts
    if (!profile || !opts) return
    const isTls = profile.protocol === 'tls'
    this.socket = isTls
      ? tls.connect({ host: profile.host, port: profile.port, rejectUnauthorized: true })
      : net.connect({ host: profile.host, port: profile.port })

    this.socket.on('connect', () => {
      this.backoffMs = 1_000
      this.setStatus('connected')
      const handshake = profile.handshake
      if (handshake) this.writeRaw(handshake)
    })

    this.socket.on('data', (buf: Buffer) => {
      const text = normalizeHostChunk(buf.toString(profile.encoding ?? 'utf-8'))
      this.emit(text)
    })

    this.socket.on('error', (error: Error) => {
      this.setStatus('error', error)
    })

    this.socket.on('close', () => {
      if (this.status === 'connected' || this.status === 'connecting') {
        this.scheduleReconnect()
      } else {
        this.setStatus('closed')
      }
    })
  }

  private scheduleReconnect(): void {
    if (this.status === 'reconnecting') return
    this.setStatus('reconnecting')
    const delay = this.backoffMs
    this.backoffMs = Math.min(this.backoffMs * 2, MAX_BACKOFF_MS)
    this.reconnectTimer = setTimeout(() => { void this.open() }, delay)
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

  async close(): Promise<void> {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer)
    this.setStatus('closed')
    this.socket?.destroy()
    this.socket = undefined
  }

  private emit(chunk: string): void {
    this.events.emit('data', chunk)
  }

  private setStatus(status: EtermStatus, error?: Error): void {
    this.status = status
    this.events.emit('status', status, error)
  }
}
