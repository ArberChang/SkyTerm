/**
 * eTerm 3 风格「参数设置」对话框：左侧树形导航 + 右侧各设置页。
 *
 * 页面覆盖截图中的全部节点：全局参数配置、用户设定（含说明页）、代理服务器设定、
 * 邮件设定（含说明页）、数据库设定、本地打印设定、键盘设定（含说明页与键值表）、
 * 批处理设定、工作日志设定、城市代码设定、航空公司代码设定。
 *
 * 参数保存在浏览器 localStorage；密码类字段只保留在本次会话内存，不落盘。
 */

import { useMemo, useRef, useState, type ChangeEvent, type ReactElement } from 'react'
import { Dialog } from './dialogs.tsx'
import { Icon } from './icons.tsx'
import { downloadJson } from './utils.ts'

// ============================================================================
// 数据模型与默认值
// ============================================================================

export interface GeneralSettings {
  sealCallback: boolean
  viewNews: boolean
  ringOnMessage: boolean
  startMinimized: boolean
  showSplash: boolean
  testMode: boolean
  startAi: boolean
  autoUpdate: boolean
  monitorPrinter: boolean
  maxHistoryScreens: number
}
export interface UserSettings {
  username: string
  authMode: string
  secureTransport: boolean
  remember: boolean
  server: string
  port: number
  servers: string[]
}
export interface ProxySettings {
  enabled: boolean
  noAuth: boolean
  username: string
  remember: boolean
  type: string
  host: string
  port: number
}
export interface MailSettings {
  useOutlook: boolean
  noAuth: boolean
  username: string
  remember: boolean
  smtpHost: string
  smtpPort: number
}
export interface DbSettings {
  noAuth: boolean
  username: string
  remember: boolean
  dsn: string
  table: string
  useBackend: boolean
  host: string
  database: string
  user: string
}
export interface PrinterSettings {
  mode: string
  fontSize: number
  port: string
  model: string
  fullScreen: boolean
  toFile: boolean
  filePath: string
  overwrite: boolean
  printServer: boolean
  netHost: string
  netPort: number
}
export interface KeyBinding {
  readonly func: string
  readonly desc: string
  readonly key: string
}
export interface BatchBinding {
  readonly key: string
  readonly name: string
  readonly content?: string
  readonly days?: readonly boolean[]
  readonly time?: string
  readonly session?: string
}
export interface BatchSettings {
  bindings: readonly BatchBinding[]
  draftContent: string
}
export interface WorklogSettings {
  perSession: boolean
  disabled: boolean
  recordTime: boolean
  target: string
  defaultName: boolean
  fileName: string
  defaultPath: boolean
  path: string
  overwrite: boolean
}
export interface CityRow { readonly name: string; readonly pinyin: string; readonly code: string }
export interface AirlineRow { readonly cn: string; readonly en: string; readonly code: string }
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
  mail: MailSettings
  db: DbSettings
  printer: PrinterSettings
  keys: readonly KeyBinding[]
  batch: BatchSettings
  worklog: WorklogSettings
  cities: readonly CityRow[]
  airlines: readonly AirlineRow[]
  appearance: AppearanceSettings
}

const STORAGE_KEY = 'skyterm.params.settings.v1'

const DEFAULT_KEYS: readonly KeyBinding[] = [
  { func: 'DUPLICATE_LINE', desc: '复制当前行', key: 'Ctrl+L' },
  { func: 'ERASE_ALL_EXCEPT_ATTRIBUTES', desc: '清屏（不包括属性）', key: 'Ctrl+PageUp' },
  { func: 'ERASE_ALL_INCLUDE_ATTRIBUTES', desc: '清屏（包括属性）', key: 'Ctrl+A' },
  { func: 'ERASE_TO_LINEEND', desc: '清除到行末', key: 'Ctrl+E' },
  { func: 'ERASE_TO_SCREENEND', desc: '清除到屏幕末', key: 'Ctrl+PageDown' },
  { func: 'ERASE_WHOLELINE', desc: '删除当前行', key: 'Ctrl+D' },
  { func: 'FUNCTION1', desc: 'FUNCTION1', key: 'F1' },
  { func: 'FUNCTION2', desc: 'FUNCTION2', key: 'F2' },
  { func: 'FUNCTION3', desc: 'FUNCTION3', key: 'F3' },
  { func: 'FUNCTION4', desc: 'FUNCTION4', key: 'F4' },
  { func: 'FUNCTION5', desc: 'FUNCTION5', key: 'F5' },
]

const DEFAULT_BATCH: readonly BatchBinding[] = [
  { key: 'Ctrl+F1', name: 'HELP:要查询的指令' },
  { key: 'Ctrl+F2', name: 'SI:工作号/密码（请补充）' },
  { key: 'Ctrl+F3', name: '快速订位（请补充office号）' },
  { key: 'Ctrl+F4', name: '国内证件信息' },
  { key: 'Ctrl+F5', name: '国际证件信息' },
  { key: 'Ctrl+F6', name: 'EI签注1' },
  { key: 'Ctrl+F7', name: 'EI签注2' },
  { key: 'Ctrl+F8', name: '伪出票时限（请补充office号）' },
]

const DEFAULT_CITIES: readonly CityRow[] = [
  { name: '阿勒泰', pinyin: 'ALTAY', code: 'AAT' }, { name: '兴义', pinyin: 'XINGYI', code: 'ACX' },
  { name: '安康', pinyin: 'ANKANG', code: 'AKA' }, { name: '奥克兰', pinyin: 'AUCKLAND', code: 'AKL' },
  { name: '阿克苏', pinyin: 'AKSU', code: 'AKU' }, { name: '阿拉木图', pinyin: 'ALMATY', code: 'ALA' },
  { name: '阿姆斯特丹', pinyin: 'AMSTERDAM', code: 'AMS' }, { name: '安克雷奇', pinyin: 'ANCHORAGE', code: 'ANC' },
  { name: '鞍山', pinyin: 'ANSHAN', code: 'AOG' }, { name: '安庆', pinyin: 'ANQING', code: 'AQG' },
  { name: '安阳', pinyin: 'ANYANG', code: 'AYN' }, { name: '安顺', pinyin: 'ANSHUN', code: 'AVA' },
  { name: '包头', pinyin: 'BAOTOU', code: 'BAV' }, { name: '蚌埠', pinyin: 'BENGBU', code: 'BFU' },
  { name: '北海', pinyin: 'BEIHAI', code: 'BHY' }, { name: '曼谷', pinyin: 'BANGKOK', code: 'BKK' },
  { name: '邦达', pinyin: 'CHANGDU', code: 'BPX' }, { name: '布拉格维申斯克', pinyin: 'BLAGOVESCHENSK', code: 'BQS' },
  { name: '布鲁塞尔', pinyin: 'BRUSSELS', code: 'BRU' },
]

const DEFAULT_AIRLINES: readonly AirlineRow[] = [
  { cn: '阿莱恩斯航空公司', en: 'ALLIANCE', code: '3J' }, { cn: '西奈航空公司', en: 'AIR SINAI', code: '4D' },
  { cn: '北部航空公司', en: 'AIR NORTH', code: '4N' }, { cn: '航夫航空公司', en: 'VOYAGEUR AIRWAYS', code: '4V' },
  { cn: '北极圈航空服务公司', en: 'ARCTIC CIRCLE AIR', code: '5F' }, { cn: '玻利维亚航空公司', en: 'AEROSUR', code: '5L' },
  { cn: '联合包裹公司', en: 'UNITED PARCEL SERVICE', code: '5X' }, { cn: '阿维亚克萨航空公司', en: 'AVIACSA', code: '6A' },
  { cn: '马尔莫航空公司', en: 'MALMO AVIATION', code: '6E' }, { cn: '乌克兰航空公司', en: 'AIR UKRAINE', code: '6U' },
  { cn: '维加斯航空公司', en: 'AIR VEGAS', code: '6V' }, { cn: '尼加拉瓜航空公司', en: 'NICARAGUENSES DE AVIAC', code: '6Y' },
  { cn: '冠军航空公司', en: 'FIRST AIR', code: '7F' }, { cn: '纪元航空公司', en: 'ERA AVIATION', code: '7H' },
  { cn: '万能捷运公司', en: 'GP EXPRESS AIRLINES', code: '8G' }, { cn: '塔尔喷气航空公司', en: 'JET ALL', code: '8J' },
  { cn: '塞尔航空公司', en: 'SAL AIR', code: '8S' }, { cn: '大西洋航空公司', en: 'AIR ATLANTIC', code: '9A' },
  { cn: '吉尔航空公司', en: 'GILL AIRWAYS', code: '9C' },
]

