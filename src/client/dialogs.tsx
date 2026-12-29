/**
 * eTerm 风格功能对话框集合：连接、打印预览、记事本、计算器、日历、
 * 批处理、批量导入姓名、系统参数、向导、关于、3in1 Printer 插件、Log、帮助主题。
 */

import { useEffect, useMemo, useState, type ChangeEvent, type ReactElement, type ReactNode } from 'react'
import { ETERM_COMMANDS } from '../eterm/commands.ts'
import type { EtermMode, EtermSystem, ServerProfile } from '../types.ts'
import { evaluateExpression, formatDateTime } from './utils.ts'

// ============================================================================
// 通用 Dialog
// ============================================================================

export interface DialogProps {
  readonly title: string
  readonly onClose: () => void
  readonly children: ReactNode
  readonly footer?: ReactNode
  readonly width?: number
  readonly className?: string
}

export function Dialog({ title, onClose, children, footer, width, className }: DialogProps): ReactElement {
  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="skyterm-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <div
        className={`skyterm-modal${className ? ` ${className}` : ''}`}
        style={width ? { maxWidth: width } : undefined}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="skyterm-modal-head">
          <h3 className="skyterm-modal-title">{title}</h3>
          <button type="button" className="skyterm-iconbtn" aria-label="关闭" onClick={onClose}>✕</button>
        </div>
        <div className="skyterm-modal-body">{children}</div>
        {footer ? <div className="skyterm-modal-foot">{footer}</div> : null}
      </div>
    </div>
  )
}

// ============================================================================
// 网络 → 连接通信服务器
// ============================================================================

export interface ConnectionRequest {
  readonly mode: EtermMode
  readonly serverId?: string
  readonly account?: string
  readonly loginServer?: { readonly host: string; readonly port: number; readonly secureTransport: boolean; readonly system?: EtermSystem }
}

const LOGIN_PARAM_STORAGE_KEY = 'skyterm.params.settings.v1'
// 固定内置服务器列表（顺序与 eTerm 3 用户设定下拉一致）：只能选择，不可增加、删除或修改。
const BUILTIN_LOGIN_SERVERS = [
  '10.6.168.101', 'pek3.eterm.com.cn', 'pek8.eterm.com.cn', 'pek1.eterm.com.cn',
  '10.6.168.100', '10.6.168.103', '10.6.168.104', '10.6.168.108', '10.6.168.118',
  '10.6.185.118', '10.5.112.3', '10.5.112.4', '10.6.185.103', '10.6.185.131',
  '122.119.129.71', '122.119.129.72', '122.119.23.194', '122.119.97.12', '122.119.97.15',
  '122.119.96.11', '122.119.97.17', '122.119.129.98', '10.6.185.246', '10.6.168.126',
] as const
const DEFAULT_LOGIN_SERVER = 'pek3.eterm.com.cn'
const SYSTEM_MODES: readonly EtermSystem[] = ['ICS', 'DCS', 'CRS']
const SYSTEM_LABELS: Readonly<Record<EtermSystem, string>> = { ICS: '订座系统', DCS: '离港系统', CRS: '代理人系统' }

interface UserLoginPrefs {
  readonly username: string
  readonly password: string
  readonly remember: boolean
  readonly server: string
  readonly port: number
  readonly servers: readonly string[]
  readonly secureTransport: boolean
  readonly system: EtermSystem
  readonly authMode: string
}

function loadUserLoginPrefs(): UserLoginPrefs {
  const legacy = loadRememberedLogin()
  const fallback: UserLoginPrefs = {
    username: legacy.account, password: legacy.remember ? legacy.password : '', remember: legacy.remember,
    server: DEFAULT_LOGIN_SERVER, port: 443, servers: BUILTIN_LOGIN_SERVERS, secureTransport: true, system: 'ICS', authMode: '密码认证',
  }
  try {
    const raw = localStorage.getItem(LOGIN_PARAM_STORAGE_KEY)
    if (!raw) return fallback
    const user = (JSON.parse(raw) as { user?: Partial<UserLoginPrefs> & { rememberPassword?: boolean } }).user
    if (!user) return fallback
    const servers = BUILTIN_LOGIN_SERVERS
    const server = typeof user.server === 'string' && (servers as readonly string[]).includes(user.server) ? user.server : DEFAULT_LOGIN_SERVER
    const system = user.system === 'DCS' || user.system === 'CRS' || user.system === 'ICS' ? user.system : 'ICS'
    const remember = typeof user.rememberPassword === 'boolean' ? user.rememberPassword : legacy.remember
    const storedPassword = typeof user.password === 'string' ? user.password : legacy.password
    return {
      username: typeof user.username === 'string' ? user.username : '',
      password: remember ? storedPassword : '',
      remember,
      server,
      port: typeof user.port === 'number' && user.port > 0 ? user.port : 443,
      servers,
      secureTransport: user.secureTransport !== false,
      system,
      authMode: typeof user.authMode === 'string' ? user.authMode : '密码认证',
    }
  } catch { return fallback }
}

