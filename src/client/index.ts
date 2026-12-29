/**
 * SkyTerm 客户端入口：注册左侧独立入口（main + sidebar.panellist）、
 * 设置卡（settings.section）、皮肤联动与多语言。
 *
 * 与 dsh-task-board 相同的注册范式（已验证可安装）：
 * - `main`（keyed，key = 面板 id）承载主面板内容
 * - `sidebar.panellist`（list，id = 面板 id）承载左栏图标行
 * - `settings.section` 承载设置卡
 */

import type { Context } from '@deepseek-ai/cordis'
import type { ReactElement } from 'react'
import type { MainPanelId } from '@deepseek-ai/dsh-client-ui-layout/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots/client'
import xtermCss from '@xterm/xterm/css/xterm.css'
import { SKYTERM_CSS } from './styles.ts'
import { SkyTermClient } from './service.ts'
import { SkyTermPanel } from './SkyTermPanel.tsx'
import { SkyTermSettings } from './SkyTermSettings.tsx'
import { requestSettingsPage } from './ParamSettings.tsx'
import { zh, en, type SkyTermLocaleKey } from './locale.ts'

export const NS = 'skyterm'
export const PANEL_ID = 'skyterm' as MainPanelId

declare module '@deepseek-ai/dsh-client-ui-slots/client' {
  interface LocaleNamespaceMap {
    skyterm: SkyTermLocaleKey
  }
}

/** 客户端半侧所需服务。 */
export const inject = ['slots', 'locale', 'theme', 'layout']

/** 左栏入口图标（接收 sidebar 传入的 size）。 */
function SkyTermIcon({ size }: PropsRuntime<'sidebar.panellist'>): ReactElement {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 9l2.5 3L6 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 15h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/** 注入 SkyTerm 与 xterm 样式。 */
function injectStyles(): void {
  const style = document.createElement('style')
  style.textContent = `${xtermCss}\n${SKYTERM_CSS}`
  document.head.appendChild(style)
}

/** 注册 SkyTerm 客户端插件。 */
export function apply(ctx: Context): void {
  injectStyles()
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'skyterm: dictionaries')

  const client = new SkyTermClient()
  const t = ctx.locale.bind(NS)

  // 主面板内容（keyed，key = 面板 id）。
  ctx.effect(() => ctx.slots.inject('main', function* () {
    yield ctx.slots.register({
      name: 'main',
      key: PANEL_ID,
      locale: NS,
      inject: () => ({
        client,
        onExit: () => ctx.layout.selectPanel(null),
        onOpenSettings: (page: string): boolean => {
          // 正确入口是 ui-settings-general 提供的 settingsNavigation 服务（按 section id 打开 DSH 系统设置）。
          const nav = (ctx as unknown as { get?: (key: string) => unknown }).get?.('settingsNavigation') as { open?: (target: { section: string }) => void } | undefined
          if (typeof nav?.open !== 'function') return false
          requestSettingsPage(page)
          nav.open({ section: 'skyterm' })
          return true
        },
      }),
    }, SkyTermPanel)
  }), 'skyterm: main panel')

  // 左栏图标行。
  ctx.effect(() => ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist',
    id: PANEL_ID,
    order: 50,
    label: () => t('panel'),
    locale: NS,
  }, SkyTermIcon)), 'skyterm: sidebar entry')

  // 设置卡。
  ctx.effect(() => ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: 'skyterm',
    order: 50,
    label: () => t('settings'),
    locale: NS,
    inject: () => ({ client }),
  }, SkyTermSettings)), 'skyterm: settings')
}