const DEFAULT_SETTINGS: ParamSettings = {
  general: {
    sealCallback: true, viewNews: true, ringOnMessage: true, startMinimized: false, showSplash: true,
    testMode: false, startAi: false, autoUpdate: true, monitorPrinter: true, maxHistoryScreens: 20,
  },
  user: { username: '', authMode: '密码认证', secureTransport: true, remember: true, server: 'pek3.eterm.com.cn', port: 443, servers: ["pek3.eterm.com.cn","pek8.eterm.com.cn","pek1.eterm.com.cn","10.6.168.100","10.6.168.103","10.6.168.104","10.6.168.108","10.6.168.118","10.6.185.118"] },
  proxy: { enabled: false, noAuth: true, username: '', remember: false, type: 'Socks5', host: '', port: 1080 },
  mail: { useOutlook: true, noAuth: true, username: '', remember: false, smtpHost: '', smtpPort: 25 },
  db: { noAuth: true, username: '', remember: false, dsn: '', table: '', useBackend: false, host: '', database: '', user: '' },
  printer: { mode: '本地直接打印', fontSize: 50, port: 'LPT1', model: '类型8(BSP)', fullScreen: false, toFile: false, filePath: '', overwrite: false, printServer: false, netHost: '172.20.2.87', netPort: 50000 },
  keys: DEFAULT_KEYS,
  batch: { bindings: DEFAULT_BATCH, draftContent: '' },
  worklog: { perSession: false, disabled: true, recordTime: true, target: '文件', defaultName: true, fileName: '2026_12_29.log', defaultPath: true, path: 'D:\\Program Files (x86)\\Travelsky\\eTerm3', overwrite: true },
  cities: DEFAULT_CITIES,
  airlines: DEFAULT_AIRLINES,
  appearance: { fontFamily: '', fontSize: 15, foreground: '#33ff33', background: '#000000' },
}

export function loadProxyPassword(): string {
  try { return localStorage.getItem('skyterm.proxyPassword.v1') ?? '' } catch { return '' }
}

export function loadParamSettings(): ParamSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const parsed = JSON.parse(raw) as Partial<ParamSettings>
    return {
      general: { ...DEFAULT_SETTINGS.general, ...(parsed.general ?? {}) },
      user: (() => { const merged = { ...DEFAULT_SETTINGS.user, ...(parsed.user ?? {}) }; if (merged.server === '119.254.234.92' || (Array.isArray(merged.servers) && merged.servers.length === 1 && merged.servers[0] === '119.254.234.92')) return DEFAULT_SETTINGS.user; return merged })(),
      proxy: { ...DEFAULT_SETTINGS.proxy, ...(parsed.proxy ?? {}) },
      mail: { ...DEFAULT_SETTINGS.mail, ...(parsed.mail ?? {}) },
      db: { ...DEFAULT_SETTINGS.db, ...(parsed.db ?? {}) },
      printer: { ...DEFAULT_SETTINGS.printer, ...(parsed.printer ?? {}) },
      keys: Array.isArray(parsed.keys) && parsed.keys.length > 0 ? parsed.keys : DEFAULT_KEYS,
      batch: { ...DEFAULT_SETTINGS.batch, ...(parsed.batch ?? {}) },
      worklog: { ...DEFAULT_SETTINGS.worklog, ...(parsed.worklog ?? {}) },
      cities: Array.isArray(parsed.cities) && parsed.cities.length > 0 ? parsed.cities : DEFAULT_CITIES,
      airlines: Array.isArray(parsed.airlines) && parsed.airlines.length > 0 ? parsed.airlines : DEFAULT_AIRLINES,
      appearance: { ...DEFAULT_SETTINGS.appearance, ...(parsed.appearance ?? {}) },
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

function saveSettings(settings: ParamSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch { /* 存储不可用时忽略 */ }
}

// ============================================================================
// 页面标识与左侧树
// ============================================================================

export type PageId = 'general' | 'users-info' | 'user' | 'proxy' | 'mail-info' | 'mail' | 'db'
  | 'printer' | 'keyboard-info' | 'keyboard' | 'batch' | 'worklog' | 'cities' | 'airlines'
  | 'session-info' | 'session1-info' | 'session-print' | 'session-font'

interface TreeNode {
  readonly id: PageId
  readonly label: string
  readonly depth: number
  readonly hasChildren?: boolean
}

const TREE: readonly TreeNode[] = [
  { id: 'general', label: '全局参数配置', depth: 0, hasChildren: true },
  { id: 'users-info', label: '用户、代理服务器设定', depth: 1, hasChildren: true },
  { id: 'user', label: '用户设定', depth: 2 },
  { id: 'proxy', label: '代理服务器设定', depth: 2 },
  { id: 'mail-info', label: '邮件、数据库设定', depth: 1, hasChildren: true },
  { id: 'mail', label: '邮件设定', depth: 2 },
  { id: 'db', label: '数据库设定', depth: 2 },
  { id: 'printer', label: '本地打印设定', depth: 1 },
  { id: 'keyboard-info', label: '键盘设定', depth: 1, hasChildren: true },
  { id: 'keyboard', label: '键盘设定', depth: 2 },
  { id: 'batch', label: '批处理设定', depth: 2 },
  { id: 'worklog', label: '工作日志设定', depth: 1 },
  { id: 'cities', label: '城市代码设定', depth: 1 },
  { id: 'airlines', label: '航空公司代码设定', depth: 1 },
  { id: 'session-info', label: 'Session参数设定', depth: 1, hasChildren: true },
  { id: 'session1-info', label: 'Session1 参数设定', depth: 2, hasChildren: true },
  { id: 'session-print', label: '打印设定', depth: 3 },
  { id: 'session-font', label: '字体/颜色设定', depth: 3 },
]

// ============================================================================
// 通用小控件
// ============================================================================

function Check({ label, checked, onChange, disabled = false }: {
  readonly label: string; readonly checked: boolean; readonly onChange: (v: boolean) => void; readonly disabled?: boolean
}): ReactElement {
  return (
    <label className="skyterm-check">
      <input type="checkbox" checked={checked} disabled={disabled} onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  )
}

function Field({ label, children, wide = false }: { readonly label: string; readonly children: ReactElement | ReactElement[]; readonly wide?: boolean }): ReactElement {
  return (
    <label className={`skyterm-ps-field${wide ? ' skyterm-ps-field-wide' : ''}`}>
      <span className="skyterm-field-label">{label}</span>
      {children}
    </label>
  )
}

function NumInput({ value, onChange, min = 0, max = 999999, width }: {
  readonly value: number; readonly onChange: (n: number) => void; readonly min?: number; readonly max?: number; readonly width?: number
}): ReactElement {
  return (
    <input
      className="skyterm-input"
      style={width ? { maxWidth: width } : undefined}
      type="number" min={min} max={max} value={value}
      onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(Number(e.target.value) || 0)}
    />
  )
}

// ============================================================================
// 主对话框
// ============================================================================

export interface ParamSettingsDialogProps {
  readonly onClose: () => void
  readonly onLog?: (text: string) => void
  readonly initialPage?: PageId
  /** 字体/颜色设定页点击应用时回调，用于把外观联动到当前终端会话。 */
  readonly onAppearance?: (appearance: AppearanceSettings) => void
  /** 嵌入 DSH 设置页显示（不使用弹窗容器）。 */
  readonly embedded?: boolean
}

