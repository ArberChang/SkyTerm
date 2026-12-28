/**
 * 协议适配层统一接口：终端渲染与连接适配解耦（design.md §5）。
 *
 * 每个适配器实现连接生命周期、数据收发与状态发布，宿主侧
 * SessionService 只依赖该接口做分发，不关心具体协议。
 */

import type { ConnectOptions, EtermStatus, ServerProfile } from '../types.ts'

export interface EtermAdapter {
  readonly kind: 'offline' | 'tcp' | 'gateway'
  connect(opts: ConnectOptions, profile?: ServerProfile): Promise<void>
  send(data: string): void
  onData(cb: (chunk: string) => void): () => void
  onStatus(cb: (status: EtermStatus, error?: Error) => void): () => void
  close(): Promise<void>
}
