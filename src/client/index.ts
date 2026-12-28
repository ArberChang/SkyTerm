/**
 * SkyTerm 客户端入口：注册左侧独立入口（main + sidebar.panellist）、
 * 设置卡（settings.section）、皮肤联动、快捷键与多语言。
 *
 * 参考 DSH 官方 plugin-manager 的注册范式：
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
import type {} from '@deepseek-ai/dsh-client-shortcuts/client'
import type {} from '@deepseek-ai/dsh-api-gateway/client'
import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots/client'
import { SkyTermClient } from './service.ts'
import { SkyTermPanel } from './SkyTermPanel.tsx'
import { SkyTermSettings } from './SkyTermSettings.tsx'
import { zh, en, type SkyTermLocaleKey } from './locale.ts'

export const NS = 'skyterm'
export const PANEL_ID = 'skyterm' as MainPanelId

declare module '@deepseek-ai/dsh-client-ui-slots/client' {
  interface LocaleNamespaceMap {
    skyterm: SkyTermLocaleKey
  }
}

/** 客户端半侧所需服务。 */
export const inject = ['slots', 'locale', 'theme', 'layout', 'remote', 'remote:skyterm', 'shortcuts']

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

/** 注册 SkyTerm 客户端插件。 */
export function apply(ctx: Context): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'skyterm: dictionaries')

  const client = new SkyTermClient(ctx)
  const t = ctx.locale.bind(NS)

  // 主面板内容（keyed，key = 面板 id）。
  ctx.effect(() => ctx.slots.inject('main', function* () {
    yield ctx.slots.register({
      name: 'main',
      key: PANEL_ID,
      locale: NS,
      inject: () => ({ client }),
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

  // 快捷键：打开 SkyTerm 面板。
  ctx.effect(() => ctx.shortcuts.register({
    id: 'skyterm.open',
    label: () => t('title'),
    aliases: ['skyterm', 'eterm'],
    defaults: {
      'desktop:macos': { code: 'KeyE', modifiers: ['primary', 'shift'] },
      'web:macos': { code: 'KeyE', modifiers: ['primary', 'shift'] },
    },
    regions: ['page', 'editable', 'terminal'],
    modals: [],
    resolve: () => ({ status: 'handled', run: () => { ctx.layout.selectPanel(PANEL_ID) } }),
  }), 'skyterm: shortcut')
}