function validateParamSettings(s: ParamSettings): string[] {
  const errors: string[] = []
  const portOk = (p: number): boolean => Number.isInteger(p) && p >= 1 && p <= 65535
  if (!Number.isInteger(s.general.maxHistoryScreens) || s.general.maxHistoryScreens < 1 || s.general.maxHistoryScreens > 999) errors.push('保留历史记录的最大屏幕数需为 1–999 的整数')
  if (!portOk(s.user.port)) errors.push('用户设定的端口需为 1–65535 的整数')
  if (s.user.servers.length === 0 || !s.user.server.trim()) errors.push('用户设定至少保留一个服务器地址并设置默认服务器')
  if (!s.user.servers.includes(s.user.server.trim())) errors.push('当前服务器地址不在已保存列表中，请先加入列表')
  if (s.proxy.enabled) {
    if (!s.proxy.host.trim()) errors.push('已启用代理服务器：请填写代理服务器地址')
    if (!portOk(s.proxy.port)) errors.push('代理服务器端口需为 1–65535 的整数')
  }
  if (!s.mail.useOutlook) {
    if (!s.mail.noAuth && !s.mail.username.trim()) errors.push('邮件设定：请填写用户名或勾选「不需要认证」')
    if (!s.mail.smtpHost.trim()) errors.push('邮件设定：请填写 SMTP 服务器地址')
    if (!portOk(s.mail.smtpPort)) errors.push('邮件设定：SMTP 端口需为 1–65535 的整数')
  }
  if (!s.printer.fontSize || s.printer.fontSize < 6 || s.printer.fontSize > 200) errors.push('打印机字体大小需在 6–200 之间')
  if (!portOk(s.printer.netPort)) errors.push('网络打印端口需为 1–65535 的整数')
  if (s.keys.some((k) => !k.func.trim() || !k.key.trim())) errors.push('键盘设定存在空的功能或键值')
  if (s.batch.bindings.some((b) => !b.key.trim() || !b.name.trim())) errors.push('批处理设定存在空的快捷键或批处理名称')
  if (s.cities.some((c) => !c.name.trim() || !c.code.trim())) errors.push('城市代码设定存在空的城市名称或三字码')
  if (s.airlines.some((a) => !a.cn.trim() || !a.code.trim())) errors.push('航空公司代码设定存在空的名称或二字码')
  if (!/^#[0-9a-fA-F]{6}$/.test(s.appearance.foreground) || !/^#[0-9a-fA-F]{6}$/.test(s.appearance.background)) errors.push('字体/颜色设定的颜色值必须为 6 位十六进制颜色')
  if (s.appearance.fontSize < 8 || s.appearance.fontSize > 40) errors.push('字体/颜色设定的字号需在 8–40 之间')
  return errors
}

export function ParamSettingsDialog({ onClose, onLog, initialPage, onAppearance, embedded = false }: ParamSettingsDialogProps): ReactElement {
  const [settings, setSettings] = useState<ParamSettings>(loadParamSettings)
  const [page, setPage] = useState<PageId>(initialPage ?? 'general')
  const [dirty, setDirty] = useState(false)
  const [passwords, setPasswords] = useState<Record<string, string>>({ proxy: loadProxyPassword() })

  const setSlice = <K extends keyof ParamSettings>(key: K, value: ParamSettings[K]): void => {
    setSettings((prev) => ({ ...prev, [key]: value }))
    setDirty(true)
  }

  const password = (name: string): string => passwords[name] ?? ''
  const setPassword = (name: string, value: string): void => {
    setPasswords((prev) => ({ ...prev, [name]: value }))
    setDirty(true)
  }

  const persistCredentials = (): void => {
    try { localStorage.setItem('skyterm.proxyPassword.v1', passwords.proxy ?? '') } catch { /* ignore */ }
  }

  const errors = useMemo(() => validateParamSettings(settings), [settings])

  const apply = (): void => {
    if (errors.length > 0) { onLog?.(`参数校验未通过：${errors[0]}`); return }
    persistCredentials()
    saveSettings(settings)
    setDirty(false)
    onLog?.('参数设置已应用到本机')
  }

  const confirm = (): void => {
    if (errors.length > 0) { onLog?.(`参数校验未通过：${errors[0]}`); return }
    persistCredentials()
    saveSettings(settings)
    setDirty(false)
    onClose()
  }

  const content = ((): ReactElement => {
    switch (page) {
      case 'general': return <GeneralPage value={settings.general} onChange={(v) => setSlice('general', v)} />
      case 'users-info': return <UsersInfoPage />
      case 'user': return <UserPage value={settings.user} onChange={(v) => setSlice('user', v)} password={password('user')} onPassword={(v) => setPassword('user', v)} />
      case 'proxy': return <ProxyPage value={settings.proxy} onChange={(v) => setSlice('proxy', v)} password={password('proxy')} onPassword={(v) => setPassword('proxy', v)} />
      case 'mail-info': return <MailInfoPage />
      case 'mail': return <MailPage value={settings.mail} onChange={(v) => setSlice('mail', v)} password={password('mail')} onPassword={(v) => setPassword('mail', v)} />
      case 'db': return <DbPage value={settings.db} onChange={(v) => setSlice('db', v)} password={password('db')} onPassword={(v) => setPassword('db', v)} />
      case 'printer': return <PrinterPage value={settings.printer} onChange={(v) => setSlice('printer', v)} />
      case 'keyboard-info': return <KeyboardInfoPage />
      case 'keyboard': return <KeyboardPage value={settings.keys} onChange={(v) => setSlice('keys', v)} />
      case 'batch': return <BatchPage value={settings.batch} onChange={(v) => setSlice('batch', v)} />
      case 'worklog': return <WorklogPage value={settings.worklog} onChange={(v) => setSlice('worklog', v)} />
      case 'cities': return <ColumnListPage
        title="城市代码"
        columns={['城市名字', '城市拼音', '三字码']}
        rows={settings.cities.map((c) => [c.name, c.pinyin, c.code])}
        onChange={(rows) => setSlice('cities', rows.map((r) => ({ name: r[0] ?? '', pinyin: r[1] ?? '', code: r[2] ?? '' })))}
        onSave={apply}
      />
      case 'airlines': return <ColumnListPage
        title="航空公司代码"
        columns={['航空公司中文名称', '航空公司英文名称', '二字代码']}
        rows={settings.airlines.map((a) => [a.cn, a.en, a.code])}
        onChange={(rows) => setSlice('airlines', rows.map((r) => ({ cn: r[0] ?? '', en: r[1] ?? '', code: r[2] ?? '' })))}
        onSave={apply}
      />
      case 'session-info': return (
        <DescCard>
          <div className="skyterm-ps-desc-title">Session 参数设定</div>
          <div className="skyterm-ps-desc-item">
            <span className="skyterm-ps-desc-icon"><Icon name="notepad" size={30} /></span>
            <div>
              <strong>Session 参数设定</strong>
              <p>可对不同 Session 分别设置打印与字体颜色。当前版本提供 Session1 的「打印设定」与「字体/颜色设定」。</p>
              <p>请在左侧展开 Session1 参数设定后选择对应项目。</p>
            </div>
          </div>
        </DescCard>
      )
      case 'session1-info': return (
        <DescCard>
          <div className="skyterm-ps-desc-title">Session1 参数设定</div>
          <div className="skyterm-ps-desc-item">
            <span className="skyterm-ps-desc-icon"><Icon name="settings" size={30} /></span>
            <div>
              <strong>Session1 参数设定</strong>
              <p>请选择左侧的「打印设定」或「字体/颜色设定」。</p>
            </div>
          </div>
        </DescCard>
      )
      case 'session-print': return (
        <DescCard>
          <div className="skyterm-ps-desc-title">Session1 打印设定</div>
          <div className="skyterm-ps-desc-item">
            <span className="skyterm-ps-desc-icon"><Icon name="print" size={30} /></span>
            <div>
              <strong>Session1 打印设定</strong>
              <p>当前 Session1 的打印输出沿用「本地打印设定」：{settings.printer.mode} · {settings.printer.port} · {settings.printer.model}。</p>
              <p>如需更改，请到左侧「本地打印设定」。</p>
            </div>
          </div>
        </DescCard>
      )
      case 'session-font': return (
        <FontColorPage
          worklog={settings.worklog}
          onWorklogChange={(v) => setSlice('worklog', v)}
          appearance={settings.appearance}
          onAppearanceChange={(next, applied) => {
            setSlice('appearance', next)
            if (applied) onAppearance?.(next)
          }}
        />
      )
    }
  })()

  const layout = (
    <div className="skyterm-ps-layout">
        <nav className="skyterm-ps-tree" aria-label="参数设置导航">
          {TREE.map((node) => (
            <button
              key={node.id}
              type="button"
              className="skyterm-ps-treeitem"
              data-depth={node.depth}
              data-active={page === node.id}
              data-group={node.hasChildren === true}
              onClick={() => setPage(node.id)}
            >
              {node.hasChildren === true ? '▾ ' : node.depth > 0 ? '· ' : ''}{node.label}
            </button>
          ))}
        </nav>
        <div className="skyterm-ps-content">{content}</div>
    </div>
  )
  const errorBox = errors.length > 0 ? (
    <div className="skyterm-ps-errors" role="alert">
      <strong>参数校验未通过（{errors.length} 项）：</strong>
      <ul>{errors.map((message) => <li key={message}>{message}</li>)}</ul>
    </div>
  ) : null
  const footer = (
    <>
      <span className="skyterm-dialog-meta">{errors.length > 0 ? '请先修正校验错误后再保存' : '已校验全部设置 · 保存在本机浏览器 · 代理/登录凭据仅本机使用'}</span>
      {!embedded ? <button type="button" className="skyterm-btn" onClick={onClose}>取消</button> : null}
      <button type="button" className="skyterm-btn" disabled={!dirty || errors.length > 0} onClick={apply}>应用</button>
      {!embedded ? <button type="button" className="skyterm-btn skyterm-btn-primary" disabled={errors.length > 0} onClick={confirm}>确定</button> : null}
    </>
  )
  if (embedded) {
    return (
      <div className="skyterm-ps-embedded">
        {errorBox}
        {layout}
        <div className="skyterm-ps-embedded-foot">{footer}</div>
      </div>
    )
  }
  return (
    <Dialog
      title="参数设置"
      onClose={onClose}
      width={900}
      className="skyterm-paramsettings"
      footer={<>{errorBox}{footer}</>}
    >
      {layout}
    </Dialog>
  )
}

// ============================================================================
// 全局参数配置
// ============================================================================

function GeneralPage({ value, onChange }: { readonly value: GeneralSettings; readonly onChange: (v: GeneralSettings) => void }): ReactElement {
  const set = (patch: Partial<GeneralSettings>): void => onChange({ ...value, ...patch })
  return (
    <div className="skyterm-ps-page skyterm-ps-general">
      <div className="skyterm-ps-checks">
        <Check label="封口回调" checked={value.sealCallback} onChange={(v) => set({ sealCallback: v })} />
        <Check label="查看新闻" checked={value.viewNews} onChange={(v) => set({ viewNews: v })} />
        <Check label="讯息到达时响铃提示" checked={value.ringOnMessage} onChange={(v) => set({ ringOnMessage: v })} />
        <Check label="系统启动后窗体最小化" checked={value.startMinimized} disabled onChange={(v) => set({ startMinimized: v })} />
        <Check label="显示启动画面" checked={value.showSplash} onChange={(v) => set({ showSplash: v })} />
        <Check label="测试模式" checked={value.testMode} disabled onChange={(v) => set({ testMode: v })} />
        <Check label="启动AI功能" checked={value.startAi} onChange={(v) => set({ startAi: v })} />
        <Check label="启动自动更新" checked={value.autoUpdate} onChange={(v) => set({ autoUpdate: v })} />
        <Check label="不监控打印机状态" checked={value.monitorPrinter} onChange={(v) => set({ monitorPrinter: v })} />
        <div className="skyterm-ps-numrow">
          <NumInput value={value.maxHistoryScreens} min={1} max={999} onChange={(n) => set({ maxHistoryScreens: n })} width={72} />
          <span>保留历史记录的最大屏幕数</span>
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// 用户设定 / 代理服务器
// ============================================================================

function DescCard({ children }: { readonly children: ReactElement | ReactElement[] }): ReactElement {
  return <div className="skyterm-ps-descpage"><div className="skyterm-ps-desc-card">{children}</div></div>
}

function UsersInfoPage(): ReactElement {
  return (
    <DescCard>
      <div className="skyterm-ps-desc-title">在该处您可以进行如下设置：</div>
      <div className="skyterm-ps-desc-item">
        <span className="skyterm-ps-desc-icon"><Icon name="sysparams" size={30} /></span>
        <div>
          <strong>1、用户设定</strong>
          <p>eTerm 软件的认证方式有口令方式和地址方式两种：</p>
          <p>口令认证方式：eTerm 启动后则会弹出“输入用户名和密码”对话框询问用户的用户名和密码，输入正确的用户名和密码后，eTerm 将与认证服务器进行连接。</p>
          <p>地址认证方式：eTerm 在启动后自动与通信服务器进行连接。</p>
        </div>
      </div>
      <div className="skyterm-ps-desc-item">
        <span className="skyterm-ps-desc-icon"><Icon name="connect" size={30} /></span>
        <div>
          <strong>2、代理服务器设定</strong>
          <p>用户可以选择是否使用代理服务器进行连接，并对代理服务器进行相应设置。</p>
        </div>
      </div>
    </DescCard>
  )
}

function MailInfoPage(): ReactElement {
  return (
    <DescCard>
      <div className="skyterm-ps-desc-title">在该处您可以进行如下设置：</div>
      <div className="skyterm-ps-desc-item">
        <span className="skyterm-ps-desc-icon"><Icon name="mail" size={30} /></span>
        <div>
          <strong>1、电子邮件设置</strong>
          <p>您可以选择使用 Outlook 作为默认邮件系统，其他邮件系统暂不支持。</p>
          <p>如果您需要使用 eTerm 客户端发送邮件，请您在 eTerm 的邮件客户端中进行设置。</p>
        </div>
      </div>
      <div className="skyterm-ps-desc-item">
        <span className="skyterm-ps-desc-icon"><Icon name="sysparams" size={30} /></span>
        <div>
          <strong>2、数据库设置</strong>
          <p>如果您在工作日志中选择了记录到数据库，请您在该处设置数据库的相关信息。</p>
        </div>
      </div>
    </DescCard>
  )
}

function KeyboardInfoPage(): ReactElement {
  return (
    <DescCard>
      <div className="skyterm-ps-desc-title">在该处您可以进行如下设置：</div>
      <div className="skyterm-ps-desc-item">
        <span className="skyterm-ps-desc-icon"><Icon name="notepad" size={30} /></span>
        <div>
          <strong>1、功能 - 键值设置</strong>
          <p>用户可以对已有功能定义新的键值或对已有功能的键值进行修改或删除。</p>
        </div>
      </div>
      <div className="skyterm-ps-desc-item">
        <span className="skyterm-ps-desc-icon"><Icon name="notepad" size={30} /></span>
        <div>
          <strong>2、命令组 - 键值设置</strong>
          <p>用户可以设置长度小于 1920（每个汉字的长度为 2）的字符串作为一个自定义键，也可以定义特殊功能键。</p>
          <p>例如，即可以定义一些如 DA、SI、SO 等常用的命令，也可以定义 XMIT 键。</p>
        </div>
      </div>
    </DescCard>
  )
}

function UserPage({ value, onChange, password, onPassword }: {
  readonly value: UserSettings; readonly onChange: (v: UserSettings) => void; readonly password: string; readonly onPassword: (v: string) => void
}): ReactElement {
  const [message, setMessage] = useState('')
  const set = (patch: Partial<UserSettings>): void => onChange({ ...value, ...patch })
  const servers = value.servers.length > 0 ? value.servers : [value.server]
  return (
    <div className="skyterm-ps-page">
      <p className="skyterm-ps-note">eTerm 兼容的登录参数（仅保存在本机浏览器；密码只在本次会话内存中，不落盘）。SkyTerm 实际连接主机请在「设置 → SkyTerm → 远程服务器」中登记。</p>
      <fieldset className="skyterm-ps-fieldset">
        <legend>认证</legend>
        <div className="skyterm-ps-form">
          <Field label="用户名"><input className="skyterm-input" value={value.username} onChange={(e) => set({ username: e.target.value })} /></Field>
          <Field label="密码"><input className="skyterm-input" type="password" value={password} autoComplete="off" onChange={(e) => onPassword(e.target.value)} /></Field>
          <Check label="记住密码，下次登陆不再输入" checked={value.remember} onChange={(v) => set({ remember: v })} />
        </div>
      </fieldset>
      <div className="skyterm-ps-row2">
        <Field label="认证模式">
          <select className="skyterm-select" value={value.authMode} onChange={(e) => set({ authMode: e.target.value })}>
            <option value="密码认证">密码认证</option>
            <option value="地址认证">地址认证</option>
          </select>
        </Field>
        <label className="skyterm-ps-inlinecheck"><Check label="安全传输" checked={value.secureTransport} onChange={(v) => set({ secureTransport: v })} /></label>
        <Field label="服务器地址">
          <input className="skyterm-input" list="skyterm-ps-servers" value={value.server} onChange={(e) => set({ server: e.target.value })} />
          <datalist id="skyterm-ps-servers">{servers.map((s) => <option key={s} value={s} />)}</datalist>
        </Field>
        <Field label="端口"><NumInput value={value.port} min={1} max={65535} onChange={(n) => set({ port: n })} width={96} /></Field>
      </div>
      <div className="skyterm-ps-actions">
        <button type="button" className="skyterm-btn" onClick={() => {
          const server = value.server.trim()
          if (!server) return
          const next = [...new Set([server, ...servers])]
          set({ servers: next })
          setMessage(`已添加服务器 ${server}`)
        }}>添加服务器(A)</button>
        <button type="button" className="skyterm-btn" onClick={() => {
          const server = value.server.trim()
          if (!servers.includes(server)) { setMessage('当前服务器地址不在列表中，无法设为默认值'); return }
          set({ servers: [server, ...servers.filter((s) => s !== server)] })
          setMessage(`已将 ${server} 设为默认值`)
        }}>设为默认值(P)</button>
        <button type="button" className="skyterm-btn" onClick={() => {
          const server = value.server.trim()
          const next = servers.filter((s) => s !== server)
          set({ servers: next, server: next[0] ?? '' })
          setMessage(`已删除服务器 ${server}`)
        }}>删除当前服务器(D)</button>
      </div>
      {message ? <div className="skyterm-ps-hint">{message}</div> : null}
    </div>
  )
}

function ProxyPage({ value, onChange, password, onPassword }: {
  readonly value: ProxySettings; readonly onChange: (v: ProxySettings) => void; readonly password: string; readonly onPassword: (v: string) => void
}): ReactElement {
  const set = (patch: Partial<ProxySettings>): void => onChange({ ...value, ...patch })
  return (
    <div className="skyterm-ps-page">
      <h4 className="skyterm-ps-heading">代理服务器设定：</h4>
      <div className="skyterm-ps-form">
        <Check label="使用代理服务器" checked={value.enabled} onChange={(v) => set({ enabled: v })} />
        <fieldset className="skyterm-ps-fieldset" disabled={!value.enabled}>
          <legend>认证</legend>
          <div className="skyterm-ps-form">
            <Check label="不需要认证" checked={value.noAuth} onChange={(v) => set({ noAuth: v })} />
            <Field label="用户名"><input className="skyterm-input" disabled={!value.enabled || value.noAuth} value={value.username} onChange={(e) => set({ username: e.target.value })} /></Field>
            <Field label="密码"><input className="skyterm-input" type="password" disabled={!value.enabled || value.noAuth} value={password} onChange={(e) => onPassword(e.target.value)} /></Field>
            <Check label="记住密码，下次登陆不再输入" checked={value.remember} disabled={!value.enabled || value.noAuth} onChange={(v) => set({ remember: v })} />
          </div>
        </fieldset>
        <div className="skyterm-ps-row2">
          <Field label="代理类型">
            <select className="skyterm-select" disabled={!value.enabled} value={value.type} onChange={(e) => set({ type: e.target.value })}>
              <option>Socks5</option><option>HTTP</option>
            </select>
          </Field>
          <Field label="服务器地址"><input className="skyterm-input" disabled={!value.enabled} value={value.host} onChange={(e) => set({ host: e.target.value })} /></Field>
          <Field label="端口"><NumInput value={value.port} min={1} max={65535} onChange={(n) => set({ port: n })} width={96} /></Field>
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// 邮件 / 数据库设定
// ============================================================================

function MailPage({ value, onChange, password, onPassword }: {
  readonly value: MailSettings; readonly onChange: (v: MailSettings) => void; readonly password: string; readonly onPassword: (v: string) => void
}): ReactElement {
  const set = (patch: Partial<MailSettings>): void => onChange({ ...value, ...patch })
  return (
    <div className="skyterm-ps-page">
      <h4 className="skyterm-ps-heading">电子邮件设定：</h4>
      <div className="skyterm-ps-form">
        <Check label="使用 Outlook" checked={value.useOutlook} onChange={(v) => set({ useOutlook: v })} />
        <fieldset className="skyterm-ps-fieldset" disabled={value.useOutlook}>
          <legend>认证</legend>
          <div className="skyterm-ps-form">
            <Check label="不需要认证" checked={value.noAuth} onChange={(v) => set({ noAuth: v })} />
            <Field label="用户名"><input className="skyterm-input" disabled={value.useOutlook || value.noAuth} value={value.username} onChange={(e) => set({ username: e.target.value })} /></Field>
            <Field label="密码"><input className="skyterm-input" type="password" disabled={value.useOutlook || value.noAuth} value={password} onChange={(e) => onPassword(e.target.value)} /></Field>
            <Check label="记住密码，下次登陆不再输入" checked={value.remember} disabled={value.useOutlook || value.noAuth} onChange={(v) => set({ remember: v })} />
          </div>
        </fieldset>
        <div className="skyterm-ps-row2">
          <Field label="SMTP服务器地址"><input className="skyterm-input" disabled={value.useOutlook} value={value.smtpHost} onChange={(e) => set({ smtpHost: e.target.value })} /></Field>
          <Field label="端口"><NumInput value={value.smtpPort} min={1} max={65535} onChange={(n) => set({ smtpPort: n })} width={96} /></Field>
        </div>
      </div>
    </div>
  )
}

function DbPage({ value, onChange, password, onPassword }: {
  readonly value: DbSettings; readonly onChange: (v: DbSettings) => void; readonly password: string; readonly onPassword: (v: string) => void
}): ReactElement {
  const set = (patch: Partial<DbSettings>): void => onChange({ ...value, ...patch })
  return (
    <div className="skyterm-ps-page">
      <h4 className="skyterm-ps-heading">数据库设定：</h4>
      <div className="skyterm-ps-form">
        <fieldset className="skyterm-ps-fieldset">
          <legend>认证</legend>
          <div className="skyterm-ps-form">
            <Check label="不需要认证" checked={value.noAuth} onChange={(v) => set({ noAuth: v })} />
            <Field label="用户名"><input className="skyterm-input" disabled={value.noAuth} value={value.username} onChange={(e) => set({ username: e.target.value })} /></Field>
            <Field label="密码"><input className="skyterm-input" type="password" disabled={value.noAuth} value={password} onChange={(e) => onPassword(e.target.value)} /></Field>
            <Check label="记住密码，下次登陆不再输入" checked={value.remember} disabled={value.noAuth} onChange={(v) => set({ remember: v })} />
          </div>
        </fieldset>
        <div className="skyterm-ps-row2">
          <Field label="数据源(DSN)"><input className="skyterm-input" value={value.dsn} onChange={(e) => set({ dsn: e.target.value })} /></Field>
          <Field label="表名"><input className="skyterm-input" value={value.table} onChange={(e) => set({ table: e.target.value })} /></Field>
        </div>
        <fieldset className="skyterm-ps-fieldset">
          <legend>后台数据库设定</legend>
          <div className="skyterm-ps-form">
            <Check label="使用后台数据库" checked={value.useBackend} onChange={(v) => set({ useBackend: v })} />
            <div className="skyterm-ps-row2">
              <Field label="服务器"><input className="skyterm-input" disabled={!value.useBackend} value={value.host} onChange={(e) => set({ host: e.target.value })} /></Field>
              <Field label="数据库"><input className="skyterm-input" disabled={!value.useBackend} value={value.database} onChange={(e) => set({ database: e.target.value })} /></Field>
              <Field label="用户名"><input className="skyterm-input" disabled={!value.useBackend} value={value.user} onChange={(e) => set({ user: e.target.value })} /></Field>
              <Field label="密码"><input className="skyterm-input" type="password" disabled={!value.useBackend} value={password} onChange={(e) => onPassword(e.target.value)} /></Field>
            </div>
          </div>
        </fieldset>
      </div>
    </div>
  )
}

// ============================================================================
// 本地打印设定
// ============================================================================

function PrinterPage({ value, onChange }: { readonly value: PrinterSettings; readonly onChange: (v: PrinterSettings) => void }): ReactElement {
  const set = (patch: Partial<PrinterSettings>): void => onChange({ ...value, ...patch })
  const fileRef = useRef<HTMLInputElement>(null)
  return (
    <div className="skyterm-ps-page">
      <h4 className="skyterm-ps-heading">打印机及相关设定：</h4>
      <div className="skyterm-ps-form">
        <div className="skyterm-ps-row2">
          <Field label="打印模式">
            <select className="skyterm-select" value={value.mode} onChange={(e) => set({ mode: e.target.value })}>
              <option>本地直接打印</option><option>网络打印</option><option>打印到文件</option>
            </select>
          </Field>
          <span className="skyterm-field-label" style={{ alignSelf: 'center' }}>字体大小：</span>
          <NumInput value={value.fontSize} min={6} max={200} onChange={(n) => set({ fontSize: n })} width={96} />
        </div>
        <div className="skyterm-ps-row2">
          <Field label="打印端口">
            <select className="skyterm-select" value={value.port} onChange={(e) => set({ port: e.target.value })}>
              <option>LPT1</option><option>LPT2</option><option>COM1</option><option>USB001</option>
            </select>
          </Field>
          <button type="button" className="skyterm-btn" onClick={() => set({ port: value.port === 'LPT1' ? 'USB001' : 'LPT1' })}>Com 端口设定</button>
        </div>
        <div className="skyterm-ps-row2">
          <Field label="打印机型号">
            <select className="skyterm-select" value={value.model} onChange={(e) => set({ model: e.target.value })}>
              <option>类型8(BSP)</option><option>类型4(BSP)</option><option>通用打印机</option>
            </select>
          </Field>
          <button type="button" className="skyterm-btn" onClick={() => set({ mode: '本地直接打印' })}>IER 设定</button>
        </div>
        <div className="skyterm-ps-inlinechecks">
          <Check label="全屏幕" checked={value.fullScreen} onChange={(v) => set({ fullScreen: v })} />
          <Check label="输出到文件" checked={value.toFile} onChange={(v) => set({ toFile: v })} />
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => fileRef.current?.click()}>浏览…</button>
          <input ref={fileRef} type="file" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) set({ filePath: f.name, toFile: true }); e.target.value = '' }} />
        </div>
        <input className="skyterm-input" value={value.filePath} placeholder="输出文件路径（浏览选择后显示文件名）" onChange={(e) => set({ filePath: e.target.value })} />
        <div className="skyterm-ps-inlinechecks">
          <Check label="覆盖已存在的文件" checked={value.overwrite} onChange={(v) => set({ overwrite: v })} />
          <Check label="打印机服务器" checked={value.printServer} onChange={(v) => set({ printServer: v })} />
        </div>
        <fieldset className="skyterm-ps-fieldset">
          <legend>本地网络打印设定</legend>
          <div className="skyterm-ps-row2">
            <Field label="服务器地址"><input className="skyterm-input" value={value.netHost} onChange={(e) => set({ netHost: e.target.value })} /></Field>
            <Field label="端口"><NumInput value={value.netPort} min={1} max={65535} onChange={(n) => set({ netPort: n })} width={110} /></Field>
          </div>
        </fieldset>
      </div>
    </div>
  )
}

// ============================================================================
// 键盘设定（键值表）
// ============================================================================

function KeyboardPage({ value, onChange }: { readonly value: readonly KeyBinding[]; readonly onChange: (v: readonly KeyBinding[]) => void }): ReactElement {
  const [selected, setSelected] = useState<number>(-1)
  const [func, setFunc] = useState('')
  const [desc, setDesc] = useState('')
  const [key, setKey] = useState('')
  const [message, setMessage] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const selectRow = (idx: number): void => {
    setSelected(idx)
    const row = value[idx]
    if (row) { setFunc(row.func); setDesc(row.desc); setKey(row.key) }
  }
  const add = (): void => {
    if (!func.trim() || !key.trim()) { setMessage('请填写功能与键值'); return }
    onChange([...value, { func: func.trim(), desc: desc.trim() || func.trim(), key: key.trim() }])
    setMessage('已增加定义')
  }
  const modify = (): void => {
    if (selected < 0 || selected >= value.length) { setMessage('请先在表格中选择要修改的行'); return }
    if (!func.trim() || !key.trim()) { setMessage('请填写功能与键值'); return }
    onChange(value.map((row, idx) => (idx === selected ? { func: func.trim(), desc: desc.trim() || func.trim(), key: key.trim() } : row)))
    setMessage('已修改定义')
  }
  const remove = (): void => {
    if (selected < 0 || selected >= value.length) { setMessage('请先在表格中选择要取消的行'); return }
    onChange(value.filter((_, idx) => idx !== selected))
    setSelected(-1); setMessage('已取消定义')
  }
  return (
    <div className="skyterm-ps-page">
      <h4 className="skyterm-ps-heading">定义：功能---键</h4>
      <div className="skyterm-ps-tablewrap">
        <table className="skyterm-ps-table">
          <thead><tr><th>功能</th><th>功能描述</th><th>键值</th></tr></thead>
          <tbody>
            {value.map((row, idx) => (
              <tr key={`${row.func}-${idx}`} data-selected={selected === idx} onClick={() => selectRow(idx)}>
                <td>{row.func}</td><td>{row.desc}</td><td>{row.key}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="skyterm-ps-keyform">
        <div className="skyterm-ps-keyinputs">
          <Field label="功能"><input className="skyterm-input" value={func} onChange={(e) => setFunc(e.target.value)} /></Field>
          <Field label="功能描述"><input className="skyterm-input" value={desc} onChange={(e) => setDesc(e.target.value)} /></Field>
          <Field label="键值"><input className="skyterm-input" value={key} onChange={(e) => setKey(e.target.value)} placeholder="如 Ctrl+L / F6" /></Field>
        </div>
        <div className="skyterm-ps-btncol">
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={add}>增加定义</button>
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={modify}>修改定义</button>
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={remove}>取消定义</button>
        </div>
      </div>
      <div className="skyterm-ps-actions">
        <button type="button" className="skyterm-btn" onClick={() => downloadJson('skyterm-keybindings.json', value)}>另存为</button>
        <button type="button" className="skyterm-btn" onClick={() => fileRef.current?.click()}>导入</button>
        <button type="button" className="skyterm-btn" onClick={() => { onChange(DEFAULT_KEYS); setSelected(-1); setMessage('已恢复默认键值') }}>默认值</button>
        <input ref={fileRef} type="file" accept="application/json,.json" style={{ display: 'none' }} onChange={(e) => {
          const f = e.target.files?.[0]; if (!f) return
          void f.text().then((text) => { const parsed: unknown = JSON.parse(text); if (Array.isArray(parsed)) { onChange(parsed as KeyBinding[]); setMessage('已导入键值') } else setMessage('导入失败：不是有效的键值数组') }).catch(() => setMessage('导入失败：JSON 解析错误'))
          e.target.value = ''
        }} />
      </div>
      {message ? <div className="skyterm-ps-hint">{message}</div> : null}
      <p className="skyterm-ps-note">说明：本表为 eTerm 兼容的键值配置（随参数保存/导出）；终端内联编辑原生支持 Ctrl+C / Ctrl+L / Ctrl+U / ↑↓ / Tab。</p>
    </div>
  )
}

// ============================================================================
// 批处理设定
// ============================================================================

const WEEKDAYS_CN = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

function BatchPage({ value, onChange }: { readonly value: BatchSettings; readonly onChange: (v: BatchSettings) => void }): ReactElement {
  const [selected, setSelected] = useState(0)
  const first = value.bindings[0]
  const [name, setName] = useState(first?.name ?? '')
  const [hotkey, setHotkey] = useState(first?.key ?? '')
  const [content, setContent] = useState(first?.content ?? '')
  const [days, setDays] = useState<boolean[]>(() => Array.from({ length: 7 }, (_, i) => first?.days?.[i] ?? false))
  const [time, setTime] = useState(first?.time ?? '')
  const [session, setSession] = useState(first?.session ?? '1')
  const [message, setMessage] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const loadRow = (idx: number): void => {
    setSelected(idx)
    const row = value.bindings[idx]
    if (!row) return
    setName(row.name); setHotkey(row.key); setContent(row.content ?? '')
    setDays(Array.from({ length: 7 }, (_, i) => row.days?.[i] ?? false)); setTime(row.time ?? ''); setSession(row.session ?? '1')
  }
  const applyForm = (): void => {
    if (!name.trim() && !hotkey.trim()) { setMessage('请填写批处理名称与快捷键'); return }
    const updated: BatchBinding = { key: hotkey.trim() || 'Ctrl+F9', name: name.trim(), content, days, time, session }
    const next = value.bindings.map((row, idx) => (idx === selected ? updated : row))
    onChange({ ...value, bindings: next })
    setMessage(`已保存批处理「${updated.name}」`)
  }
  return (
    <div className="skyterm-ps-page">
      <h4 className="skyterm-ps-heading">定义：批处理---键</h4>
      <div className="skyterm-ps-batchgrid">
        <div className="skyterm-ps-tablewrap skyterm-ps-batchtable">
          <table className="skyterm-ps-table">
            <thead><tr><th>键值</th><th>批处理名称</th></tr></thead>
            <tbody>
              {value.bindings.map((row, idx) => (
                <tr key={`${row.key}-${idx}`} data-selected={selected === idx} onClick={() => loadRow(idx)}>
                  <td>{row.key}</td><td>{row.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="skyterm-ps-btncol">
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => loadRow(selected)}>修改</button>
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => loadRow(selected)}>取消</button>
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => fileRef.current?.click()}>导入</button>
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => downloadJson('skyterm-batch.json', value.bindings)}>导出</button>
          <input ref={fileRef} type="file" accept="application/json,.json" style={{ display: 'none' }} onChange={(e) => {
            const f = e.target.files?.[0]; if (!f) return
            void f.text().then((text) => { const parsed: unknown = JSON.parse(text); if (Array.isArray(parsed)) { onChange({ ...value, bindings: parsed as BatchBinding[] }); setMessage('已导入批处理') } else setMessage('导入失败：格式无效') }).catch(() => setMessage('导入失败：JSON 解析错误'))
            e.target.value = ''
          }} />
        </div>
      </div>
      <div className="skyterm-ps-batchform">
        <div className="skyterm-ps-row2">
          <Field label="批处理名称"><input className="skyterm-input" value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <Field label="快捷键"><input className="skyterm-input" value={hotkey} onChange={(e) => setHotkey(e.target.value)} placeholder="如 Ctrl+F1" /></Field>
        </div>
        <Field label="批处理内容" wide>
          <textarea className="skyterm-textarea" rows={4} value={content} onChange={(e) => setContent(e.target.value)} placeholder="每行一条 ETERM 指令；可用右侧按钮插入 SOE / Tab Stop 标记" />
        </Field>
        <div className="skyterm-ps-inlinechecks">
          <span className="skyterm-field-label">有效日期</span>
          {WEEKDAYS_CN.map((label, i) => (
            <label key={label} className="skyterm-ps-daycheck">
              <input type="checkbox" checked={days[i] ?? false} onChange={(e) => { const next = [...days]; next[i] = e.target.checked; setDays(next) }} />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <div className="skyterm-ps-row2">
          <Field label="执行时间(HH:MM:SS)"><input className="skyterm-input" value={time} onChange={(e) => setTime(e.target.value)} placeholder="如 09:30:00" /></Field>
          <Field label="执行Session">
            <select className="skyterm-select" value={session} onChange={(e) => setSession(e.target.value)}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <option key={n} value={String(n)}>{n}</option>)}
            </select>
          </Field>
        </div>
        <div className="skyterm-ps-actions">
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => setContent((c) => `${c}[SOE]`)}>SOE</button>
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => setContent((c) => `${c}[Tab Stop]`)}>Tab Stop</button>
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => { window.dispatchEvent(new CustomEvent('skyterm-send-line', { detail: content })); setMessage('已把批处理内容传送到当前会话') }}>传送</button>
          <span className="skyterm-spacer" />
          <button type="button" className="skyterm-btn skyterm-btn-primary skyterm-btn-sm" onClick={applyForm}>保存</button>
        </div>
        <div className="skyterm-ps-btnrow-mobile">
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => loadRow(selected)}>修改</button>
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => loadRow(selected)}>取消</button>
        </div>
      </div>
      {message ? <div className="skyterm-ps-hint">{message}</div> : null}
    </div>
  )
}

