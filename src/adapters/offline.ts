/**
 * 离线模拟器：不连任何网络，由本地剧本引擎返回仿真屏幕流。
 *
 * 离线是完整独立实现（design.md §5.2），断网可用。剧本来自
 * `eterm/scenarios.ts`，可导入自定义剧本扩展。
 */

import { EventEmitter } from 'node:events'
import type { ConnectOptions, EtermStatus } from '../types.ts'
import type { EtermAdapter } from './adapter.ts'
import { parseCommand } from '../eterm/parser.ts'
import { BUILTIN_SCENARIOS, resolveScenario, type Scenario } from '../eterm/scenarios.ts'

export class OfflineAdapter implements EtermAdapter {
  readonly kind = 'offline' as const
  private readonly events = new EventEmitter()
  private status: EtermStatus = 'idle'
  private readonly scenarios: Scenario[] = [...BUILTIN_SCENARIOS]

  /** 追加自定义剧本（后注册先匹配）。 */
  extend(scenarios: readonly Scenario[]): void {
    this.scenarios.unshift(...scenarios)
  }

  async connect(opts: ConnectOptions): Promise<void> {
    this.setStatus('connecting')
    this.setStatus('connected')
    this.emit(`\x1b[1mSkyTerm Offline Simulator\x1b[0m  \x1b[2m${opts.cols}×${opts.rows} · 不连接真实主机\x1b[0m\r\n`)
    this.emit('\x1b[2m输入 HELP:动词 查看指令帮助；示例：AV:PEKSHA/27DEC 查航班，RT:H3K2LM 取 PNR，SY:CA123/27DEC 看航班状态\x1b[0m\r\n\r\n')
  }

  send(data: string): void {
    const cmd = parseCommand(data)
    this.emit(`\x1b[1m❯\x1b[0m ${data}\r\n`)
    const scenario = resolveScenario(cmd, this.scenarios)
    const reply = scenario ? scenario.reply(cmd) : ''
    if (reply) this.emit(reply + '\r\n')
    this.emit('\x1b[1m❯\x1b[0m ')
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
  }

  private emit(chunk: string): void {
    this.events.emit('data', chunk)
  }

  private setStatus(status: EtermStatus, error?: Error): void {
    this.status = status
    this.events.emit('status', status, error)
  }
}