/** 登录成功后把用户名 / 密码 / 服务器 / 系统类型回写「参数设置 → 用户设定」，保持两处一致。 */
function persistUserLoginPrefs(patch: { username: string; password: string; rememberPassword: boolean; server: string; port: number; secureTransport: boolean; system: EtermSystem }): void {
  try {
    const raw = localStorage.getItem(LOGIN_PARAM_STORAGE_KEY)
    const data = (raw ? JSON.parse(raw) : {}) as Record<string, unknown>
    const user = { ...((data.user as Record<string, unknown> | undefined) ?? {}), ...patch, password: patch.rememberPassword ? patch.password : '' }
    delete (user as { servers?: unknown }).servers
    localStorage.setItem(LOGIN_PARAM_STORAGE_KEY, JSON.stringify({ ...data, user }))
    window.dispatchEvent(new CustomEvent('skyterm:params-changed'))
  } catch { /* 存储不可用时忽略 */ }
}

export interface ConnectionDialogProps {
  readonly initialMode: EtermMode
  readonly servers: readonly ServerProfile[]
  readonly onClose: () => void
  readonly onConnect: (request: ConnectionRequest) => Promise<boolean>
}

const REMEMBERED_LOGIN_KEY = 'skyterm.rememberedLogin.v1'

interface RememberedLogin {
  readonly account: string
  readonly password: string
  readonly remember: boolean
  readonly serverId?: string
}

function loadRememberedLogin(): RememberedLogin {
  try {
    const raw = localStorage.getItem(REMEMBERED_LOGIN_KEY)
    if (!raw) return { account: '', password: '', remember: true }
    const parsed = JSON.parse(raw) as Partial<RememberedLogin>
    return {
      account: typeof parsed.account === 'string' ? parsed.account : '',
      password: typeof parsed.password === 'string' ? parsed.password : '',
      remember: parsed.remember !== false,
      serverId: typeof parsed.serverId === 'string' ? parsed.serverId : undefined,
    }
  } catch {
    return { account: '', password: '', remember: true }
  }
}

function saveRememberedLogin(value: RememberedLogin): void {
  try {
    if (value.remember) localStorage.setItem(REMEMBERED_LOGIN_KEY, JSON.stringify(value))
    else localStorage.setItem(REMEMBERED_LOGIN_KEY, JSON.stringify({ account: value.account, password: '', remember: false, serverId: value.serverId }))
  } catch { /* 存储不可用时忽略 */ }
}

