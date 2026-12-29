/**
 * SkyTerm 设置中心：连接与登录 / 终端外观 / 连接策略 / 键盘与批处理 / 打印与通知。
 *
 * 不再保留没有实现承载的静态选项（邮件、数据库、工作日志、城市与航司代码等页面已移除）。
 * 每个字段都有真实读取方：连接参数用于在线登录与代理拨号，外观用于终端主题，
 * 键盘映射与批处理由 TerminalCanvas 响应，打印与通知由 SkyTermPanel 执行。
 */

import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type ReactElement } from 'react'
import { Dialog } from './dialogs.tsx'
import type { ConnectionPolicy, EtermSystem, SkinMode } from '../types.ts'
import type { SkyTermClient } from './service.ts'

// ============================================================================
// 数据模型与默认值
// ============================================================================

export interface GeneralSettings {
  sealCallback: boolean
  monitorPrinter: boolean
  maxHistoryScreens: number
}

export interface UserSettings {
  username: string
  /** 在线登录密码；仅在「记住密码」勾选时写入本机存储。 */
  password: string
  rememberPassword: boolean
  secureTransport: boolean
  server: string
  port: number
  system: EtermSystem
}

export interface ProxySettings {
  enabled: boolean
  noAuth: boolean
  username: string
  type: string
  host: string
  port: number
}

export interface KeyBinding {
  readonly func: string
  readonly desc: string
  readonly key: string
}

export interface BatchBinding {
  readonly key: string
  readonly name: string
  readonly content: string
}

export interface AppearanceSettings {
  readonly fontFamily: string
  readonly fontSize: number
  readonly foreground: string
  readonly background: string
}

export interface ParamSettings {
  general: GeneralSettings
  user: UserSettings
  proxy: ProxySettings
  keys: readonly KeyBinding[]
  batch: { bindings: readonly BatchBinding[] }
  appearance: AppearanceSettings
}

// 固定内置服务器地址（顺序与 eTerm 3 用户设定下拉完全一致）：只可选择，不可增加、删除或修改。
export const DEFAULT_SERVERS: readonly string[] = [
  '10.6.168.101', 'pek3.eterm.com.cn', 'pek8.eterm.com.cn', 'pek1.eterm.com.cn',
  '10.6.168.100', '10.6.168.103', '10.6.168.104', '10.6.168.108', '10.6.168.118',
  '10.6.185.118', '10.5.112.3', '10.5.112.4', '10.6.185.103', '10.6.185.131',
  '122.119.129.71', '122.119.129.72', '122.119.23.194', '122.119.97.12', '122.119.97.15',
  '122.119.96.11', '122.119.97.17', '122.119.129.98', '10.6.185.246', '10.6.168.126',
]
export const DEFAULT_SERVER = 'pek3.eterm.com.cn'
export const SERVER_SYSTEMS: readonly EtermSystem[] = ['ICS', 'DCS', 'CRS']
export const SYSTEM_LABELS: Readonly<Record<EtermSystem, string>> = { ICS: '订座系统', DCS: '离港系统', CRS: '代理人系统' }

/** 键盘设定里可绑定的动作。TerminalCanvas 按 func 执行对应操作。 */
export const KEY_ACTIONS: readonly { readonly func: string; readonly desc: string; readonly key: string }[] = [
  { func: 'DUPLICATE_LINE', desc: '重复上一条指令到输入行', key: 'F3' },
  { func: 'ERASE_ALL', desc: '清屏（保留当前输入行）', key: 'Ctrl+L' },
  { func: 'ERASE_WHOLELINE', desc: '清空当前输入行', key: 'Ctrl+U' },
  { func: 'ERASE_TO_LINEEND', desc: '删除光标到行末', key: 'Ctrl+K' },
]

const LEGACY_FUNC: Readonly<Record<string, readonly string[]>> = {
  ERASE_ALL: ['ERASE_ALL_INCLUDE_ATTRIBUTES', 'ERASE_ALL_EXCEPT_ATTRIBUTES'],
}

const DEFAULT_BATCH_NAMES: readonly string[] = [
  '帮助', '查询座位', '提取 PNR', '快速订位', '国内证件', '国际证件', '签注 1', '出票时限',
]

const DEFAULT_BATCH: readonly BatchBinding[] = DEFAULT_BATCH_NAMES.map((name, i) => ({
  key: `Ctrl+F${i + 1}`, name, content: '',
}))

const DEFAULT_APPEARANCE: AppearanceSettings = { fontFamily: '', fontSize: 15, foreground: '#33ff33', background: '#000000' }

const DEFAULT_SETTINGS: ParamSettings = {
  general: { sealCallback: true, monitorPrinter: true, maxHistoryScreens: 20 },
  user: { username: '', password: '', rememberPassword: true, secureTransport: true, server: DEFAULT_SERVER, port: 443, system: 'ICS' },
  proxy: { enabled: false, noAuth: true, username: '', type: 'Socks5', host: '', port: 1080 },
  keys: KEY_ACTIONS,
  batch: { bindings: DEFAULT_BATCH },
  appearance: DEFAULT_APPEARANCE,
}

const STORAGE_KEY = 'skyterm.params.settings.v1'
const PROXY_PASSWORD_KEY = 'skyterm.proxyPassword.v1'
export const PARAMS_CHANGED_EVENT = 'skyterm:params-changed'
export const BATCH_RUN_EVENT = 'skyterm:run-batch'

const HOTKEY_RE = /^(?:(?:Ctrl|Alt|Shift)\+)*(?:[A-Z0-9]|F(?:[1-9]|1[0-2])|PageUp|PageDown|Insert|Delete|Home|End|Space|Tab)$/
const SPECIAL_KEYS: Readonly<Record<string, string>> = {
  pageup: 'PageUp', pagedown: 'PageDown', insert: 'Insert', delete: 'Delete',
  home: 'Home', end: 'End', space: 'Space', tab: 'Tab',
}

/** 规范化按键文本，如 `ctrl + f1` → `Ctrl+F1`。 */
export function normalizeHotkey(input: string): string {
  const parts = input.trim().split('+').map((p) => p.trim()).filter((p) => p.length > 0)
  if (parts.length === 0) return ''
  const rawKey = parts.pop()!
  const lower = rawKey.toLowerCase()
  const key = SPECIAL_KEYS[lower] ?? (/^f\d{1,2}$/i.test(rawKey) ? rawKey.toUpperCase() : rawKey.length === 1 ? rawKey.toUpperCase() : rawKey[0]!.toUpperCase() + rawKey.slice(1).toLowerCase())
  const mods: string[] = []
  for (const p of parts) {
    const low = p.toLowerCase()
    if (low === 'ctrl' || low === 'control') { if (!mods.includes('Ctrl')) mods.push('Ctrl') }
    else if (low === 'alt' || low === 'option') { if (!mods.includes('Alt')) mods.push('Alt') }
    else if (low === 'shift') { if (!mods.includes('Shift')) mods.push('Shift') }
  }
  return [...mods, key].join('+')
}

/** 合法快捷键：单字母/数字必须带修饰键，功能键可单按。 */
export function isValidHotkey(value: string): boolean {
  const key = normalizeHotkey(value)
  if (!HOTKEY_RE.test(key)) return false
  return !/^[A-Z0-9]$/.test(key)
}