// ============================================================================
// 工作日志设定
// ============================================================================

function WorklogGroup({ value, onChange, compact = false }: { readonly value: WorklogSettings; readonly onChange: (v: WorklogSettings) => void; readonly compact?: boolean }): ReactElement {
  const set = (patch: Partial<WorklogSettings>): void => onChange({ ...value, ...patch })
  return (
    <div className="skyterm-ps-form">
      {!compact ? <Check label="根据不同的Session分别纪录(请到session worklog里去设置)" checked={value.perSession} onChange={(v) => set({ perSession: v })} /> : null}
      <div className="skyterm-ps-inlinechecks">
        <Check label="不写入日志" checked={value.disabled} onChange={(v) => set({ disabled: v })} />
        {!compact ? <Check label="记录工作时间" checked={value.recordTime} disabled={value.disabled} onChange={(v) => set({ recordTime: v })} /> : null}
      </div>
      <div className="skyterm-ps-row2">
        <Field label="日志记入：">
          <select className="skyterm-select" disabled={value.disabled} value={value.target} onChange={(e) => set({ target: e.target.value })}>
            <option>文件</option><option>数据库</option>
          </select>
        </Field>
      </div>
      <Check label="使用默认的文件名称(格式: yyyy_mm_dd.log)" checked={value.defaultName} disabled={value.disabled} onChange={(v) => set({ defaultName: v })} />
      <div className="skyterm-ps-row2">
        <Field label="文件名称："><input className="skyterm-input" disabled={value.disabled || value.defaultName} value={value.fileName} onChange={(e) => set({ fileName: e.target.value })} /></Field>
      </div>
      <Check label="使用默认的文件路径" checked={value.defaultPath} disabled={value.disabled} onChange={(v) => set({ defaultPath: v })} />
      <Field label="日志保存路径：" wide>
        <span className="skyterm-gp-row">
          <input className="skyterm-input" disabled={value.disabled || value.defaultPath} value={value.path} onChange={(e) => set({ path: e.target.value })} />
          <button type="button" className="skyterm-btn" disabled={value.disabled || value.defaultPath} onClick={() => set({ path: `${value.path}${value.path.endsWith('\\') ? '' : '\\'}logs` })}>浏览…</button>
        </span>
      </Field>
      {compact ? (
        <div className="skyterm-ps-inlinechecks">
          <Check label="覆盖原文件" checked={value.overwrite} disabled={value.disabled} onChange={(v) => set({ overwrite: v })} />
          <Check label="记录工作时间" checked={value.recordTime} disabled={value.disabled} onChange={(v) => set({ recordTime: v })} />
        </div>
      ) : (
        <Check label="覆盖原文件" checked={value.overwrite} disabled={value.disabled} onChange={(v) => set({ overwrite: v })} />
      )}
    </div>
  )
}