export function ConnectionDialog({ initialMode, servers, onClose, onConnect }: ConnectionDialogProps): ReactElement {
  const [prefs] = useState<UserLoginPrefs>(loadUserLoginPrefs)
  const [mode, setMode] = useState<EtermMode>(initialMode)
  const serverOptions = prefs.servers.length > 0 ? prefs.servers : BUILTIN_LOGIN_SERVERS
  const [serverAddress, setServerAddress] = useState<string>(() => (serverOptions.includes(prefs.server) ? prefs.server : serverOptions[0]!))
  const [account, setAccount] = useState(prefs.username)
  const [password, setPassword] = useState(prefs.password)
  void servers
  const [remember, setRemember] = useState(prefs.remember)
  const [system, setSystem] = useState<EtermSystem>(prefs.system)
  const [error, setError] = useState<string | undefined>(undefined)
  const [busy, setBusy] = useState(false)

  const submit = async (): Promise<void> => {
    if (mode === 'online') {
      if (!serverAddress) { setError('请选择服务器地址。'); return }
      if (!account.trim()) { setError('请输入用户名。'); return }
      if (!password) { setError('请输入密码。'); return }
    }
    setError(undefined)
    setBusy(true)
    const ok = await onConnect({
      mode,
      account: mode === 'online' ? account.trim() : undefined,
      loginServer: mode === 'online' ? { host: serverAddress, port: prefs.port, secureTransport: prefs.secureTransport, system } : undefined,
    })
    setBusy(false)
    if (!ok) { setError('登录失败，请查看底部消息栏与 Log 窗口。'); return }
    if (mode === 'online') {
      saveRememberedLogin({ account: account.trim(), password, remember, serverId: serverAddress })
      persistUserLoginPrefs({ username: account.trim(), password, rememberPassword: remember, server: serverAddress, port: prefs.port, secureTransport: prefs.secureTransport, system })
    }
    onClose()
  }

  return (
    <Dialog
      title="登录"
      onClose={onClose}
      width={460}
      footer={<>
        <button type="button" className="skyterm-btn skyterm-btn-primary" disabled={busy} onClick={() => { void submit() }}>{busy ? '登录中…' : '确定'}</button>
        <button type="button" className="skyterm-btn" onClick={onClose}>取消</button>
      </>}
    >
      <div className="skyterm-login" onKeyDown={(e) => { if (e.key === 'Enter' && !busy) { e.preventDefault(); void submit() } }}>
        <div className="skyterm-login-mode">
          <div className="skyterm-seg" role="tablist" aria-label="登录方式">
            <button type="button" role="tab" aria-selected={mode === 'offline'} className="skyterm-seg-btn" data-active={mode === 'offline'} onClick={() => { setMode('offline'); setError(undefined) }}>离线登录</button>
            <button type="button" role="tab" aria-selected={mode === 'online'} className="skyterm-seg-btn" data-active={mode === 'online'} onClick={() => { setMode('online'); setError(undefined) }}>在线登录</button>
          </div>
          <span className="skyterm-card-desc" style={{ marginTop: 6 }}>
            {mode === 'offline' ? '离线登录：使用本地 ETERM 离线模拟器，无需账号和密码。' : '在线登录：连接已保存的远程服务器地址，使用已保存的用户名和密码。'}
          </span>
        </div>
        <div className="skyterm-login-body">
          <div className="skyterm-login-globe" aria-hidden="true">
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
              <circle cx="36" cy="36" r="31" fill="#1f6feb" />
              <circle cx="36" cy="36" r="31" stroke="#0b3d91" strokeWidth="1.5" />
              <ellipse cx="36" cy="36" rx="14" ry="31" stroke="#8fc4ff" strokeWidth="1.2" />
              <path d="M5 36h62M9 21h54M9 51h54M36 5v62" stroke="#8fc4ff" strokeWidth="1.1" opacity="0.9" />
              <path d="M16 26c8 4 15-2 23 1s13 6 18 3M14 45c9-5 17 3 25 0s11-7 19-4" stroke="#cfe6ff" strokeWidth="1.4" fill="none" opacity="0.9" />
            </svg>
          </div>
          <div className="skyterm-login-fields">
            {mode === 'online' ? (
              <>
                <label className="skyterm-login-row">
                  <span>服务器地址：</span>
                  <select className="skyterm-input" value={serverAddress} onChange={(e: ChangeEvent<HTMLSelectElement>) => setServerAddress(e.target.value)} aria-label="默认服务器地址（不可自定义）">
                    {serverOptions.map((address) => <option key={address} value={address}>{address}:{prefs.port}</option>)}
                  </select>
                </label>
                <label className="skyterm-login-row">
                  <span>用户名：</span>
                  <input className="skyterm-input" value={account} onChange={(e: ChangeEvent<HTMLInputElement>) => setAccount(e.target.value)} placeholder="已保存的用户名" autoComplete="username" autoFocus />
                </label>
                <label className="skyterm-login-row">
                  <span>密码：</span>
                  <input className="skyterm-input" type="password" value={password} onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} placeholder="已保存的密码" autoComplete="current-password" />
                </label>
                <label className="skyterm-check skyterm-login-remember">
                  <input type="checkbox" checked={remember} onChange={(e: ChangeEvent<HTMLInputElement>) => setRemember(e.target.checked)} />
                  <span>记住密码</span>
                </label>
                <div className="skyterm-radio-group skyterm-login-system" role="radiogroup" aria-label="系统类型">
                  <span className="skyterm-login-system-label">系统类型：</span>
                  {SYSTEM_MODES.map((mode) => (
                    <label key={mode} className="skyterm-radio" title={SYSTEM_LABELS[mode]}>
                      <input type="radio" name="skyterm-login-system" checked={system === mode} onChange={() => setSystem(mode)} />
                      <span>{mode}</span>
                    </label>
                  ))}
                </div>
                <p className="skyterm-card-desc">服务器地址为内置固定的 {serverOptions.length} 个地址，只能在 用户设定 中下拉选择默认服务器，不可增加、删除或修改；认证模式：{prefs.authMode} · {prefs.secureTransport ? '安全传输' : '普通传输'} · {system}（{SYSTEM_LABELS[system]}）。账号与密码在勾选「记住密码」时保存到本机浏览器。</p>
              </>
            ) : (
              <div className="skyterm-login-offline">
                <div className="skyterm-login-offline-title">离线练习</div>
                <p className="skyterm-card-desc">使用本地 ETERM 离线模拟器（订座 / 离港内置剧本），不连接真实主机，也不需要网络、账号或密码。点击「确定」即可进入离线黑屏终端。</p>
              </div>
            )}
            {error ? <div className="skyterm-form-error">{error}</div> : null}
          </div>
        </div>
      </div>
    </Dialog>
  )
}

// ============================================================================
// 文件：打印预览
// ============================================================================

export function PrintPreviewDialog({ text, onClose, onPrint }: { readonly text: string; readonly onClose: () => void; readonly onPrint: () => void }): ReactElement {
  return (
    <Dialog
      title="打印预览"
      onClose={onClose}
      width={820}
      footer={<>
        <button type="button" className="skyterm-btn" onClick={onClose}>关闭</button>
        <button type="button" className="skyterm-btn skyterm-btn-primary" onClick={onPrint}>打印(P)</button>
      </>}
    >
      <pre className="skyterm-printpreview">{text || '（当前会话暂无内容）'}</pre>
    </Dialog>
  )
}

// ============================================================================
// 工具：记事本
// ============================================================================

const NOTEPAD_KEY = 'skyterm.notepad.v1'