function normalizeKeys(stored: unknown): readonly KeyBinding[] {
  const list = Array.isArray(stored) ? stored as { func?: unknown; key?: unknown }[] : []
  return KEY_ACTIONS.map((action) => {
    const names = [action.func, ...(LEGACY_FUNC[action.func] ?? [])]
    const found = list.find((k) => typeof k?.func === 'string' && names.includes(k.func as string) && typeof k.key === 'string' && isValidHotkey(k.key))
    return { func: action.func, desc: action.desc, key: found ? normalizeHotkey(String(found.key)) : action.key }
  })
}

function normalizeBatch(stored: unknown): readonly BatchBinding[] {
  if (!Array.isArray(stored) || stored.length === 0) return DEFAULT_BATCH
  const out: BatchBinding[] = []
  for (const item of stored as { key?: unknown; name?: unknown; content?: unknown }[]) {
    if (typeof item?.key !== 'string') continue
    const key = normalizeHotkey(item.key)
    if (!isValidHotkey(key)) continue
    out.push({
      key,
      name: typeof item.name === 'string' ? item.name : '',
      content: typeof item.content === 'string' ? item.content : '',
    })
  }
  return out.length > 0 ? out : DEFAULT_BATCH
}

export function loadProxyPassword(): string {
  try { return localStorage.getItem(PROXY_PASSWORD_KEY) ?? '' } catch { return '' }
}

export function saveProxyPassword(password: string): void {
  try { localStorage.setItem(PROXY_PASSWORD_KEY, password) } catch { /* 本机存储不可用时忽略 */ }
}

/** 兼容旧版：密码曾单独存在 rememberedLogin 里；新版本统一到用户设定并同步写入两处。 */
function loadLegacyRemembered(): { password: string; remember: boolean } {
  try {
    const raw = localStorage.getItem('skyterm.rememberedLogin.v1')
    if (!raw) return { password: '', remember: true }
    const parsed = JSON.parse(raw) as { password?: unknown; remember?: unknown }
    return { password: typeof parsed.password === 'string' ? parsed.password : '', remember: parsed.remember !== false }
  } catch { return { password: '', remember: true } }
}

export function loadParamSettings(): ParamSettings {
  const fallback = (): ParamSettings => ({ ...DEFAULT_SETTINGS, user: { ...DEFAULT_SETTINGS.user }, batch: { bindings: [...DEFAULT_BATCH] } })
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback()
    const parsed = JSON.parse(raw) as {
      general?: Partial<GeneralSettings>; user?: Partial<UserSettings>; proxy?: Partial<ProxySettings>
      keys?: unknown; batch?: { bindings?: unknown }; appearance?: Partial<AppearanceSettings>
    }
    const userMerged = { ...DEFAULT_SETTINGS.user, ...(parsed.user ?? {}) } as UserSettings & { remember?: boolean }
    const storedServer = typeof userMerged.server === 'string' ? userMerged.server.trim() : ''
    const system = userMerged.system === 'DCS' || userMerged.system === 'CRS' || userMerged.system === 'ICS' ? userMerged.system : 'ICS'
    const rawRememberPassword = (parsed.user as { rememberPassword?: unknown } | undefined)?.rememberPassword
    const usersRemember = typeof rawRememberPassword === 'boolean' ? rawRememberPassword : undefined
    const legacy = loadLegacyRemembered()
    const rememberPassword = usersRemember ?? legacy.remember
    const password = typeof (parsed.user as { password?: unknown } | undefined)?.password === 'string'
      ? (rememberPassword ? userMerged.password : '')
      : (rememberPassword ? legacy.password : '')
    return {
      general: { ...DEFAULT_SETTINGS.general, ...(parsed.general ?? {}) },
      user: {
        username: typeof userMerged.username === 'string' ? userMerged.username : '',
        password,
        rememberPassword,
        secureTransport: userMerged.secureTransport !== false,
        server: DEFAULT_SERVERS.includes(storedServer) ? storedServer : DEFAULT_SERVER,
        port: Number.isFinite(userMerged.port) ? userMerged.port : 443,
        system,
      },
      proxy: { ...DEFAULT_SETTINGS.proxy, ...(parsed.proxy ?? {}) },
      keys: normalizeKeys(parsed.keys),
      batch: { bindings: normalizeBatch(parsed.batch?.bindings) },
      appearance: { ...DEFAULT_APPEARANCE, ...(parsed.appearance ?? {}) },
    }
  } catch {
    return fallback()
  }
}

/** 校验并保存参数设置；保存成功后广播事件，主面板据此刷新键盘/批处理/回滚设置。 */
export function saveParamSettings(settings: ParamSettings): void {
  const cleaned: ParamSettings = {
    general: { ...settings.general },
    user: {
      username: settings.user.username,
      password: settings.user.rememberPassword ? settings.user.password : '',
      rememberPassword: settings.user.rememberPassword,
      secureTransport: settings.user.secureTransport,
      server: DEFAULT_SERVERS.includes(settings.user.server) ? settings.user.server : DEFAULT_SERVER,
      port: settings.user.port,
      system: settings.user.system,
    },
    proxy: { ...settings.proxy, host: settings.proxy.host.trim(), username: settings.proxy.username.trim() },
    keys: settings.keys.map((k) => ({ func: k.func, desc: k.desc, key: normalizeHotkey(k.key) })),
    batch: { bindings: settings.batch.bindings.map((b) => ({ key: normalizeHotkey(b.key), name: b.name.trim(), content: b.content })) },
    appearance: { ...settings.appearance, fontFamily: settings.appearance.fontFamily.trim() },
  }
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned)) } catch { /* 存储不可用时忽略 */ }
  try { window.dispatchEvent(new CustomEvent(PARAMS_CHANGED_EVENT)) } catch { /* 非浏览器环境忽略 */ }
}

// ============================================================================
// 设置页导航（DSH 系统设置 ←→ 插件工具栏）
// ============================================================================

export type PageId = 'connection' | 'appearance' | 'policy' | 'keys' | 'printing'
type LegacyPage = 'general' | 'users-info' | 'user' | 'proxy' | 'mail-info' | 'mail' | 'db' | 'printer'
  | 'keyboard-info' | 'keyboard' | 'batch' | 'worklog' | 'cities' | 'airlines' | 'session-info' | 'session1-info' | 'session-print' | 'session-font'

const PAGE_IDS: readonly PageId[] = ['connection', 'appearance', 'policy', 'keys', 'printing']
export const PAGE_LABELS: Readonly<Record<PageId, string>> = {
  connection: '连接与登录', appearance: '终端外观', policy: '连接策略', keys: '键盘与批处理', printing: '打印与通知',
}

export function normalizeSettingsPage(page?: string | null): PageId {
  if (page && (PAGE_IDS as readonly string[]).includes(page)) return page as PageId
  const legacy: Partial<Record<LegacyPage, PageId>> = {
    general: 'connection', 'users-info': 'connection', user: 'connection', proxy: 'connection',
    'mail-info': 'printing', mail: 'printing', printer: 'printing', 'session-print': 'printing',
    'session-info': 'appearance', 'session1-info': 'appearance', 'session-font': 'appearance',
    'keyboard-info': 'keys', keyboard: 'keys', batch: 'keys',
    worklog: 'printing', cities: 'keys', airlines: 'keys', db: 'printing',
  }
  return (page && legacy[page as LegacyPage]) || 'connection'
}