function WorklogPage({ value, onChange }: { readonly value: WorklogSettings; readonly onChange: (v: WorklogSettings) => void }): ReactElement {
  return (
    <div className="skyterm-ps-page">
      <h4 className="skyterm-ps-heading">工作日志：</h4>
      <WorklogGroup value={value} onChange={onChange} />
    </div>
  )
}

const FONT_FAMILIES: readonly [string, string][] = [
  ['', '等宽默认（跟随系统）'],
  ['"JetBrains Mono", monospace', 'JetBrains Mono'],
  ['"SF Mono", Menlo, monospace', 'SF Mono'],
  ['Menlo, Consolas, monospace', 'Menlo / Consolas'],
  ['Consolas, monospace', 'Consolas'],
  ['"PingFang SC", "Microsoft YaHei", monospace', '苹方 / 微软雅黑'],
]

function FontColorPage({ worklog, onWorklogChange, appearance, onAppearanceChange }: {
  readonly worklog: WorklogSettings
  readonly onWorklogChange: (v: WorklogSettings) => void
  readonly appearance: AppearanceSettings
  readonly onAppearanceChange: (next: AppearanceSettings, applied: boolean) => void
}): ReactElement {
  const [fontEditorOpen, setFontEditorOpen] = useState(false)
  const [draftFamily, setDraftFamily] = useState(appearance.fontFamily)
  const [draftSize, setDraftSize] = useState(appearance.fontSize)
  const fgRef = useRef<HTMLInputElement>(null)
  const bgRef = useRef<HTMLInputElement>(null)
  const update = (patch: Partial<AppearanceSettings>): void => onAppearanceChange({ ...appearance, ...patch }, true)
  const familyLabel = FONT_FAMILIES.find(([v]) => v === appearance.fontFamily)?.[1] ?? '自定义等宽'
  return (
    <div className="skyterm-ps-page skyterm-ps-fontpage">
      <h4 className="skyterm-ps-heading">工作日志：</h4>
      <fieldset className="skyterm-ps-fieldset"><WorklogGroup value={worklog} onChange={onWorklogChange} compact /></fieldset>
      <h4 className="skyterm-ps-heading">字体、颜色设定：</h4>
      <fieldset className="skyterm-ps-fieldset">
        <div className="skyterm-ps-fontlabel">颜色、字体预览：</div>
        <div
          className="skyterm-ps-fontpreview"
          style={{
            background: appearance.background,
            color: appearance.foreground,
            fontFamily: appearance.fontFamily || undefined,
            fontSize: Math.min(Math.max(appearance.fontSize, 10), 20),
          }}
        >
          <div>Aa</div>
          <div>A  8888 24Mar 1536 9 PEK099</div>
          <div>B  9999 24Mar 5188 43 BJS191</div>
          <div>C   AVAIL</div>
        </div>
        {fontEditorOpen ? (
          <div className="skyterm-ps-fonteditor">
            <Field label="字体">
              <select className="skyterm-select" value={draftFamily} onChange={(e) => setDraftFamily(e.target.value)}>
                {FONT_FAMILIES.map(([v, label]) => <option key={label} value={v}>{label}</option>)}
              </select>
            </Field>
            <Field label="字号（px）"><NumInput value={draftSize} min={10} max={32} onChange={setDraftSize} width={96} /></Field>
            <button type="button" className="skyterm-btn skyterm-btn-primary skyterm-btn-sm" onClick={() => { update({ fontFamily: draftFamily, fontSize: draftSize }); setFontEditorOpen(false) }}>应用字体</button>
            <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => setFontEditorOpen(false)}>取消</button>
          </div>
        ) : null}
        <div className="skyterm-ps-actions skyterm-ps-fontbuttons">
          <button type="button" className="skyterm-btn" onClick={() => { setDraftFamily(appearance.fontFamily); setDraftSize(appearance.fontSize); setFontEditorOpen(true) }}>设置字体</button>
          <button type="button" className="skyterm-btn" onClick={() => { update({ fontFamily: '', fontSize: 15 }); setDraftFamily(''); setDraftSize(15) }}>恢复默认字体</button>
          <button type="button" className="skyterm-btn" onClick={() => fgRef.current?.click()}>设置前景色</button>
          <button type="button" className="skyterm-btn" onClick={() => bgRef.current?.click()}>设置背景色</button>
          <input ref={fgRef} className="skyterm-hidden-colorinput" type="color" value={appearance.foreground} onChange={(e) => update({ foreground: e.target.value })} aria-label="选择前景色" />
          <input ref={bgRef} className="skyterm-hidden-colorinput" type="color" value={appearance.background} onChange={(e) => update({ background: e.target.value })} aria-label="选择背景色" />
        </div>
        <div className="skyterm-ps-fontmeta">当前：{familyLabel} · 字号 {appearance.fontSize}px · 前景 {appearance.foreground} · 背景 {appearance.background}（立即应用到当前会话）</div>
      </fieldset>
    </div>
  )
}

