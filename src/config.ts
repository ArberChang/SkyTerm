import type { Volatile } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'
import type { ConnectionPolicy, EtermEol, EtermProtocol, ServerProfile, SkinMode } from './types.ts'

/** 远程服务器条目 schema。 */
export const ServerProfileSchema = z.object({
  id: z.string().required(),
  name: z.string().required(),
  host: z.string().required(),
  port: z.number().step(1).min(1).max(65535).default(23),
  protocol: z.union([z.const('tcp'), z.const('tls'), z.const('gateway')] as const).default('tcp' as EtermProtocol),
  encoding: z.string().default('utf-8'),
  eol: z.union([z.const('CR'), z.const('LF'), z.const('CRLF')] as const).default('CR' as EtermEol),
  handshake: z.string().default(''),
  note: z.string().default(''),
})

/** 插件即时配置（即时字段用 Volatile，走 DSH 配置表单）。 */
export interface Config {
  servers: Volatile<readonly ServerProfile[]>
  defaultMode: Volatile<'offline' | 'online'>
  cols: Volatile<number>
  rows: Volatile<number>
  skin: Volatile<SkinMode>
  fontSize: Volatile<number>
  auditEnabled: Volatile<boolean>
  policy: Volatile<ConnectionPolicy>
}

/** 敏感字段（账号/密码）不进入表单响应，走 DSH 凭据体系。 */
export const Config: z<Config> = z.object({
  servers: z.array(ServerProfileSchema).default([]).volatile(),
  defaultMode: z.union([z.const('offline'), z.const('online')] as const).default('offline').volatile(),
  cols: z.number().step(1).min(24).max(200).default(80).volatile(),
  rows: z.number().step(1).min(5).max(100).default(24).volatile(),
  skin: z.union([
    z.const('follow-dsh'), z.const('follow-system'), z.const('classic-green'),
    z.const('amber'), z.const('paper'), z.const('high-contrast'), z.const('midnight'),
  ] as const).default('follow-dsh' as SkinMode).volatile(),
  fontSize: z.number().step(1).min(8).max(40).default(15).volatile(),
  auditEnabled: z.boolean().default(true).volatile(),
  policy: z.object({
    heartbeatIntervalMs: z.number().step(1000).min(0).default(30_000),
    heartbeatString: z.string().default('\r'),
    heartbeatTimeoutMs: z.number().step(1000).min(0).default(90_000),
    keepAlive: z.boolean().default(true),
    keepAliveDelayMs: z.number().step(1000).min(1_000).default(30_000),
    reconnect: z.boolean().default(true),
    maxReconnect: z.number().step(1).min(0).default(0),
    backoffBaseMs: z.number().step(100).min(100).default(1_000),
    backoffMaxMs: z.number().step(1000).min(1_000).default(30_000),
    maxBufferedBytes: z.number().step(1024).min(4096).default(2 * 1024 * 1024),
  }).volatile(),
})

export const name = 'skyterm'
