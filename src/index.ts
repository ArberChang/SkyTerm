/**
 * SkyTerm 宿主入口：注册 SkyTermService（Typert 远程服务），
 * 提供会话注册、适配器分发与审计。客户端半侧见 src/client/index.ts。
 */

import type { Context } from '@deepseek-ai/cordis'
import type { Config } from './config.ts'
import { SkyTermService } from './service.ts'

export const name = 'skyterm'
export const inject = ['typert']

export { Config, name as configName } from './config.ts'
export type { Config } from './config.ts'
export { SkyTermService } from './service.ts'
export type { SkyTermFrame, SkyTermInput } from './service.ts'
export * from './types.ts'

export function apply(ctx: Context, config: Config): void {
  ctx.plugin(SkyTermService, config)
}
