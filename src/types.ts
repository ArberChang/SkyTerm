/** SkyTerm 共享类型：宿主与客户端共用的会话、配置、协议模型。 */

/** 终端连接模式。 */
export type EtermMode = 'offline' | 'online'

/** 连接协议。 */
export type EtermProtocol = 'tcp' | 'tls' | 'gateway'

/** 行结束符。 */
export type EtermEol = 'CR' | 'LF' | 'CRLF'

/** 终端会话状态。 */
export type EtermStatus = 'idle' | 'connecting' | 'connected' | 'reconnecting' | 'closed' | 'error'

/** 远程服务器登记条目。 */
export interface ServerProfile {
  readonly id: string
  readonly name: string
  readonly host: string
  readonly port: number
  readonly protocol: EtermProtocol
  readonly encoding?: string
  readonly eol?: EtermEol
  readonly handshake?: string
  readonly note?: string
}

/** 皮肤四要素 + ANSI 16 色 + 字体。 */
export interface SkyTermTheme {
  readonly id: string
  readonly name: string
  readonly background: string
  readonly foreground: string
  readonly cursor: string
  readonly selection: string
  readonly ansi: readonly string[]
  readonly fontFamily?: string
}

/** 皮肤联动策略。 */
export type SkinMode =
  | 'follow-dsh'
  | 'follow-system'
  | 'classic-green'
  | 'amber'
  | 'paper'
  | 'high-contrast'
  | 'midnight'

/** 连接请求参数。 */
export interface ConnectOptions {
  readonly mode: EtermMode
  readonly serverId?: string
  readonly account?: string
  readonly cols: number
  readonly rows: number
}

/** 一条审计记录。 */
export interface AuditEntry {
  readonly ts: number
  readonly event: 'connect' | 'disconnect' | 'command' | 'register' | 'deny'
  readonly mode: EtermMode
  readonly serverId?: string
  readonly account?: string
  readonly detail: string
}

/** 终端会话快照（供客户端订阅）。 */
export interface EtermSessionSnapshot {
  readonly sessionId: string
  readonly status: EtermStatus
  readonly mode: EtermMode
  readonly serverId?: string
  readonly serverName?: string
}