let pendingPage: PageId | undefined
const pageListeners = new Set<(page: PageId) => void>()

/** 工具栏按钮调用：先把目标页登记下来，再让 DSH 打开 SkyTerm 设置。 */
export function requestSettingsPage(page?: string | null): void {
  const next = normalizeSettingsPage(page)
  if (pageListeners.size > 0) {
    // 设置页已挂载：直接切换分组，不留下待消费的焦点，避免下次手动打开还停在该页。
    pendingPage = undefined
    for (const listener of pageListeners) listener(next)
    return
  }
  pendingPage = next
}

export function consumePendingSettingsPage(): PageId | undefined {
  const next = pendingPage
  pendingPage = undefined
  return next
}

export function subscribeSettingsPage(listener: (page: PageId) => void): () => void {
  pageListeners.add(listener)
  return () => { pageListeners.delete(listener) }
}

/** 立即运行一条批处理项：由已挂载的主面板负责发到当前终端，否则直接走宿主。 */
export function runBatchBinding(binding: BatchBinding): boolean {
  const content = binding.content.trim()
  if (!content) return false
  try {
    const handled = !window.dispatchEvent(new CustomEvent(BATCH_RUN_EVENT, { detail: { content }, cancelable: true }))
    if (handled) return true
  } catch { /* 继续走直接发送 */ }
  return false
}

// ============================================================================
// 校验
// ============================================================================

export interface SettingIssue {
  readonly page: PageId
  readonly message: string
}

export interface EditableConfig {
  readonly defaultMode: 'offline' | 'online'
  readonly skin: SkinMode
  readonly cols: number
  readonly rows: number
  readonly fontSize: number
  readonly policy: ConnectionPolicy
}

const SKINS: readonly SkinMode[] = ['eterm-light', 'claude-dark', 'follow-dsh', 'follow-system', 'classic-green', 'amber', 'paper', 'high-contrast', 'midnight']
const SKIN_LABELS: Readonly<Record<SkinMode, string>> = {
  'eterm-light': 'eTerm 白（白框黑屏 · 默认）', 'claude-dark': 'Claude 黑（全黑）', 'follow-dsh': '跟随 DSH',
  'follow-system': '跟随系统', 'classic-green': '经典绿 — ETERM 黑屏', amber: '琥珀 — ETERM 黑屏',
  paper: '白底', 'high-contrast': '高对比', midnight: '深蓝',
}

const HOST_RE = /^[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?$|^\[[0-9A-Fa-f:]+\]$/
const COLOR_RE = /^#[0-9a-fA-F]{6}$/
const FONT_RE = /^[A-Za-z0-9 ,._"'-]*$/

function isIntInRange(value: number, min: number, max: number): boolean {
  return Number.isInteger(value) && value >= min && value <= max
}

/** 全量校验：任何一项不合法都不能保存。返回问题清单与实际所属分组。 */
export function validateParamSettings(draft: ParamSettings, password: string, cfg: EditableConfig): SettingIssue[] {
  const issues: SettingIssue[] = []
  const add = (page: PageId, message: string): void => { issues.push({ page, message }) }

  // —— 连接与登录 ——
  const { user, proxy } = draft
  if (!user.server.trim()) add('connection', '请选择默认服务器地址')
  else if (!DEFAULT_SERVERS.includes(user.server)) add('connection', '默认服务器必须从内置服务器地址列表中选择（列表固定，不可自定义）')
  if (!isIntInRange(user.port, 1, 65535)) add('connection', '用户设定端口需为 1–65535 的整数')
  if (/[\r\n\t]/.test(user.username)) add('connection', '用户名不能包含控制字符')
  if (user.password.length > 256) add('connection', '密码过长（最多 256 个字符）')
  if (/[\r\n]/.test(user.password)) add('connection', '密码不能包含换行符')
  if (!SERVER_SYSTEMS.includes(user.system)) add('connection', '系统类型只能是 ICS、DCS 或 CRS')
  if (proxy.enabled) {
    if (!proxy.host.trim()) add('connection', '已启用代理服务器：请填写代理服务器地址')
    else if (!HOST_RE.test(proxy.host.trim()) && !/^[A-Za-z0-9.-]+$/.test(proxy.host.trim())) add('connection', '代理服务器地址格式无效')
    if (!isIntInRange(proxy.port, 1, 65535)) add('connection', '代理服务器端口需为 1–65535 的整数')
    if (proxy.type !== 'Socks5' && proxy.type !== 'HTTP') add('connection', '代理类型只支持 Socks5 或 HTTP')
    if (!proxy.noAuth && !proxy.username.trim()) add('connection', '代理服务器需要认证：请填写用户名，或勾选「不需要认证」')
    if (!proxy.noAuth && password.length > 0 && /[\r\n]/.test(password)) add('connection', '代理密码不能包含换行符')
  }

  // —— 终端外观（全局 + 当前会话覆盖）——
  if (!SKINS.includes(cfg.skin)) add('appearance', '终端皮肤不在可选范围内')
  if (!isIntInRange(cfg.cols, 24, 200)) add('appearance', '终端列数需为 24–200 的整数')
  if (!isIntInRange(cfg.rows, 5, 100)) add('appearance', '终端行数需为 5–100 的整数')
  if (!isIntInRange(cfg.fontSize, 8, 40)) add('appearance', '终端字号需为 8–40 的整数')
  if (!isIntInRange(draft.general.maxHistoryScreens, 1, 999)) add('appearance', '保留历史屏幕数需为 1–999 的整数')
  if (!isIntInRange(draft.appearance.fontSize, 8, 40)) add('appearance', '会话字号需为 8–40 的整数')
  if (!COLOR_RE.test(draft.appearance.foreground)) add('appearance', '会话前景色需为 #RRGGBB 六位十六进制颜色')
  if (!COLOR_RE.test(draft.appearance.background)) add('appearance', '会话背景色需为 #RRGGBB 六位十六进制颜色')
  if (!FONT_RE.test(draft.appearance.fontFamily)) add('appearance', '会话字体只能包含字体名称、空格、逗号与引号')
  if (draft.appearance.fontFamily.length > 80) add('appearance', '会话字体名称过长（最多 80 字符）')

  // —— 连接策略 ——
  const p = cfg.policy
  if (!Number.isFinite(p.heartbeatIntervalMs) || p.heartbeatIntervalMs < 0) add('policy', '心跳间隔不能为负数')
  if (!Number.isFinite(p.heartbeatTimeoutMs) || p.heartbeatTimeoutMs < 0) add('policy', '心跳超时不能为负数')
  if (p.heartbeatIntervalMs > 0 && p.heartbeatTimeoutMs > 0 && p.heartbeatTimeoutMs < p.heartbeatIntervalMs) add('policy', '心跳超时必须不小于心跳间隔')
  if (!Number.isFinite(p.backoffBaseMs) || p.backoffBaseMs < 100) add('policy', '重连退避基数至少 100 ms')
  if (!Number.isFinite(p.backoffMaxMs) || p.backoffMaxMs < p.backoffBaseMs) add('policy', '退避上限需不小于退避基数')
  if (p.heartbeatIntervalMs > 0 && p.heartbeatTimeoutMs > 0 && p.heartbeatTimeoutMs > 8000 && p.heartbeatIntervalMs < 1000) add('policy', '心跳间隔过短（少于 1 秒）会持续占用连接，请调大间隔或关闭心跳')
  if (p.heartbeatIntervalMs > 0 && p.heartbeatString.length === 0) add('policy', '心跳间隔大于 0 时，心跳内容不能为空')
  if (p.heartbeatString.length > 64) add('policy', '心跳内容最多 64 个字符')
  if (!p.reconnect && p.maxReconnect !== 0) add('policy', '关闭自动重连时重连次数应为 0')

  // —— 键盘与批处理 ——
  const usedKeys = new Map<string, string>()
  for (const action of KEY_ACTIONS) {
    const binding = draft.keys.find((k) => k.func === action.func)
    if (!binding) { add('keys', `键盘设定缺少动作「${action.desc}」`); continue }
    if (!isValidHotkey(binding.key)) { add('keys', `键盘设定「${action.desc}」的按键「${binding.key}」无效（示例：F3、Ctrl+L、Ctrl+Alt+K；单字母必须带修饰键）`); continue }
    const key = normalizeHotkey(binding.key)
    const prev = usedKeys.get(key)
    if (prev) add('keys', `快捷键 ${key} 被「${prev}」和「${action.desc}」同时占用`)
    else usedKeys.set(key, action.desc)
  }
  if (draft.batch.bindings.length === 0) add('keys', '批处理设定至少保留一条')
  const batchKeys = new Set<string>()
  draft.batch.bindings.forEach((binding, index) => {
    const label = binding.name.trim() || `第 ${index + 1} 条`
    if (!binding.name.trim()) add('keys', `批处理第 ${index + 1} 条缺少名称`)
    if (binding.name.length > 40) add('keys', `批处理「${label}」名称过长（最多 40 字符）`)
    if (!isValidHotkey(binding.key)) { add('keys', `批处理「${label}」的快捷键「${binding.key}」无效（示例：Ctrl+F1、Ctrl+Alt+1）`); return }
    const key = normalizeHotkey(binding.key)
    if (batchKeys.has(key)) add('keys', `批处理快捷键 ${key} 重复`)
    batchKeys.add(key)
    const keyboardOwner = usedKeys.get(key)
    if (keyboardOwner) add('keys', `批处理「${label}」的快捷键 ${key} 与键盘设定「${keyboardOwner}」冲突`)
    if (binding.content.length > 4000) add('keys', `批处理「${label}」的内容过长（最多 4000 字符）`)
    if (binding.content.includes('\n')) add('keys', `批处理「${label}」内容包含换行：一条批处理项只发送一条指令`)
  })

  return issues
}

// ============================================================================
// 小组件
// ============================================================================

function Card({ title, desc, children, extra }: { readonly title: string; readonly desc?: string; readonly children: ReactElement | readonly ReactElement[] | false | null; readonly extra?: ReactElement }): ReactElement {
  return (
    <section className="skyterm-set-card">
      <div className="skyterm-set-cardhead">
        <div>
          <h3 className="skyterm-set-cardtitle">{title}</h3>
          {desc ? <p className="skyterm-set-carddesc">{desc}</p> : null}
        </div>
        {extra}
      </div>
      {children}
    </section>
  )
}

function Check({ checked, onChange, label, hint }: { readonly checked: boolean; readonly onChange: (value: boolean) => void; readonly label: string; readonly hint?: string }): ReactElement {
  return (
    <label className="skyterm-check skyterm-set-check">
      <input type="checkbox" checked={checked} onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.checked)} />
      <span>{label}</span>
      {hint ? <span className="skyterm-set-hint skyterm-set-checkhint">{hint}</span> : null}
    </label>
  )
}

