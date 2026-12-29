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

/**
 * eTerm 生产网关仍在用 2021-06-20 过期的 *.travelsky.com 证书，且 pek*.eterm.com.cn 与证书 CN 不匹配。
 * 对 eTerm 域名与 IP 网关按客户端兼容策略放行证书链；其他自定义域名仍保持严格校验。
 */
function isLegacyEtermHost(host: string): boolean {
  const normalized = host.trim().toLowerCase()
  if (net.isIP(normalized) !== 0) return true
  return normalized === 'eterm.com.cn' || normalized.endsWith('.eterm.com.cn')
    || normalized === 'travelsky.com' || normalized.endsWith('.travelsky.com')
}

function tlsOptionsFor(profile: ServerProfile): tls.ConnectionOptions {
  const legacy = isLegacyEtermHost(profile.host)
  return {
    host: profile.host,
    port: profile.port,
    ...(net.isIP(profile.host.trim()) !== 0 ? {} : { servername: profile.host }),
    rejectUnauthorized: !legacy,
  }
}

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

    let socket: net.Socket | tls.TLSSocket
    try {
      socket = await this.openSocket(profile, opts)
    } catch (error) {
      if (this.disposed || this.closed) return
      this.setStatus('error', error instanceof Error ? error : new Error(String(error)))
      this.scheduleReconnect()
      return
    }
    if (this.disposed || this.closed) { socket.destroy(); return }
    this.socket = socket

    if (this.policy.keepAlive) {
      socket.setKeepAlive(true, this.policy.keepAliveDelayMs)
    }
    socket.setNoDelay(true)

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

    // openSocket 完成时连接（或 TLS 握手）已就绪。
    this.attempt = 0
    this.lastActivity = Date.now()
    this.setStatus('connected')
    if (profile.handshake) this.writeRaw(profile.handshake)
    this.startHeartbeat()
  }

  /** 建立到目标主机的连接：直连，或经 HTTP CONNECT / SOCKS5 代理隧道。 */
  private async openSocket(profile: ServerProfile, opts: ConnectOptions): Promise<net.Socket | tls.TLSSocket> {
    const isTls = profile.protocol === 'tls'
    const proxy = opts.proxy
    if (!proxy?.enabled || !proxy.host.trim()) {
      return await new Promise<net.Socket | tls.TLSSocket>((resolve, reject) => {
        const socket = isTls
          ? tls.connect(tlsOptionsFor(profile))
          : net.connect({ host: profile.host, port: profile.port })
        const readyEvent = isTls ? 'secureConnect' : 'connect'
        const onReady = (): void => { cleanup(); resolve(socket) }
        const onError = (error: Error): void => { cleanup(); socket.destroy(); reject(error) }
        const cleanup = (): void => { socket.off(readyEvent, onReady); socket.off('error', onError) }
        socket.once(readyEvent, onReady)
        socket.once('error', onError)
      })
    }
    const raw = await this.tunnelThroughProxy(proxy, profile)
    if (!isTls) return raw
    return await new Promise<tls.TLSSocket>((resolve, reject) => {
      const secured = tls.connect({
        socket: raw,
        ...(net.isIP(profile.host.trim()) !== 0 ? {} : { servername: profile.host }),
        rejectUnauthorized: !isLegacyEtermHost(profile.host),
      })
      const onReady = (): void => { cleanup(); resolve(secured) }
      const onError = (error: Error): void => { cleanup(); raw.destroy(); reject(error) }
      const cleanup = (): void => { secured.off('secureConnect', onReady); secured.off('error', onError) }
      secured.once('secureConnect', onReady)
      secured.once('error', onError)
    })
  }

  /** 通过 SOCKS5 或 HTTP CONNECT 代理建立到目标主机端口的 TCP 隧道。 */
  private async tunnelThroughProxy(proxy: NonNullable<ConnectOptions['proxy']>, profile: ServerProfile): Promise<net.Socket> {
    const raw = net.connect({ host: proxy.host.trim(), port: proxy.port })
    await new Promise<void>((resolve, reject) => {
      const onConnect = (): void => { cleanup(); resolve() }
      const onError = (error: Error): void => { cleanup(); reject(error) }
      const cleanup = (): void => { raw.off('connect', onConnect); raw.off('error', onError) }
      raw.once('connect', onConnect)
      raw.once('error', onError)
    }).catch((error: unknown) => { raw.destroy(); throw error })

    let inbox = Buffer.alloc(0)
    const readMore = (): Promise<Buffer> => new Promise<Buffer>((resolve, reject) => {
      const onData = (chunk: Buffer): void => { cleanup(); resolve(chunk) }
      const onError = (error: Error): void => { cleanup(); reject(error) }
      const onClose = (): void => { cleanup(); reject(new Error('代理服务器关闭了连接')) }
      const cleanup = (): void => { raw.off('data', onData); raw.off('error', onError); raw.off('close', onClose) }
      raw.once('data', onData)
      raw.once('error', onError)
      raw.once('close', onClose)
    })
    const readAtLeast = async (count: number): Promise<Buffer> => {
      while (inbox.length < count) inbox = Buffer.concat([inbox, await readMore()])
      const out = inbox.subarray(0, count)
      inbox = inbox.subarray(count)
      return out
    }
    try {
      const type = (proxy.type || 'Socks5').toLowerCase()
      if (type.includes('http')) {
        const credentials = !proxy.noAuth && (proxy.username || proxy.password)
          ? `Proxy-Authorization: Basic ${Buffer.from(`${proxy.username ?? ''}:${proxy.password ?? ''}`).toString('base64')}\r\n` : ''
        raw.write(`CONNECT ${profile.host}:${profile.port} HTTP/1.1\r\nHost: ${profile.host}:${profile.port}\r\n${credentials}Proxy-Connection: keep-alive\r\n\r\n`)
        let header = ''
        while (!header.includes('\r\n\r\n')) {
          const chunk = await readMore()
          header += chunk.toString('latin1')
          inbox = Buffer.concat([inbox, chunk])
        }
        const headerText = header.slice(0, header.indexOf('\r\n\r\n'))
        const status = /^HTTP\/1\.[01]\s+(\d{3})/.exec(headerText)?.[1]
        if (status !== '200') throw new Error(`HTTP 代理 CONNECT 失败（${status ?? '无响应'}）`)
        return raw
      }
      // SOCKS5
      const useAuth = !proxy.noAuth && Boolean(proxy.username || proxy.password)
      raw.write(useAuth ? Buffer.from([0x05, 0x02, 0x00, 0x02]) : Buffer.from([0x05, 0x01, 0x00]))
      const selected = await readAtLeast(2)
      if (selected[0] !== 0x05) throw new Error('SOCKS5 代理响应无效')
      const method = selected[1]
      if (method === 0xff) throw new Error('SOCKS5 代理拒绝了认证方式')
      if (method === 0x02) {
        const user = Buffer.from(proxy.username ?? '')
        const pass = Buffer.from(proxy.password ?? '')
        if (user.length > 255 || pass.length > 255) throw new Error('SOCKS5 代理用户名或密码过长')
        raw.write(Buffer.concat([Buffer.from([0x01, user.length]), user, Buffer.from([pass.length]), pass]))
        const auth = await readAtLeast(2)
        if (auth[1] !== 0x00) throw new Error('SOCKS5 代理用户名/密码认证失败')
      } else if (method !== 0x00) {
        throw new Error('SOCKS5 代理要求不支持的认证方式')
      }
      const targetHost = Buffer.from(profile.host)
      const port = Buffer.alloc(2)
      port.writeUInt16BE(profile.port, 0)
      raw.write(Buffer.concat([Buffer.from([0x05, 0x01, 0x00, 0x03, targetHost.length]), targetHost, port]))
      const reply = await readAtLeast(4)
      if (reply[1] !== 0x00) throw new Error(`SOCKS5 代理连接目标失败（代码 ${reply[1]}）`)
      let addressLength = 0
      if (reply[3] === 0x01) addressLength = 4
      else if (reply[3] === 0x04) addressLength = 16
      else if (reply[3] === 0x03) {
        const lengthByte = await readAtLeast(1)
        addressLength = lengthByte[0]!
      } else throw new Error('SOCKS5 代理返回了未知地址类型')
      await readAtLeast(addressLength + 2)
      return raw
    } catch (error) {
      raw.destroy()
      throw error
    }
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
