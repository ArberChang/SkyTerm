/**
 * SkyTerm 配置管理：读写 ~/.dsh/skyterm/config.json。
 *
 * 不用 schemastery Volatile，改用本地 JSON（对齐 dsh-task-board 的
 * board.json 模式），换取最大版本兼容与零运行时依赖。设置卡通过
 * HTTP API 读写本文件。
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import type { ConnectionPolicy, ServerProfile, SkinMode } from './types.ts'

export interface SkyTermConfig {
  servers: ServerProfile[]
  defaultMode: 'offline' | 'online'
  cols: number
  rows: number
  skin: SkinMode
  fontSize: number
  auditEnabled: boolean
  policy: ConnectionPolicy
}

export const DEFAULT_CONFIG: SkyTermConfig = {
  servers: [],
  defaultMode: 'offline',
  cols: 80,
  rows: 24,
  skin: 'claude-dark',
  fontSize: 15,
  auditEnabled: true,
  policy: {
    heartbeatIntervalMs: 30_000,
    heartbeatString: '\r',
    heartbeatTimeoutMs: 90_000,
    keepAlive: true,
    keepAliveDelayMs: 30_000,
    reconnect: true,
    maxReconnect: 0,
    backoffBaseMs: 1_000,
    backoffMaxMs: 30_000,
    maxBufferedBytes: 2 * 1024 * 1024,
  },
}

export function configDir(): string {
  const home = process.env.DSH_HOME || join(homedir(), '.dsh')
  return join(home, 'skyterm')
}

export function configPath(): string {
  return join(configDir(), 'config.json')
}

export function loadConfig(): SkyTermConfig {
  const file = configPath()
  if (!existsSync(file)) return { ...DEFAULT_CONFIG }
  try {
    const parsed = JSON.parse(readFileSync(file, 'utf-8')) as Partial<SkyTermConfig>
    return mergeConfig(DEFAULT_CONFIG, parsed)
  } catch {
    return { ...DEFAULT_CONFIG }
  }
}

export function saveConfig(config: SkyTermConfig): SkyTermConfig {
  const dir = configDir()
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
  writeFileSync(configPath(), JSON.stringify(config, null, 2), 'utf-8')
  return config
}

/** 浅合并 + policy 深合并，保证缺字段回退默认值。 */
export function mergeConfig(base: SkyTermConfig, patch: Partial<SkyTermConfig>): SkyTermConfig {
  return {
    ...base,
    ...patch,
    policy: { ...base.policy, ...(patch.policy ?? {}) },
  }
}
