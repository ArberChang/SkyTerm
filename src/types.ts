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
  | 'eterm-light'
  | 'claude-dark'
  | 'follow-dsh'
  | 'follow-system'
  | 'classic-green'
  | 'amber'
  | 'paper'
  | 'high-contrast'
  | 'midnight'

/** 连接请求参数。 */
export interface ProxyConfig {
  readonly enabled: boolean
  readonly type: string
  readonly host: string
  readonly port: number
  readonly noAuth: boolean
  readonly username?: string
  readonly password?: string
}

/** eTerm 业务系统类型：ICS 订座 / DCS 离港 / CRS 代理人。 */
export type EtermSystem = 'ICS' | 'DCS' | 'CRS'

/** 登录时使用的默认服务器（来自参数设置 → 用户设定，不可在登录框自定义）。 */
export interface LoginServer {
  readonly host: string
  readonly port: number
  readonly secureTransport: boolean
  readonly system?: EtermSystem
}

export interface ConnectOptions {
  readonly mode: EtermMode
  readonly loginServer?: LoginServer
  readonly proxy?: ProxyConfig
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
  readonly system?: EtermSystem
}

/**
 * 连接策略：心跳保活、断线重连与资源消耗控制。
 *
 * 全部为全局默认，个别字段可被服务器条目覆盖。
 */
export interface ConnectionPolicy {
  /** 心跳发送间隔（ms），0 = 关闭应用层心跳。 */
  readonly heartbeatIntervalMs: number
  /** 心跳内容（常为回车或空行，视主机而定）。 */
  readonly heartbeatString: string
  /** 心跳超时判定（ms）：该时长内未收到任何数据即判死，0 = 不校验。 */
  readonly heartbeatTimeoutMs: number
  /** 是否启用 TCP keepalive（OS 层，零应用开销）。 */
  readonly keepAlive: boolean
  /** TCP keepalive 初始延迟（ms）。 */
  readonly keepAliveDelayMs: number
  /** 是否自动重连。 */
  readonly reconnect: boolean
  /** 最大重连次数，0 = 无限。 */
  readonly maxReconnect: number
  /** 重连退避基数（ms），指数增长。 */
  readonly backoffBaseMs: number
  /** 重连退避上限（ms）。 */
  readonly backoffMaxMs: number
  /** 输出缓冲上限（字节），超限丢弃最旧帧，防止主机刷屏撑爆内存。 */
  readonly maxBufferedBytes: number
}