export function NotepadDialog({ onClose }: { readonly onClose: () => void }): ReactElement {
  const [text, setText] = useState<string>(() => {
    try { return localStorage.getItem(NOTEPAD_KEY) ?? '' } catch { return '' }
  })
  const [savedAt, setSavedAt] = useState<number | undefined>(undefined)

  const onChange = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    const next = event.target.value
    setText(next)
    try {
      localStorage.setItem(NOTEPAD_KEY, next)
      setSavedAt(Date.now())
    } catch { /* ignore */ }
  }

  return (
    <Dialog
      title="记事本"
      onClose={onClose}
      width={620}
      footer={<>
        <span className="skyterm-dialog-meta">{savedAt ? `已自动保存 ${formatDateTime(savedAt)}` : '内容自动保存到本机'}</span>
        <button type="button" className="skyterm-btn" onClick={onClose}>关闭</button>
      </>}
    >
      <textarea className="skyterm-textarea skyterm-notepad" value={text} onChange={onChange} placeholder="随手记录 PNR、旅客信息、指令片段…" spellCheck={false} />
    </Dialog>
  )
}

// ============================================================================
// 工具：计算器
// ============================================================================

const CALC_KEYS = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+', 'C', '(', ')', '←']

export function CalculatorDialog({ onClose }: { readonly onClose: () => void }): ReactElement {
  const [expr, setExpr] = useState('')
  const [result, setResult] = useState<string | undefined>(undefined)
  const [error, setError] = useState<string | undefined>(undefined)

  const compute = (): void => {
    try {
      const value = evaluateExpression(expr)
      setResult(String(Number(value.toFixed(10))))
      setError(undefined)
    } catch (err) {
      setResult(undefined)
      setError(err instanceof Error ? err.message : '表达式无效')
    }
  }

  const press = (key: string): void => {
    setError(undefined)
    if (key === 'C') { setExpr(''); setResult(undefined); return }
    if (key === '←') { setExpr(expr.slice(0, -1)); return }
    if (key === '=') { compute(); return }
    setExpr(expr + key)
    setResult(undefined)
  }

  return (
    <Dialog title="计算器" onClose={onClose} width={320} footer={<button type="button" className="skyterm-btn" onClick={onClose}>关闭</button>}>
      <div className="skyterm-calc-display">
        <input
          className="skyterm-calc-input"
          value={expr}
          placeholder="0"
          inputMode="text"
          onChange={(e: ChangeEvent<HTMLInputElement>) => { setExpr(e.target.value); setResult(undefined) }}
          onKeyDown={(e) => { if (e.key === 'Enter') compute() }}
          aria-label="计算表达式"
        />
        <div className="skyterm-calc-result">{error ? <span className="skyterm-form-error">{error}</span> : `= ${result ?? '—'}`}</div>
      </div>
      <div className="skyterm-calc-grid">
        {CALC_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            className={`skyterm-calc-key${key === '=' ? ' skyterm-calc-eq' : ''}`}
            onClick={() => press(key)}
          >{key}</button>
        ))}
      </div>
    </Dialog>
  )
}

// ============================================================================
// 工具：日历
// ============================================================================

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

export function CalendarDialog({ onClose }: { readonly onClose: () => void }): ReactElement {
  const today = useMemo(() => new Date(), [])
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())

  const shift = (delta: number): void => {
    const next = new Date(year, month + delta, 1)
    setYear(next.getFullYear())
    setMonth(next.getMonth())
  }

  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells: (number | undefined)[] = [
    ...Array.from({ length: firstWeekday }, () => undefined),
    ...Array.from({ length: daysInMonth }, (_, idx) => idx + 1),
  ]
  const isToday = (day: number): boolean => year === today.getFullYear() && month === today.getMonth() && day === today.getDate()

  return (
    <Dialog
      title="日历"
      onClose={onClose}
      width={340}
      footer={<>
        <button type="button" className="skyterm-btn" onClick={() => { setYear(today.getFullYear()); setMonth(today.getMonth()) }}>今天</button>
        <button type="button" className="skyterm-btn" onClick={onClose}>关闭</button>
      </>}
    >
      <div className="skyterm-calendar-head">
        <button type="button" className="skyterm-iconbtn" aria-label="上个月" onClick={() => shift(-1)}>‹</button>
        <strong>{year} 年 {month + 1} 月</strong>
        <button type="button" className="skyterm-iconbtn" aria-label="下个月" onClick={() => shift(1)}>›</button>
      </div>
      <div className="skyterm-calendar-grid">
        {WEEKDAYS.map((w) => <div key={w} className="skyterm-calendar-weekday">{w}</div>)}
        {cells.map((day, idx) => (
          <div key={idx} className={`skyterm-calendar-day${day !== undefined && isToday(day) ? ' skyterm-calendar-today' : ''}`}>{day ?? ''}</div>
        ))}
      </div>
    </Dialog>
  )
}

// ============================================================================
// 设置：批处理 / 系统参数
// ============================================================================

export interface BatchDialogProps {
  readonly running: boolean
  readonly onClose: () => void
  readonly onStart: (lines: readonly string[], intervalMs: number) => void
  readonly onStop: () => void
}