// ============================================================================
// 城市代码 / 航空公司代码（三列表格可编辑）
// ============================================================================

function ColumnListPage({ title, columns, rows, onChange, onSave }: {
  readonly title: string
  readonly columns: readonly [string, string, string]
  readonly rows: readonly (readonly [string, string, string])[]
  readonly onChange: (rows: readonly [string, string, string][]) => void
  readonly onSave: () => void
}): ReactElement {
  const [selected, setSelected] = useState<number>(-1)
  const [query, setQuery] = useState('')
  const [message, setMessage] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const visible = useMemo(() => {
    const q = query.trim().toUpperCase()
    if (!q) return rows.map((row, idx) => ({ row, idx }))
    return rows.map((row, idx) => ({ row, idx })).filter(({ row }) => row.some((cell) => cell.toUpperCase().includes(q)))
  }, [rows, query])

  const updateCell = (rowIdx: number, colIdx: number, value: string): void => {
    onChange(rows.map((row, idx) => (idx === rowIdx ? row.map((cell, ci) => (ci === colIdx ? value : cell)) as [string, string, string] : row)))
  }
  return (
    <div className="skyterm-ps-page">
      <h4 className="skyterm-ps-heading">{title}</h4>
      <div className="skyterm-ps-searchrow">
        <input ref={searchRef} className="skyterm-input" value={query} placeholder={`查找${title}（输入关键字过滤）`} onChange={(e) => setQuery(e.target.value)} />
        {query ? <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => setQuery('')}>清除</button> : null}
      </div>
      <div className="skyterm-ps-tablewrap skyterm-ps-coltable">
        <table className="skyterm-ps-table">
          <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {visible.map(({ row, idx }) => (
              <tr key={idx} data-selected={selected === idx} onClick={() => setSelected(idx)}>
                {row.map((cell, ci) => (
                  <td key={ci}><input className="skyterm-ps-cellinput" value={cell} onChange={(e) => updateCell(idx, ci, e.target.value)} /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="skyterm-ps-actions">
        <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => { onChange([...rows, ['', '', '']]); setMessage('已增加一行，请填写内容后保存') }}>增加</button>
        <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => {
          if (selected < 0 || selected >= rows.length) { setMessage('请先选择要删除的行'); return }
          onChange(rows.filter((_, idx) => idx !== selected)); setSelected(-1); setMessage('已删除所选行')
        }}>删除</button>
        <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => {
          if (selected < 0) { setMessage('请先点击选择要修改的行'); return }
          const el = document.querySelector(`.skyterm-ps-coltable tbody tr[data-selected='true'] input`) as HTMLInputElement | null
          el?.focus(); setMessage('可直接在表格中修改单元格')
        }}>修改</button>
        <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => searchRef.current?.focus()}>查找</button>
        <button type="button" className="skyterm-btn skyterm-btn-primary skyterm-btn-sm" onClick={() => { onSave(); setMessage('已保存') }}>保存</button>
      </div>
      {message ? <div className="skyterm-ps-hint">{message}</div> : null}
    </div>
  )
}
