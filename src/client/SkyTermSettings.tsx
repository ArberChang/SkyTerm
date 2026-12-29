/**
 * SkyTerm 在 DSH 系统设置中的页面：只负责挂载统一设置中心。
 * 页面本身已按「连接与登录 / 终端外观 / 连接策略 / 键盘与批处理 / 打印与通知」分页，
 * 不再把全部设置堆在一个长页里。
 */

import type { ReactElement } from 'react'
import type { SkyTermClient } from './service.ts'
import { ParamSettingsDialog } from './ParamSettings.tsx'

export interface SkyTermSettingsProps {
  readonly client: SkyTermClient
  readonly t?: (key: string) => string
}

export function SkyTermSettings({ client }: SkyTermSettingsProps): ReactElement {
  return <ParamSettingsDialog embedded client={client} onLog={(text, level) => client.log(text, level ?? 'info')} />
}