export function BatchDialog({ running, onClose, onStart, onStop }: BatchDialogProps): ReactElement {
  const [text, setText] = useState('AV:PEKSHA/27DEC\nRT:H3K2LM\nSY:CA123/27DEC')
  const [interval, setIntervalMs] = useState(1200)
  const lines = text.split('\n').map((l) => l.trim()).filter((l) => l.length > 0)

  return (
    <Dialog
      title="运行批处理"
      onClose={onClose}
      width={560}
      footer={<>
        <span className="skyterm-dialog-meta">{running ? '批处理运行中…' : `${lines.length} 条指令 · 间隔 ${interval} ms`}</span>
        <button type="button" className="skyterm-btn skyterm-btn-danger" disabled={!running} onClick={onStop}>停止批处理</button>
        <button type="button" className="skyterm-btn skyterm-btn-primary" disabled={running || lines.length === 0} onClick={() => onStart(lines, Math.max(100, interval))}>开始运行</button>
      </>}
    >
      <div className="skyterm-form-stack">
        <label className="skyterm-field">
          <span className="skyterm-field-label">每行一条 ETERM 指令，按顺序发送到当前会话</span>
          <textarea className="skyterm-textarea" rows={9} value={text} spellCheck={false} onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setText(e.target.value)} />
        </label>
        <label className="skyterm-field">
          <span className="skyterm-field-label">指令间隔（ms）</span>
          <input className="skyterm-input" style={{ maxWidth: 140 }} type="number" min={100} step={100} value={interval} onChange={(e: ChangeEvent<HTMLInputElement>) => setIntervalMs(Number(e.target.value) || 1000)} />
        </label>
      </div>
    </Dialog>
  )
}

export interface SystemParams {
  readonly workNo: string
  readonly terminalNo: string
  readonly department: string
  readonly city: string
  readonly printer: string
}

export const DEFAULT_SYSPARAMS: SystemParams = { workNo: '', terminalNo: '', department: '', city: 'PEK', printer: '' }

const PARAM_FIELDS: readonly { key: keyof SystemParams; label: string; placeholder: string }[] = [
  { key: 'workNo', label: '营业员工作号', placeholder: '如 O59DE281' },
  { key: 'terminalNo', label: '终端号', placeholder: '如 11111' },
  { key: 'department', label: '部门号', placeholder: '如 0831' },
  { key: 'city', label: '所在城市 / 三字码', placeholder: '如 PEK' },
  { key: 'printer', label: '系统打印机名称', placeholder: '留空显示「系统打印机未定义」' },
]

export interface SystemParamsDialogProps {
  readonly params: SystemParams
  readonly onClose: () => void
  readonly onSave: (params: SystemParams) => void
  readonly onInsert: (text: string) => void
}

export function SystemParamsDialog({ params, onClose, onSave, onInsert }: SystemParamsDialogProps): ReactElement {
  const [draft, setDraft] = useState<SystemParams>(params)
  return (
    <Dialog
      title="系统参数"
      onClose={onClose}
      width={560}
      footer={<>
        <span className="skyterm-dialog-meta">「插入到指令」把参数值写入指令输入框光标处</span>
        <button type="button" className="skyterm-btn" onClick={onClose}>取消</button>
        <button type="button" className="skyterm-btn skyterm-btn-primary" onClick={() => { onSave(draft); onClose() }}>保存</button>
      </>}
    >
      <div className="skyterm-form-stack">
        {PARAM_FIELDS.map((field) => (
          <div key={field.key} className="skyterm-param-row">
            <label className="skyterm-field" style={{ flex: 1 }}>
              <span className="skyterm-field-label">{field.label}</span>
              <input
                className="skyterm-input"
                value={draft[field.key]}
                placeholder={field.placeholder}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setDraft({ ...draft, [field.key]: e.target.value })}
              />
            </label>
            <button type="button" className="skyterm-btn skyterm-btn-sm" disabled={draft[field.key].length === 0} onClick={() => onInsert(draft[field.key])}>插入到指令</button>
          </div>
        ))}
      </div>
    </Dialog>
  )
}

// ============================================================================
// 帮助：向导 / 关于 / Log / 帮助主题
// ============================================================================

