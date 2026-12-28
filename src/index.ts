/**
 * SkyTerm 宿主入口：注册 webServer HTTP + SSE 桥接，提供会话管理、
 * 适配器分发、安全管控与审计。客户端半侧见 src/client/index.ts。
 */

import type { Context } from '@deepseek-ai/cordis'
import { SkyTermHost } from './host.ts'

export const name = 'skyterm'
export const inject = ['webServer', 'connection']

export function apply(ctx: Context): void {
  new SkyTermHost().apply(ctx)
}

export * from './types.ts'
export { SkyTermHost } from './host.ts'