const ICON_REFRESH = '↻'

// ============================================================================
// 设置主体
// ============================================================================

export interface ParamSettingsDialogProps {
  readonly client: SkyTermClient
  readonly onClose?: () => void
  readonly onLog?: (text: string, level?: 'info' | 'warn' | 'error') => void
  readonly initialPage?: PageId
  /** 直接嵌进 DSH 系统设置页，不渲染弹窗容器。 */
  readonly embedded?: boolean
}

export function ParamSettingsDialog({ client, onClose, onLog, initialPage, embedded = false }: ParamSettingsDialogProps): ReactElement {
  return <SettingsBody client={client} onClose={onClose} onLog={onLog} initialPage={initialPage} embedded={embedded} />
}

function SettingsBody({ client, onClose, onLog, initialPage, embedded }: Required<Omit<ParamSettingsDialogProps, 'onClose' | 'onLog' | 'initialPage'>> & { readonly onClose?: () => void; readonly onLog?: (text: string, level?: 'info' | 'warn' | 'error') => void; readonly initialPage?: PageId }): ReactElement {
  const [draft, setDraft] = useState<ParamSettings>(() => loadParamSettings())
  const [proxyPassword, setProxyPassword] = useState<string>(() => loadProxyPassword())
  const [appearanceTouched, setAppearanceTouched] = useState(false)
  const [page, setPage] = useState<PageId>(() => pendingPage ?? normalizeSettingsPage(initialPage))
  const [cfg, setCfg] = useState<EditableConfig>(() => {
    const c = client.getConfig()
    return { defaultMode: c.defaultMode, skin: c.skin, cols: c.cols, rows: c.rows, fontSize: c.fontSize, policy: c.policy }
  })
  const [issues, setIssues] = useState<readonly SettingIssue[]>([])
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [overrideOn, setOverrideOn] = useState(false)
  const [clientState, setClientState] = useState(() => client.getState())
  const [printer, setPrinter] = useState<{ detected: boolean; systemPrinter: string | null; localStatus: string; port: string; type: string; detail?: string } | undefined>(undefined)
  const [printerLoading, setPrinterLoading] = useState(false)
  const [focusIssue, setFocusIssue] = useState(0)

  const log = useCallback((text: string, level: 'info' | 'warn' | 'error' = 'info'): void => {
    if (onLog) onLog(text, level)
    else client.log(text, level)
  }, [client, onLog])

  useEffect(() => client.subscribe(setClientState), [client])
  useEffect(() => {
    consumePendingSettingsPage()
    return subscribeSettingsPage(setPage)
  }, [])
  useEffect(() => {
    let cancelled = false
    void client.refreshConfig().then((c) => {
      if (cancelled) return
      setCfg({ defaultMode: c.defaultMode, skin: c.skin, cols: c.cols, rows: c.rows, fontSize: c.fontSize, policy: c.policy })
    })
    return () => { cancelled = true }
  }, [client])

  const activeId = clientState.activeId
  const activeSession = clientState.sessions.find((s) => s.id === activeId)
  const activeKey = activeId ?? ''
  const lastActiveRef = useRef<string>('__init__')
  useEffect(() => {
    if (lastActiveRef.current === activeKey) return
    lastActiveRef.current = activeKey
    setOverrideOn(Boolean(activeKey && client.getState().appearances[activeKey]))
  }, [activeKey, client])

  const refreshPrinters = useCallback((): void => {
    setPrinterLoading(true)
    void client.detectPrinters().then((info) => {
      setPrinterLoading(false)
      setPrinter(info ?? { detected: false, systemPrinter: null, localStatus: '未知', port: '未知', type: '未知', detail: '宿主未返回打印机检测结果' })
    })
  }, [client])

  useEffect(() => {
    if (page === 'printing' && printer === undefined && !printerLoading) refreshPrinters()
  }, [page, printer, printerLoading, refreshPrinters])

  const patch = useCallback(<K extends keyof ParamSettings>(key: K, value: ParamSettings[K]): void => {
    setDraft((prev) => ({ ...prev, [key]: value }))
    setSaved(false)
  }, [])

  const updateCfg = useCallback((next: Partial<EditableConfig>): void => {
    setCfg((prev) => ({ ...prev, ...next }))
    setSaved(false)
  }, [])

  // 统一处理回车提交，避免在输入框里回车触发浏览器默认行为。
  const save = useCallback(async (): Promise<void> => {
    const found = validateParamSettings(draft, proxyPassword, cfg)
    if (found.length > 0) {
      setIssues(found)
      setSaved(false)
      setFocusIssue((n) => n + 1)
      setPage(found[0]!.page)
      return
    }
    setSaving(true)
    setIssues([])
    saveParamSettings(draft)
    saveProxyPassword(proxyPassword)
    const savedCfg = await client.saveConfig({
      defaultMode: cfg.defaultMode, skin: cfg.skin, cols: cfg.cols, rows: cfg.rows, fontSize: cfg.fontSize, policy: cfg.policy,
    })
    setCfg({ defaultMode: savedCfg.defaultMode, skin: savedCfg.skin, cols: savedCfg.cols, rows: savedCfg.rows, fontSize: savedCfg.fontSize, policy: savedCfg.policy })
    if (activeId && (overrideOn || appearanceTouched)) { client.setAppearance(activeId, draft.appearance); setOverrideOn(true) }
    setAppearanceTouched(false)
    setSaving(false)
    setSaved(true)
    log(`设置已保存并生效：${PAGE_LABELS[page]}`)
  }, [draft, proxyPassword, cfg, overrideOn, appearanceTouched, activeId, client, log, page])

  // Ctrl/Cmd+S 保存，输入框内回车不冒泡提交。
  const saveRef = useRef(save)
  saveRef.current = save
  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
        event.preventDefault()
        void saveRef.current()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const issuesByPage = useMemo(() => {
    const map: Partial<Record<PageId, number>> = {}
    for (const issue of issues) map[issue.page] = (map[issue.page] ?? 0) + 1
    return map
  }, [issues])

  const applyAppearanceNow = (): void => {
    if (!activeId) { log('当前没有 SkyTerm 会话：先打开会话，再应用字体/颜色', 'warn'); return }
    client.setAppearance(activeId, draft.appearance)
    setOverrideOn(true)
    setAppearanceTouched(false)
    setSaved(false)
    log('字体/颜色已应用到当前会话')
  }

  const followSkin = (): void => {
    if (!activeId) { log('当前没有 SkyTerm 会话', 'warn'); return }
    client.setAppearance(activeId, undefined)
    setOverrideOn(false)
    setAppearanceTouched(false)
    setSaved(false)
    log('当前会话已恢复跟随皮肤')
  }

  const runBatch = (binding: BatchBinding, index: number): void => {
    if (!binding.content.trim()) { log(`批处理第 ${index + 1} 条未填写指令内容`, 'warn'); return }
    if (binding.content.includes('\n')) { log('批处理内容只能包含一条指令', 'warn'); return }
    if (runBatchBinding(binding)) { log(`已发送批处理「${binding.name || binding.key}」：${binding.content}`); return }
    const active = client.getActive()
    if (!active || active.status !== 'connected') { log('没有已连接的会话，无法发送批处理指令', 'warn'); return }
    void client.send(active.id, binding.content.trim())
    log(`已发送批处理「${binding.name || binding.key}」：${binding.content}`)
  }

  // —— 草稿编辑辅助 ——
  const setUser = (next: Partial<UserSettings>): void => patch('user', { ...draft.user, ...next })
  const setProxy = (next: Partial<ProxySettings>): void => patch('proxy', { ...draft.proxy, ...next })
  const setGeneral = (next: Partial<GeneralSettings>): void => patch('general', { ...draft.general, ...next })
  const setAppearance = (next: Partial<AppearanceSettings>): void => {
    patch('appearance', { ...draft.appearance, ...next })
    setAppearanceTouched(true)
  }

  const restoreKeys = (): void => {
    setDraft((prev) => ({
      ...prev,
      keys: KEY_ACTIONS.map((a) => ({ func: a.func, desc: a.desc, key: a.key })),
      batch: { bindings: DEFAULT_BATCH.map((b) => ({ ...b })) },
    }))
    setSaved(false)
  }

  const updateKey = (func: string, value: string): void => {
    patch('keys', draft.keys.map((k) => (k.func === func ? { ...k, key: value } : k)))
  }

  const updateBatch = (index: number, next: Partial<BatchBinding>): void => {
    patch('batch', { bindings: draft.batch.bindings.map((b, i) => (i === index ? { ...b, ...next } : b)) })
  }

  const addBatch = (): void => {
    const used = new Set(draft.batch.bindings.map((b) => normalizeHotkey(b.key)))
    let n = 9
    while (used.has(`Ctrl+F${n}`) || used.has(`Ctrl+F${n % 12 || 12}`)) n += 1
    const key = n <= 12 ? `Ctrl+F${n}` : `Ctrl+Alt+${(n % 9) + 1}`
    patch('batch', { bindings: [...draft.batch.bindings, { key, name: `批处理 ${draft.batch.bindings.length + 1}`, content: '' }] })
  }

  const removeBatch = (index: number): void => {
    patch('batch', { bindings: draft.batch.bindings.filter((_, i) => i !== index) })
  }

  // ==========================================================================
  // 各分组内容
  // ==========================================================================

  const connectionPage = (
    <>
      <Card title="用户设定" desc="用户名、密码、默认服务器与系统类型会带入在线登录框。服务器地址为内置固定列表，只能下拉选择，不可增加、删除或修改。">
        <div className="skyterm-set-stack">
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">用户名</span>
            <input className="skyterm-input" value={draft.user.username} spellCheck={false} autoComplete="off"
              onChange={(e: ChangeEvent<HTMLInputElement>) => setUser({ username: e.target.value })} />
          </label>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">密码</span>
            <input className="skyterm-input" type="password" value={draft.user.password} spellCheck={false} autoComplete="new-password"
              placeholder="在线登录密码" onChange={(e: ChangeEvent<HTMLInputElement>) => setUser({ password: e.target.value })} />
          </label>
          <div className="skyterm-set-rowcheck">
            <Check checked={draft.user.rememberPassword} onChange={(v) => setUser({ rememberPassword: v, password: v ? draft.user.password : '' })} label="记住密码，下次登录不再输入" hint={draft.user.rememberPassword ? '密码随用户设定保存在本机浏览器，在线登录框自动带出' : '不保存密码，下次在线登录时需重新输入'} />
          </div>
          <label className="skyterm-set-field skyterm-set-field-narrow">
            <span className="skyterm-field-label">认证模式</span>
            <select className="skyterm-select" value="密码认证" disabled aria-label="认证模式（固定为密码认证）">
              <option value="密码认证">密码认证</option>
            </select>
          </label>
        </div>
        <div className="skyterm-set-grid-user">
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">服务器/域名地址（固定 {DEFAULT_SERVERS.length} 个）</span>
            <select className="skyterm-select" value={draft.user.server} onChange={(e: ChangeEvent<HTMLSelectElement>) => setUser({ server: e.target.value })}>
              {DEFAULT_SERVERS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">端口</span>
            <input className="skyterm-input" type="number" min={1} max={65535} value={draft.user.port}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setUser({ port: Number(e.target.value) })} />
          </label>
        </div>
        <div className="skyterm-set-radio-row" role="radiogroup" aria-label="系统类型">
          <span className="skyterm-field-label">系统类型</span>
          {SERVER_SYSTEMS.map((mode) => (
            <label key={mode} className="skyterm-radio" title={SYSTEM_LABELS[mode]}>
              <input type="radio" name="skyterm-user-system" checked={draft.user.system === mode} onChange={() => setUser({ system: mode })} />
              <span>{mode}</span>
            </label>
          ))}
        </div>
        <div className="skyterm-set-rowcheck">
          <Check checked={draft.user.secureTransport} onChange={(v) => setUser({ secureTransport: v })} label="安全传输（TLS）" hint="关闭后按普通 TCP 连接" />
        </div>
        <p className="skyterm-set-hint">默认服务器：{draft.user.server} · 端口 {draft.user.port} · {draft.user.secureTransport ? 'TLS 安全传输' : '普通 TCP'} · {draft.user.system}（{SYSTEM_LABELS[draft.user.system]}）。内置地址共 {DEFAULT_SERVERS.length} 个，与 eTerm 用户设定下拉一致；认证模式固定为密码认证。</p>
      </Card>

      <Card title="代理服务器设定" desc="启用后，在线连接会真实经由代理转发：SOCKS5（含用户名/密码认证）或 HTTP CONNECT 隧道；TLS 在隧道内完成握手，断线重连同样走代理。">
        <Check checked={draft.proxy.enabled} onChange={(v) => setProxy({ enabled: v })} label="使用代理服务器" />
        <div className="skyterm-set-grid skyterm-set-grid-proxy" data-disabled={!draft.proxy.enabled}>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">代理类型</span>
            <select className="skyterm-select" value={draft.proxy.type} disabled={!draft.proxy.enabled}
              onChange={(e: ChangeEvent<HTMLSelectElement>) => setProxy({ type: e.target.value })}>
              <option value="Socks5">SOCKS5</option>
              <option value="HTTP">HTTP CONNECT</option>
            </select>
          </label>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">代理服务器地址</span>
            <input className="skyterm-input" value={draft.proxy.host} placeholder="如 127.0.0.1" spellCheck={false} disabled={!draft.proxy.enabled}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setProxy({ host: e.target.value })} />
          </label>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">代理端口</span>
            <input className="skyterm-input" type="number" min={1} max={65535} value={draft.proxy.port} disabled={!draft.proxy.enabled}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setProxy({ port: Number(e.target.value) })} />
          </label>
        </div>
        <div data-disabled={!draft.proxy.enabled}>
          <Check checked={draft.proxy.noAuth} onChange={(v) => setProxy({ noAuth: v })} label="代理不需要认证" />
          {!draft.proxy.noAuth ? (
            <div className="skyterm-set-grid skyterm-set-grid-auth">
              <label className="skyterm-set-field">
                <span className="skyterm-field-label">代理用户名</span>
                <input className="skyterm-input" value={draft.proxy.username} autoComplete="off" spellCheck={false} disabled={!draft.proxy.enabled}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setProxy({ username: e.target.value })} />
              </label>
              <label className="skyterm-set-field">
                <span className="skyterm-field-label">代理密码（保存在本机浏览器）</span>
                <input className="skyterm-input" type="password" value={proxyPassword} autoComplete="new-password" disabled={!draft.proxy.enabled}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => { setProxyPassword(e.target.value); setSaved(false) }} />
              </label>
            </div>
          ) : null}
        </div>
        <p className="skyterm-set-hint">代理只在「在线登录」时生效；离线练习不经过网络。</p>
      </Card>

      <Card title="启动默认模式" desc="打开 SkyTerm 主面板时自动进入的运行模式。离线练习直接连接本地模拟器；在线业务需要先在登录框完成登录。">
        <div className="skyterm-seg skyterm-settings-seg" role="tablist" aria-label="默认运行模式">
          <button type="button" role="tab" aria-selected={cfg.defaultMode === 'offline'} data-active={cfg.defaultMode === 'offline'} className="skyterm-seg-btn"
            onClick={() => updateCfg({ defaultMode: 'offline' })}>离线练习</button>
          <button type="button" role="tab" aria-selected={cfg.defaultMode === 'online'} data-active={cfg.defaultMode === 'online'} className="skyterm-seg-btn"
            onClick={() => updateCfg({ defaultMode: 'online' })}>在线业务</button>
        </div>
      </Card>
    </>
  )

  const appearancePage = (
    <>
      <Card title="终端基础外观" desc="作用于整个 SkyTerm 面板：皮肤、字符网格、全局字号与可回看的屏幕历史。">
        <div className="skyterm-set-grid skyterm-set-grid-appearance">
          <label className="skyterm-set-field skyterm-set-field-full">
            <span className="skyterm-field-label">终端皮肤</span>
            <select className="skyterm-select" value={cfg.skin} onChange={(e: ChangeEvent<HTMLSelectElement>) => updateCfg({ skin: e.target.value as SkinMode })}>
              {SKINS.map((s) => <option key={s} value={s}>{SKIN_LABELS[s]}</option>)}
            </select>
          </label>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">列数（cols）</span>
            <input className="skyterm-input" type="number" min={24} max={200} value={cfg.cols}
              onChange={(e: ChangeEvent<HTMLInputElement>) => updateCfg({ cols: Number(e.target.value) })} />
          </label>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">行数（rows）</span>
            <input className="skyterm-input" type="number" min={5} max={100} value={cfg.rows}
              onChange={(e: ChangeEvent<HTMLInputElement>) => updateCfg({ rows: Number(e.target.value) })} />
          </label>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">全局字号（px）</span>
            <input className="skyterm-input" type="number" min={8} max={40} value={cfg.fontSize}
              onChange={(e: ChangeEvent<HTMLInputElement>) => updateCfg({ fontSize: Number(e.target.value) })} />
          </label>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">保留历史屏幕数</span>
            <input className="skyterm-input" type="number" min={1} max={999} value={draft.general.maxHistoryScreens}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setGeneral({ maxHistoryScreens: Number(e.target.value) })} />
          </label>
        </div>
        <p className="skyterm-set-hint">每屏 {cfg.rows} 行，当前最多回看 {Math.max(1, draft.general.maxHistoryScreens) * Math.max(5, cfg.rows)} 行历史输出。</p>
      </Card>

      <Card title="当前会话字体与颜色" desc="仅覆盖当前活跃会话的终端前景色、背景色、字体与字号；切换会话后各自保持自己的覆盖，不影响全局皮肤。"
        extra={<span className="skyterm-set-pill" data-on={Boolean(activeId && clientState.appearances[activeId])}>{!activeId ? '暂无会话' : clientState.appearances[activeId] ? '当前会话：自定义覆盖' : '当前会话：跟随皮肤'}</span>}>
        <div className="skyterm-set-grid skyterm-set-grid-appearance">
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">会话字体</span>
            <select className="skyterm-select" value={draft.appearance.fontFamily} onChange={(e: ChangeEvent<HTMLSelectElement>) => setAppearance({ fontFamily: e.target.value })}>
              <option value="">跟随皮肤默认（等宽）</option>
              <option value="Menlo, Monaco, monospace">Menlo / Monaco</option>
              <option value="'SF Mono', Menlo, monospace">SF Mono</option>
              <option value="Consolas, 'Courier New', monospace">Consolas</option>
              <option value="'Courier New', Courier, monospace">Courier New</option>
            </select>
          </label>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">会话字号（px）</span>
            <input className="skyterm-input" type="number" min={8} max={40} value={draft.appearance.fontSize}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setAppearance({ fontSize: Number(e.target.value) })} />
          </label>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">前景色</span>
            <span className="skyterm-set-color">
              <input type="color" value={COLOR_RE.test(draft.appearance.foreground) ? draft.appearance.foreground : '#33ff33'} aria-label="前景色取色器"
                onChange={(e: ChangeEvent<HTMLInputElement>) => setAppearance({ foreground: e.target.value })} />
              <input className="skyterm-input" value={draft.appearance.foreground} spellCheck={false} maxLength={7}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setAppearance({ foreground: e.target.value })} />
            </span>
          </label>
          <label className="skyterm-set-field">
            <span className="skyterm-field-label">背景色</span>
            <span className="skyterm-set-color">
              <input type="color" value={COLOR_RE.test(draft.appearance.background) ? draft.appearance.background : '#000000'} aria-label="背景色取色器"
                onChange={(e: ChangeEvent<HTMLInputElement>) => setAppearance({ background: e.target.value })} />
              <input className="skyterm-input" value={draft.appearance.background} spellCheck={false} maxLength={7}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setAppearance({ background: e.target.value })} />
            </span>
          </label>
        </div>
        <div className="skyterm-set-preview" style={{ background: COLOR_RE.test(draft.appearance.background) ? draft.appearance.background : '#000', color: COLOR_RE.test(draft.appearance.foreground) ? draft.appearance.foreground : '#e2e2e2', fontFamily: FONT_RE.test(draft.appearance.fontFamily) && draft.appearance.fontFamily ? draft.appearance.fontFamily : undefined, fontSize: `${Math.min(32, Math.max(8, Number(draft.appearance.fontSize) || 15))}px` }}>
          ❯ RT:H3K2LM
          <br />　1.WANG/LI 2.ZHANG/SAN · PEKSHA · HK1
        </div>
        <div className="skyterm-set-inline">
          <button type="button" className="skyterm-btn skyterm-btn-sm skyterm-btn-primary" disabled={!activeId} onClick={applyAppearanceNow}>应用到当前会话</button>
          <button type="button" className="skyterm-btn skyterm-btn-sm" disabled={!activeId || !clientState.appearances[activeId]} onClick={followSkin}>跟随皮肤（清除覆盖）</button>
          {activeId ? <span className="skyterm-set-hint skyterm-set-inlinehint">当前会话：{activeSession?.title ?? activeId.slice(0, 8)}</span> : <span className="skyterm-set-hint skyterm-set-inlinehint">先在 SkyTerm 面板建立会话后，才能预览覆盖效果</span>}
          {overrideOn && activeId ? <span className="skyterm-set-hint skyterm-set-inlinehint">保存时一并应用</span> : null}
        </div>
      </Card>
    </>
  )

  const policyPage = (
    <Card title="连接策略" desc="仅作用于「在线」TCP / TLS 会话：心跳保活、静默超时判定、断线重连退避与 TCP keepalive。离线模拟器不经过网络。">
      <div className="skyterm-set-grid">
        <label className="skyterm-set-field">
          <span className="skyterm-field-label">心跳间隔（ms）</span>
          <input className="skyterm-input" type="number" min={0} step={1000} value={cfg.policy.heartbeatIntervalMs}
            onChange={(e: ChangeEvent<HTMLInputElement>) => updateCfg({ policy: { ...cfg.policy, heartbeatIntervalMs: Number(e.target.value) } })} />
        </label>
        <label className="skyterm-set-field">
          <span className="skyterm-field-label">心跳超时（ms）</span>
          <input className="skyterm-input" type="number" min={0} step={1000} value={cfg.policy.heartbeatTimeoutMs}
            onChange={(e: ChangeEvent<HTMLInputElement>) => updateCfg({ policy: { ...cfg.policy, heartbeatTimeoutMs: Number(e.target.value) } })} />
        </label>
        <label className="skyterm-set-field">
          <span className="skyterm-field-label">退避上限（ms）</span>
          <input className="skyterm-input" type="number" min={1000} step={1000} value={cfg.policy.backoffMaxMs}
            onChange={(e: ChangeEvent<HTMLInputElement>) => updateCfg({ policy: { ...cfg.policy, backoffMaxMs: Number(e.target.value) } })} />
        </label>
        <label className="skyterm-set-field">
          <span className="skyterm-field-label">心跳内容（\r 表示回车）</span>
          <input className="skyterm-input" value={cfg.policy.heartbeatString} spellCheck={false}
            onChange={(e: ChangeEvent<HTMLInputElement>) => updateCfg({ policy: { ...cfg.policy, heartbeatString: e.target.value } })} />
        </label>
      </div>
      <div className="skyterm-set-checks">
        <Check checked={cfg.policy.reconnect} onChange={(v) => updateCfg({ policy: { ...cfg.policy, reconnect: v, maxReconnect: v ? 0 : 0 } })} label="断线自动重连" />
        <Check checked={cfg.policy.keepAlive} onChange={(v) => updateCfg({ policy: { ...cfg.policy, keepAlive: v } })} label="TCP keepalive" />
      </div>
      <p className="skyterm-set-hint">当前退避基数 {cfg.policy.backoffBaseMs} ms，最大缓冲 {Math.round(cfg.policy.maxBufferedBytes / 1024)} KB（由宿主配置文件维护）。</p>
    </Card>
  )

  const keysPage = (
    <>
      <Card title="键盘设定" desc="在 SkyTerm 黑屏终端里按对应快捷键立即执行；单字母/数字必须搭配 Ctrl、Alt 或 Shift。修改后点底部「保存并应用」生效。"
        extra={<button type="button" className="skyterm-btn skyterm-btn-sm" onClick={restoreKeys}>恢复默认键位</button>}>
        <div className="skyterm-set-table" role="table" aria-label="键盘设定">
          <div className="skyterm-set-tr skyterm-set-th" role="row">
            <span role="columnheader">动作</span><span role="columnheader">说明</span><span role="columnheader">快捷键</span>
          </div>
          {draft.keys.map((k) => (
            <div key={k.func} className="skyterm-set-tr" role="row" data-invalid={!isValidHotkey(k.key)}>
              <code className="skyterm-set-code" role="cell">{k.func}</code>
              <span role="cell" className="skyterm-set-td-desc">{k.desc}</span>
              <input className="skyterm-input skyterm-set-keyinput" role="cell" aria-label={`${k.desc} 快捷键`} value={k.key} spellCheck={false}
                onChange={(e: ChangeEvent<HTMLInputElement>) => updateKey(k.func, e.target.value)}
                onBlur={(e) => { const next = normalizeHotkey(e.target.value); if (next !== e.target.value) updateKey(k.func, next) }} />
            </div>
          ))}
        </div>
      </Card>

      <Card title="批处理设定" desc="每条批处理是「一条快捷键 → 一条指令」：在终端按快捷键，或点右侧「发送」，立即把指令发到当前会话；不再依赖假的占位文本。"
        extra={<button type="button" className="skyterm-btn skyterm-btn-sm" onClick={addBatch}>＋ 添加一条</button>}>
        {draft.batch.bindings.length === 0 ? <div className="skyterm-empty">尚未配置批处理。点击右上角「添加一条」创建。</div> : null}
        <div className="skyterm-set-batchlist">
          {draft.batch.bindings.map((b, index) => (
            <div key={`${index}-${b.key}`} className="skyterm-set-batchrow" data-invalid={!isValidHotkey(b.key) || !b.name.trim()}>
              <input className="skyterm-input skyterm-set-batchkey" aria-label={`批处理 ${index + 1} 快捷键`} value={b.key} placeholder="Ctrl+F1" spellCheck={false}
                onChange={(e: ChangeEvent<HTMLInputElement>) => updateBatch(index, { key: e.target.value })}
                onBlur={(e) => { const next = normalizeHotkey(e.target.value); if (next !== e.target.value) updateBatch(index, { key: next }) }} />
              <input className="skyterm-input skyterm-set-batchname" aria-label={`批处理 ${index + 1} 名称`} value={b.name} placeholder="名称，如 查询座位" maxLength={40}
                onChange={(e: ChangeEvent<HTMLInputElement>) => updateBatch(index, { name: e.target.value })} />
              <input className="skyterm-input skyterm-set-batchcontent" aria-label={`批处理 ${index + 1} 指令内容`} value={b.content} placeholder="指令内容，如 AV:PEKSHA/27DEC" spellCheck={false}
                onChange={(e: ChangeEvent<HTMLInputElement>) => updateBatch(index, { content: e.target.value })} />
              <span className="skyterm-set-batchactions">
                <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => runBatch(b, index)} disabled={!b.content.trim()}>发送</button>
                <button type="button" className="skyterm-btn skyterm-btn-sm skyterm-btn-danger" aria-label={`删除批处理 ${b.name || index + 1}`} onClick={() => removeBatch(index)}>删除</button>
              </span>
            </div>
          ))}
        </div>
        <p className="skyterm-set-hint">当前会话：{activeSession ? `${activeSession.title} · ${activeSession.status === 'connected' ? '已连接' : activeSession.status === 'offline' ? '离线' : activeSession.status}` : '无'}。快捷键作用域是终端获得焦点时；未配置内容的条目不会触发。</p>
      </Card>
    </>
  )

  const printingPage = (
    <>
      <Card title="通知与回调" desc="控制主面板中真实执行的行为。">
        <div className="skyterm-set-checks">
          <Check checked={draft.general.sealCallback} onChange={(v) => setGeneral({ sealCallback: v })} label="启用封口回调" hint="点击工具栏「封口回调」时向当前会话发送封口指令 @" />
          <Check checked={draft.general.monitorPrinter} onChange={(v) => setGeneral({ monitorPrinter: v })} label="打印机状态自动监控" hint="开启后进入面板时检测一次，并每 60 秒刷新状态栏的本机打印机信息；关闭后只在打开时检测一次" />
        </div>
      </Card>

      <Card title="本机打印机" desc="系统打印机信息来自宿主真实查询（macOS/Linux 使用 lpstat，Windows 使用 Win32_Printer）。SkyTerm 的「打印」通过浏览器/系统的打印对话框输出当前会话文本。"
        extra={<button type="button" className="skyterm-btn skyterm-btn-sm" disabled={printerLoading} onClick={refreshPrinters}>{printerLoading ? '检测中…' : `${ICON_REFRESH} 重新检测`}</button>}>
        {printer ? (
          <div className="skyterm-set-grid">
            <div className="skyterm-set-field"><span className="skyterm-field-label">系统打印机</span><span className="skyterm-set-readonly">{printer.systemPrinter ?? '未检测到'}</span></div>
            <div className="skyterm-set-field"><span className="skyterm-field-label">状态</span><span className="skyterm-set-readonly">{printer.localStatus}</span></div>
            <div className="skyterm-set-field"><span className="skyterm-field-label">端口</span><span className="skyterm-set-readonly">{printer.port}</span></div>
            <div className="skyterm-set-field"><span className="skyterm-field-label">类型</span><span className="skyterm-set-readonly">{printer.type}</span></div>
            {printer.detail ? <p className="skyterm-set-hint skyterm-set-field-full">{printer.detail}</p> : null}
          </div>
        ) : <div className="skyterm-empty">{printerLoading ? '正在查询本机打印机…' : '切换到此页时自动检测本机打印机。'}</div>}
        <p className="skyterm-set-hint">打印输出使用当前会话画面文本（最近 6000 字符随「发送电子邮件」调用本机邮件客户端）。</p>
      </Card>
    </>
  )

  let body: ReactElement
  if (page === 'connection') body = connectionPage
  else if (page === 'appearance') body = appearancePage
  else if (page === 'policy') body = policyPage
  else if (page === 'keys') body = keysPage
  else body = printingPage

  const layout = (
    <div className={embedded ? 'skyterm-set-page' : 'skyterm-set-page skyterm-set-page-dialog'}>
      <header className="skyterm-set-head">
        <div>
          <h2 className="skyterm-page-title">SkyTerm 设置</h2>
          <p className="skyterm-page-desc">连接、外观、策略、键盘与批处理、打印与通知。所有字段均有实际作用；保存前的全量校验不通过不会写入任何配置。</p>
        </div>
      </header>
      <nav className="skyterm-set-tabs" role="tablist" aria-label="SkyTerm 设置分组">
        {PAGE_IDS.map((id) => (
          <button key={id} type="button" role="tab" aria-selected={page === id} data-active={page === id} className="skyterm-set-tab" onClick={() => setPage(id)}>
            {PAGE_LABELS[id]}
            {issuesByPage[id] ? <span className="skyterm-set-badge" aria-label={`${issuesByPage[id]} 项错误`}>{issuesByPage[id]}</span> : null}
          </button>
        ))}
      </nav>

      {issues.length > 0 ? (
        <div className="skyterm-set-errors" role="alert" key={focusIssue}>
          <strong>有 {issues.length} 项设置未通过校验，尚未保存：</strong>
          <ul>
            {issues.map((issue, i) => (
              <li key={`${issue.page}-${i}`}>
                <button type="button" className="skyterm-set-errorlink" onClick={() => setPage(issue.page)}>[{PAGE_LABELS[issue.page]}]</button>
                {' '}{issue.message}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="skyterm-set-body">{body}</div>

      <footer className="skyterm-set-footer">
        <span className="skyterm-set-status" role="status">
          {saved ? '✓ 已保存并生效' : '修改后点击「保存并应用」生效'}
        </span>
        {onClose ? <button type="button" className="skyterm-btn" onClick={onClose}>关闭</button> : null}
        <button type="button" className="skyterm-btn skyterm-btn-primary" disabled={saving} onClick={() => { void save() }}>{saving ? '保存中…' : '保存并应用'}</button>
      </footer>
    </div>
  )

  if (embedded) return layout
  return (
    <Dialog title="SkyTerm 设置" onClose={() => onClose?.()} width={900} className="skyterm-paramsettings">
      {layout}
    </Dialog>
  )
}