export function WizardDialog({ serverCount, onClose, onOffline, onOpenConnection }: {
  readonly serverCount: number
  readonly onClose: () => void
  readonly onOffline: () => void
  readonly onOpenConnection: () => void
}): ReactElement {
  const [step, setStep] = useState(0)
  return (
    <Dialog
      title="SkyTerm 向导"
      onClose={onClose}
      width={480}
      footer={<>
        <span className="skyterm-dialog-meta">步骤 {step + 1} / 3</span>
        {step > 0 ? <button type="button" className="skyterm-btn" onClick={() => setStep(step - 1)}>上一步</button> : null}
        {step === 0 ? <button type="button" className="skyterm-btn skyterm-btn-primary" onClick={() => setStep(1)}>开始</button> : null}
        {step === 2 ? <button type="button" className="skyterm-btn skyterm-btn-primary" onClick={onClose}>完成</button> : null}
      </>}
    >
      {step === 0 ? (
        <div className="skyterm-form-stack">
          <p className="skyterm-wizard-title">欢迎使用 SkyTerm — ETERM 终端工作台</p>
          <p className="skyterm-card-desc">三步完成上手：选择运行模式 → 连接主机或使用离线模拟器 → 输入 ETERM 指令办理业务。</p>
          <ul className="skyterm-wizard-list">
            <li>离线练习：断网可用，内置订座 / 离港剧本。</li>
            <li>在线业务：连接已登记的远程 ETERM 主机，心跳保活、断线重连。</li>
            <li>指令输入：输入动词前缀自动弹出候选，Tab 补全，↑↓ 历史。</li>
          </ul>
        </div>
      ) : null}
      {step === 1 ? (
        <div className="skyterm-form-stack">
          <p className="skyterm-wizard-title">选择运行模式</p>
          <div className="skyterm-wizard-choices">
            <button type="button" className="skyterm-wizard-card" onClick={() => { onOffline(); onClose() }}>
              <strong>离线练习</strong><span>打开本地模拟器，立即开始练习</span>
            </button>
            <button type="button" className="skyterm-wizard-card" onClick={() => setStep(2)}>
              <strong>在线业务</strong><span>连接已登记的远程主机办理业务</span>
            </button>
          </div>
        </div>
      ) : null}
      {step === 2 ? (
        <div className="skyterm-form-stack">
          <p className="skyterm-wizard-title">连接远程主机</p>
          <p className="skyterm-card-desc">当前已登记 {serverCount} 台服务器。{serverCount === 0 ? '请先到「设置 → SkyTerm」登记服务器地址、端口与协议。' : '点击下方按钮选择服务器并连接。'}</p>
          <div className="skyterm-wizard-actions">
            <button type="button" className="skyterm-btn skyterm-btn-primary" onClick={() => { onClose(); onOpenConnection() }}>连接通信服务器…</button>
          </div>
        </div>
      ) : null}
    </Dialog>
  )
}

export function AboutDialog({ onClose, version }: { readonly onClose: () => void; readonly version: string }): ReactElement {
  return (
    <Dialog title="关于 SkyTerm" onClose={onClose} width={430} footer={<button type="button" className="skyterm-btn skyterm-btn-primary" onClick={onClose}>确定</button>}>
      <div className="skyterm-about">
        <div className="skyterm-about-mark">&gt;_</div>
        <div>
          <div className="skyterm-about-name">SkyTerm <span className="skyterm-about-ver">v{version}</span></div>
          <div className="skyterm-card-desc">ETERM 黑屏仿真终端 · DeepSeek Harness 插件</div>
        </div>
      </div>
      <p className="skyterm-card-desc">支持订座（RES）与离港（DCS）双指令体系、离线练习 / 在线业务双模式、心跳保活与断线重连、多会话窗口、皮肤随 DSH / 系统联动。</p>
      <p className="skyterm-card-desc">仓库：<a href="https://github.com/ArberChang/SkyTerm" target="_blank" rel="noreferrer">github.com/ArberChang/SkyTerm</a> · MIT License</p>
    </Dialog>
  )
}

export function PluginDialog({ onClose, onPrint, onEmail, onFax }: {
  readonly onClose: () => void
  readonly onPrint: () => void
  readonly onEmail: () => void
  readonly onFax: () => void
}): ReactElement {
  return (
    <Dialog title="3in1 Printer 插件" onClose={onClose} width={460} footer={<button type="button" className="skyterm-btn" onClick={onClose}>关闭</button>}>
      <p className="skyterm-card-desc">eTerm 经典三合一外设插件（打印 / 邮件 / 传真）。SkyTerm 中打印与邮件使用浏览器能力实现；传真需外接网关。</p>
      <div className="skyterm-wizard-choices">
        <button type="button" className="skyterm-wizard-card" onClick={() => { onPrint(); onClose() }}><strong>打印当前屏幕</strong><span>调用系统打印对话框</span></button>
        <button type="button" className="skyterm-wizard-card" onClick={() => { onEmail(); onClose() }}><strong>发送电子邮件</strong><span>用本机邮件客户端发送当前屏幕</span></button>
        <button type="button" className="skyterm-wizard-card" onClick={onFax}><strong>传真</strong><span>未配置传真网关</span></button>
      </div>
    </Dialog>
  )
}

export interface LogTableEntry {
  readonly ts: number
  readonly source: 'client' | 'host'
  readonly level: string
  readonly text: string
}

export function LogDialog({ entries, onClose, onRefresh }: {
  readonly entries: readonly LogTableEntry[]
  readonly onClose: () => void
  readonly onRefresh: () => void
}): ReactElement {
  return (
    <Dialog
      title="Log 窗口"
      onClose={onClose}
      width={760}
      className="skyterm-log-modal"
      footer={<>
        <span className="skyterm-dialog-meta">共 {entries.length} 条 · 宿主审计日志（~/.dsh/skyterm-audit/audit.jsonl）+ 客户端事件</span>
        <button type="button" className="skyterm-btn" onClick={onRefresh}>刷新</button>
        <button type="button" className="skyterm-btn" onClick={onClose}>关闭</button>
      </>}
    >
      <div className="skyterm-loglist">
        {entries.length === 0 ? <div className="skyterm-empty">暂无日志。</div> : entries.map((entry, idx) => (
          <div key={idx} className="skyterm-logline" data-level={entry.level}>
            <span className="skyterm-logtime">{formatDateTime(entry.ts)}</span>
            <span className="skyterm-logsrc">{entry.source === 'host' ? 'HOST' : 'CLIENT'}</span>
            <span className="skyterm-logtext">{entry.text}</span>
          </div>
        ))}
      </div>
    </Dialog>
  )
}

