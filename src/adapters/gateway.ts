/**
 * 网关适配器：经 HTTP/WebSocket 网关代理转发，协议透传。
 *
 * 跨域/防火墙场景使用（design.md §5.4）。网关注入点是一个 WebSocket 地址，
 * 网关负责把消息转发到真实主机。需 Node ≥ 20.10（全局 WebSocket）。
 */

import { EventEmitter } from 'node:events'
import type { ConnectOptions, EtermStatus, ServerProfile } from '../types.ts'
import type { EtermAdapter } from './adapter.ts'

export class GatewayAdapter implements EtermAdapter {
  readonly kind = 'gateway' as const
  private readonly events = new EventEmitter()
  private ws: WebSocket | undefined
  private status: EtermStatus = 'idle'

  async connect(opts: ConnectOptions, profile?: ServerProfile): Promise<void> {
    if (!profile) throw new Error('gateway adapter requires a server profile')
    if (typeof WebSocket === 'undefined') throw new Error('gateway adapter requires Node >= 20.10 (global WebSocket)')
    this.setStatus('connecting')
    const url = `ws://${profile.host}:${profile.port}`
    this.ws = new WebSocket(url)
    this.ws.addEventListener('open', () => {
      this.setStatus('connected')
      if (profile.handshake) this.ws?.send(profile.handshake)
    })
    this.ws.addEventListener('message', (event) => {
      this.emit(String(event.data))
    })
    this.ws.addEventListener('error', (event) => {
      this.setStatus('error', new Error('gateway error'))
      void event
    })
    this.ws.addEventListener('close', () => {
      this.setStatus('closed')
    })
  }

  send(data: string): void {
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(data)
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
    this.setStatus('closed')
    this.ws?.close()
    this.ws = undefined
  }

  private emit(chunk: string): void {
    this.events.emit('data', chunk)
  }

  private setStatus(status: EtermStatus, error?: Error): void {
    this.status = status
    this.events.emit('status', status, error)
  }
}
