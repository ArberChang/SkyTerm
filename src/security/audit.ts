/**
 * 审计日志：连接/断开/指令/登记/拒绝事件留痕，可导出。
 *
 * 默认写本地 JSONL，每条记录一行；宿主可配置是否启用。
 */

import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import type { AuditEntry } from '../types.ts'

export class AuditLog {
  private readonly file: string
  private enabled = true

  constructor(dir = join(homedir(), '.dsh', 'skyterm-audit')) {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
    this.file = join(dir, 'audit.jsonl')
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled
  }

  record(entry: Omit<AuditEntry, 'ts'>): void {
    if (!this.enabled) return
    const line = JSON.stringify({ ...entry, ts: Date.now() }) + '\n'
    appendFileSync(this.file, line, 'utf-8')
  }

  /** 读取全部记录（供诊断/导出）。 */
  read(): readonly AuditEntry[] {
    if (!existsSync(this.file)) return []
    return readFileSync(this.file, 'utf-8')
      .split('\n')
      .filter((line) => line.trim().length > 0)
      .map((line) => JSON.parse(line) as AuditEntry)
  }

  get path(): string {
    return this.file
  }
}