const SHORTCUTS: readonly [string, string][] = [
  ['Enter', '执行指令 / 确认危险指令'],
  ['Tab', '补全指令动词前缀'],
  ['↑ / ↓', '选择候选动词；无候选时翻阅历史'],
  ['Esc', '收起候选 / 关闭对话框'],
  ['Insert', '切换插入 / 改写模式'],
  ['Ctrl+N', '新建会话窗口'],
  ['Ctrl+P', '打印当前屏幕'],
  ['Ctrl+X / C / V', '剪切 / 复制 / 粘贴（指令输入或终端选区）'],
  ['Ctrl+Z / Y', '撤消 / 恢复'],
  ['Ctrl+滚轮 / 选区拖拽', '终端回看、选择与复制'],
]

export function HelpDialog({ onClose }: { readonly onClose: () => void }): ReactElement {
  const [tab, setTab] = useState<'commands' | 'shortcuts'>('commands')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.trim().toUpperCase()
    if (!q) return ETERM_COMMANDS
    return ETERM_COMMANDS.filter((c) => c.verb.includes(q) || c.name.toUpperCase().includes(q) || c.desc.toUpperCase().includes(q))
  }, [query])

  return (
    <Dialog
      title="帮助主题"
      onClose={onClose}
      width={760}
      className="skyterm-help-modal"
      footer={<span className="skyterm-dialog-meta">指令依据中国航信官方手册整理 · 共 {ETERM_COMMANDS.length} 条</span>}
    >
      <div className="skyterm-helptabs">
        <div className="skyterm-seg">
          <button type="button" className="skyterm-seg-btn" data-active={tab === 'commands'} onClick={() => setTab('commands')}>指令帮助</button>
          <button type="button" className="skyterm-seg-btn" data-active={tab === 'shortcuts'} onClick={() => setTab('shortcuts')}>快捷键</button>
        </div>
        {tab === 'commands' ? (
          <input className="skyterm-input skyterm-helpsearch" value={query} placeholder="搜索动词 / 中文名 / 说明，如 AV、订座、值机" onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)} />
        ) : null}
      </div>
      {tab === 'commands' ? (
        <div className="skyterm-help-list">
          {filtered.length === 0 ? <div className="skyterm-empty">未找到匹配的指令。</div> : filtered.map((c) => (
            <div key={`${c.domain}-${c.verb}`} className="skyterm-help-row">
              <span className="skyterm-help-verb">{c.verb}</span>
              <span className="skyterm-help-badge">{c.domain === 'res' ? '订座' : '离港'}</span>
              <div className="skyterm-help-main">
                <div className="skyterm-help-name">{c.name}{c.dangerous ? <span className="skyterm-help-danger">危险</span> : null}</div>
                <div className="skyterm-help-desc">{c.desc} · 示例 <code>{c.example}</code></div>
              </div>
              <code className="skyterm-help-syntax">{c.syntax}</code>
            </div>
          ))}
        </div>
      ) : (
        <div className="skyterm-help-list">
          {SHORTCUTS.map(([key, desc]) => (
            <div key={key} className="skyterm-shortcut-row">
              <kbd className="skyterm-kbd">{key}</kbd><span>{desc}</span>
            </div>
          ))}
        </div>
      )}
    </Dialog>
  )
}

// ============================================================================
// 工具栏专用：当前屏幕字体颜色 / 低成本航空公司 / 政府采购
// ============================================================================

const FONT_COLOR_PRESETS: readonly [string, string][] = [
  ['米白', '#e2e2e2'], ['经典绿', '#33ff33'], ['琥珀', '#ffb000'], ['青色', '#66ffff'],
  ['天蓝', '#7aa2f7'], ['暖橙', '#e08b5f'], ['粉红', '#ff8fab'], ['亮白', '#ffffff'],
]

export function FontColorDialog({ current, onClose, onPick }: {
  readonly current: string
  readonly onClose: () => void
  readonly onPick: (color: string) => void
}): ReactElement {
  const [color, setColor] = useState(current)
  return (
    <Dialog
      title="当前屏幕字体颜色"
      onClose={onClose}
      width={440}
      footer={<>
        <button type="button" className="skyterm-btn" onClick={() => { onPick(''); onClose() }}>恢复默认</button>
        <button type="button" className="skyterm-btn" onClick={onClose}>取消</button>
        <button type="button" className="skyterm-btn skyterm-btn-primary" onClick={() => { onPick(color); onClose() }}>应用颜色</button>
      </>}
    >
      <p className="skyterm-card-desc">仅调整当前会话的终端字体颜色，背景保持黑屏；切换会话后各自保留。</p>
      <div className="skyterm-colorpresets">
        {FONT_COLOR_PRESETS.map(([name, value]) => (
          <button
            key={value}
            type="button"
            className="skyterm-colorbtn"
            data-active={color.toLowerCase() === value.toLowerCase()}
            onClick={() => setColor(value)}
          >
            <span className="skyterm-colorswatch" style={{ color: value }}>Aa</span>
            <span>{name}</span>
          </button>
        ))}
      </div>
      <div className="skyterm-colorcustom">
        <label className="skyterm-field" style={{ flex: 1 }}>
          <span className="skyterm-field-label">自定义颜色</span>
          <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="color" value={color} onChange={(e: ChangeEvent<HTMLInputElement>) => setColor(e.target.value)} aria-label="选择字体颜色" />
            <input className="skyterm-input" value={color} onChange={(e: ChangeEvent<HTMLInputElement>) => setColor(e.target.value)} aria-label="颜色十六进制值" />
          </span>
        </label>
      </div>
      <div className="skyterm-colorpreview" style={{ color }}>
        <div className="skyterm-colorpreview-title">预览 · ETERM 黑屏</div>
        <div>AV:PEKSHA/27DEC  AVAILABILITY</div>
        <div> CA123 PEK  SHA  08:00  10:10  738  YBHK  0</div>
      </div>
    </Dialog>
  )
}

const LCC_AIRLINES: readonly [string, string][] = [
  ['9C', '春秋航空'], ['PN', '西部航空'], ['AQ', '九元航空'], ['KN', '中国联合航空'],
  ['8L', '祥鹏航空'], ['UQ', '乌鲁木齐航空'], ['FU', '福州航空'], ['GX', '北部湾航空'],
  ['9H', '长安航空'], ['GT', '桂林航空'], ['Y8', '金鹏航空'], ['LT', '龙江航空'],
]

export function LccDialog({ onClose, onInsert }: { readonly onClose: () => void; readonly onInsert: (command: string) => void }): ReactElement {
  return (
    <Dialog title="低成本航空公司" onClose={onClose} width={460} footer={<button type="button" className="skyterm-btn" onClick={onClose}>关闭</button>}>
      <p className="skyterm-card-desc">常见低成本航空公司二字代码。点击一行把 <code>CO:代码</code> 查询指令插入到指令输入框。</p>
      <div className="skyterm-lcclist">
        {LCC_AIRLINES.map(([code, name]) => (
          <button key={code} type="button" className="skyterm-airline" onClick={() => { onInsert(`CO:${code}`); onClose() }}>
            <span className="skyterm-airline-code">{code}</span><span>{name}</span>
          </button>
        ))}
      </div>
    </Dialog>
  )
}

export function GpDialog({ onClose, onInsert, onLog }: {
  readonly onClose: () => void
  readonly onInsert: (text: string) => void
  readonly onLog: (text: string) => void
}): ReactElement {
  const [budgetNo, setBudgetNo] = useState('')
  const [org, setOrg] = useState('')
  const [date, setDate] = useState('')
  return (
    <Dialog
      title="政府采购"
      onClose={onClose}
      width={500}
      footer={<>
        <span className="skyterm-dialog-meta">参数仅在本窗口内使用，不写入配置</span>
        <button type="button" className="skyterm-btn" onClick={onClose}>关闭</button>
      </>}
    >
      <p className="skyterm-card-desc">政府采购机票辅助面板：记录本次采购的预算编号、采购单位与出行日期，可一键插入到指令输入框，随后在会话中提交给航信政府采购（GP）业务系统办理。</p>
      <div className="skyterm-form-stack">
        <label className="skyterm-field">
          <span className="skyterm-field-label">采购编号 / 预算编号</span>
          <span className="skyterm-gp-row">
            <input className="skyterm-input" value={budgetNo} onChange={(e: ChangeEvent<HTMLInputElement>) => setBudgetNo(e.target.value)} placeholder="如 GP20260001" />
            <button type="button" className="skyterm-btn skyterm-btn-sm" disabled={!budgetNo.trim()} onClick={() => onInsert(budgetNo.trim())}>插入到指令</button>
          </span>
        </label>
        <label className="skyterm-field">
          <span className="skyterm-field-label">采购单位 / 部门</span>
          <span className="skyterm-gp-row">
            <input className="skyterm-input" value={org} onChange={(e: ChangeEvent<HTMLInputElement>) => setOrg(e.target.value)} placeholder="预算单位名称或代码" />
            <button type="button" className="skyterm-btn skyterm-btn-sm" disabled={!org.trim()} onClick={() => onInsert(org.trim())}>插入到指令</button>
          </span>
        </label>
        <label className="skyterm-field">
          <span className="skyterm-field-label">出行日期</span>
          <span className="skyterm-gp-row">
            <input className="skyterm-input" value={date} onChange={(e: ChangeEvent<HTMLInputElement>) => setDate(e.target.value)} placeholder="如 27DEC" />
            <button type="button" className="skyterm-btn skyterm-btn-sm" disabled={!date.trim()} onClick={() => onInsert(date.trim())}>插入到指令</button>
          </span>
        </label>
        <div className="skyterm-dialog-meta" style={{ marginRight: 0 }}>
          提示：政府采购业务需已开通航信 GP 权限；本面板不代替 GP 校验。{budgetNo || org || date ? ' 已填写内容可复制到指令。' : ''}
          <button type="button" className="skyterm-btn skyterm-btn-sm" style={{ marginLeft: 8 }} onClick={() => onLog('政府采购辅助面板：已查看填写内容')}>记录到日志</button>
        </div>
      </div>
    </Dialog>
  )
}
