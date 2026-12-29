/**
 * SkyTerm 主面板：eTerm 3 风格工作台（视觉仍使用 DSH design token）。
 *
 * 版式（对齐最新 eTerm 3 口令版）：标题栏 → 8 项菜单栏 → 23 按钮工具栏 → 工作区（多会话标签 + 终端 + 可选信息栏）
 *       →（消息栏）→ 指令 composer → 状态栏。
 *
 * 功能覆盖 eTerm 截图中的菜单与工具栏：文件 / 编辑 / 网络 / 查看 / 设置 /
 * 工具 / 窗口 / 帮助；多会话（新建 / 切换 / 层叠浮动可拖动 / 平铺 / 排列图标）；打印、剪贴板、
 * 记事本、计算器、日历、批量导入姓名、邮件、3in1 Printer、SOE / TAB STOP / XMIT /
 * 系统参数导入导出 / 批处理、帮助主题、向导、技术参数标题、Log 窗口、关于。
 */

import {
  useCallback, useEffect, useMemo, useRef, useState,
  type CSSProperties, type MouseEvent as ReactMouseEvent, type ReactElement,
} from 'react'
import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots/client'
import type { ThemeSnapshot } from '@deepseek-ai/dsh-client-ui-theme/client'
import type { EtermStatus, SkinMode, SkyTermTheme } from '../types.ts'
import { resolveTheme } from './theme.ts'
import { SkyTermClient, DEFAULT_CONFIG, type SkyTermClientState, type SkyTermConfigState, type SessionRecord, type PrinterStatusInfo } from './service.ts'
import { MenuBar, type MenuDef } from './MenuBar.tsx'
import { Toolbar, type ToolbarAction } from './Toolbar.tsx'
import { TerminalCanvas, type TerminalApi } from './TerminalCanvas.tsx'
import { Icon } from './icons.tsx'
import { loadHistory } from './history.ts'
import {
  AboutDialog, BatchDialog, CalculatorDialog, CalendarDialog, ConnectionDialog, DEFAULT_SYSPARAMS, Dialog,
  GpDialog, HelpDialog, LccDialog, LogDialog, NotepadDialog, PluginDialog, PrintPreviewDialog,
  SystemParamsDialog, WizardDialog,
  type ConnectionRequest, type SystemParams, type LogTableEntry,
} from './dialogs.tsx'
import { ParamSettingsDialog, PARAMS_CHANGED_EVENT, BATCH_RUN_EVENT, loadParamSettings, loadProxyPassword, type BatchBinding, type PageId, type ParamSettings } from './ParamSettings.tsx'
import { SelfHelpDialog } from './SelfHelp.tsx'
import { SkyTermSettings } from './SkyTermSettings.tsx'
import { downloadJson, printText, stripAnsi } from './utils.ts'

const APP_VERSION = '0.1.13'
const VIEW_KEY = 'skyterm.view.v1'
const PARAMS_KEY = 'skyterm.params.v1'
const SKINS: readonly SkinMode[] = ['eterm-light', 'claude-dark', 'follow-dsh', 'follow-system', 'classic-green', 'amber', 'paper', 'high-contrast', 'midnight']
const SKIN_LABELS: Readonly<Record<SkinMode, string>> = {
  'eterm-light': 'eTerm 白（白框黑屏 · 默认）', 'claude-dark': 'Claude 黑（全黑）', 'follow-dsh': '跟随 DSH', 'follow-system': '跟随系统', 'classic-green': '经典绿', amber: '琥珀',
  paper: '白底', 'high-contrast': '高对比', midnight: '深蓝',
}

interface ViewFlags { readonly toolbar: boolean; readonly info: boolean; readonly messages: boolean }
const DEFAULT_VIEW: ViewFlags = { toolbar: true, info: false, messages: false }

type Layout = 'tabs' | 'tile' | 'cascade'
type InfoTab = '酒店' | '租车' | '航空公司'
type DialogState =
  | { readonly kind: 'connection' }
  | { readonly kind: 'printPreview'; readonly text: string }
  | { readonly kind: 'notepad' }
  | { readonly kind: 'calculator' }
  | { readonly kind: 'calendar' }
  | { readonly kind: 'batch' }
  | { readonly kind: 'names' }
  | { readonly kind: 'params' }
  | { readonly kind: 'wizard' }
  | { readonly kind: 'about' }
  | { readonly kind: 'plugin' }
  | { readonly kind: 'log' }
  | { readonly kind: 'help' }
  | { readonly kind: 'settings' }
  | { readonly kind: 'paramsettings'; readonly page?: PageId }
  | { readonly kind: 'selfhelp' }
  | { readonly kind: 'lcc' }
  | { readonly kind: 'gp' }
  | undefined

type PlaceMode = { readonly kind: 'soe' | 'tabstop'; readonly sessionId: string }

const AIRLINES: readonly [string, string][] = [
  ['CA', '中国国际航空'], ['MU', '中国东方航空'], ['CZ', '中国南方航空'], ['HU', '海南航空'],
  ['HO', '吉祥航空'], ['9C', '春秋航空'], ['ZH', '深圳航空'], ['3U', '四川航空'],
  ['MF', '厦门航空'], ['SC', '山东航空'], ['GS', '天津航空'], ['JD', '首都航空'],
  ['KN', '中国联合航空'], ['FM', '上海航空'],
]

function loadView(): ViewFlags {
  try {
    const raw = localStorage.getItem(VIEW_KEY)
    if (!raw) return DEFAULT_VIEW
    const parsed = JSON.parse(raw) as Partial<ViewFlags>
    return {
      toolbar: parsed.toolbar !== false,
      info: parsed.info === true,
      messages: parsed.messages === true,
    }
  } catch { return DEFAULT_VIEW }
}

function loadParams(): SystemParams {
  try {
    const raw = localStorage.getItem(PARAMS_KEY)
    if (!raw) return DEFAULT_SYSPARAMS
    const parsed = JSON.parse(raw) as Partial<SystemParams>
    return {
      workNo: typeof parsed.workNo === 'string' ? parsed.workNo : '',
      terminalNo: typeof parsed.terminalNo === 'string' ? parsed.terminalNo : '',
      department: typeof parsed.department === 'string' ? parsed.department : '',
      city: typeof parsed.city === 'string' ? parsed.city : DEFAULT_SYSPARAMS.city,
      printer: typeof parsed.printer === 'string' ? parsed.printer : '',
    }
  } catch { return DEFAULT_SYSPARAMS }
}

function statusLabel(status: EtermStatus): string {
  const map: Record<EtermStatus, string> = {
    idle: '未连接', connecting: '连接中', connected: '已连接', reconnecting: '重连中', closed: '已断开', error: '错误',
  }
  return map[status] ?? status
}

export interface SkyTermPanelProps {
  readonly client: SkyTermClient
  readonly t: (key: string) => string
  readonly useTheme: SnapshotSelectorHook<ThemeSnapshot>
  readonly onExit?: () => void
  /** 打开 DSH 系统设置 → SkyTerm 设置页并定位到对应参数页；不可用时返回 false。 */
  readonly onOpenSettings?: (page: string) => boolean
}

export function SkyTermPanel({ client, t, useTheme, onExit, onOpenSettings }: SkyTermPanelProps): ReactElement {
  const [cfg, setCfg] = useState<SkyTermConfigState>(DEFAULT_CONFIG)
  const [params, setParams] = useState<ParamSettings>(() => loadParamSettings())
  const [state, setState] = useState<SkyTermClientState>(client.getState())
  const [skin, setSkin] = useState<SkinMode>('eterm-light')
  const [layout, setLayout] = useState<Layout>('tabs')
  const [view, setView] = useState<ViewFlags>(loadView)
  const [infoTab, setInfoTab] = useState<InfoTab>('航空公司')
  const [dialog, setDialog] = useState<DialogState>(undefined)
  const [clearKey, setClearKey] = useState(0)
  const [cursor, setCursor] = useState({ row: 1, col: 1 })
  const [overwrite, setOverwrite] = useState(false)
  const [sysParams, setSysParams] = useState<SystemParams>(loadParams)
  const [showTech, setShowTech] = useState(false)
  const [placeMode, setPlaceMode] = useState<PlaceMode | undefined>(undefined)
  const [soe, setSoe] = useState<{ sessionId: string; row: number; col: number } | undefined>(undefined)
  const [tabStops, setTabStops] = useState<number[]>([])
  const [batchRunning, setBatchRunning] = useState(false)
  const [hostAudit, setHostAudit] = useState<readonly LogTableEntry[]>([])
  const [exitConfirm, setExitConfirm] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [printerInfo, setPrinterInfo] = useState<PrinterStatusInfo | undefined>(undefined)
  const [floatingPositions, setFloatingPositions] = useState<Record<string, { x: number; y: number; w: number; h: number }>>({})

  const autoStarted = useRef(false)
  const termApis = useRef(new Map<string, TerminalApi>())
  const batchTimer = useRef<number | undefined>(undefined)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const workspaceRef = useRef<HTMLDivElement>(null)
  const actionsRef = useRef({ newSession: () => {}, printActive: () => {} })
  const dialogRef = useRef<DialogState>(undefined)
  dialogRef.current = dialog

  const scheme = useTheme((s) => s.active.colorScheme)
  const theme = useMemo(() => resolveTheme(skin, scheme), [skin, scheme])
  const sessionThemes = useMemo(() => {
    const map: Record<string, SkyTermTheme> = {}
    for (const s of state.sessions) {
      const a = state.appearances[s.id]
      map[s.id] = a
        ? { ...theme, foreground: a.foreground, background: a.background, fontFamily: a.fontFamily || theme.fontFamily }
        : theme
    }
    return map
  }, [theme, state.appearances, state.sessions])

  const session = state.sessions.find((s) => s.id === state.activeId)
  const connected = session?.status === 'connected'
  const busy = session !== undefined && (connected || session.status === 'connecting' || session.status === 'reconnecting')

  // —— 初始化：订阅客户端状态、拉配置、默认离线模式自动开一个会话 ——
  useEffect(() => {
    const unsubscribe = client.subscribe(setState)
    const unsubscribeConfig = client.subscribeConfig((c) => { setCfg(c); setSkin(c.skin) })
    let cancelled = false
    void client.refreshConfig().then((c) => {
      if (cancelled) return
      setCfg(c)
      setSkin(c.skin)
      if (c.defaultMode === 'offline' && !autoStarted.current && client.getState().sessions.length === 0) {
        autoStarted.current = true
        void client.connect({ mode: 'offline', cols: c.cols, rows: c.rows })
      }
    })
    return () => { cancelled = true; unsubscribe(); unsubscribeConfig() }
  }, [client])

  // 设置页保存后刷新本面板读取的参数（键盘、批处理、外观、历史屏幕数、封口与打印机监控）。
  useEffect(() => {
    const refresh = (): void => setParams(loadParamSettings())
    window.addEventListener(PARAMS_CHANGED_EVENT, refresh)
    return () => window.removeEventListener(PARAMS_CHANGED_EVENT, refresh)
  }, [])

  // 设置页的「发送」按钮：把批处理指令送入当前活跃终端（走内联提交，界面与手动输入一致）。
  useEffect(() => {
    const onRun = (event: Event): void => {
      const content = (event as CustomEvent<{ content?: string }>).detail?.content?.trim() ?? ''
      const target = client.getActive()
      if (!content || !target || target.status !== 'connected') return
      event.preventDefault()
      const api = termApis.current.get(target.id)
      if (api) api.submitText(content)
      else void client.send(target.id, content)
    }
    window.addEventListener(BATCH_RUN_EVENT, onRun)
    return () => window.removeEventListener(BATCH_RUN_EVENT, onRun)
  }, [client])

  // 卸载 / 切换面板时停止批处理定时器。
  useEffect(() => () => {
    if (batchTimer.current !== undefined) window.clearTimeout(batchTimer.current)
  }, [])

  // Esc 取消放置。
  useEffect(() => {
    if (!placeMode) return
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setPlaceMode(undefined)
        client.log('已取消放置', 'info')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [placeMode, client])

  // 点击历史弹层外部时关闭。
  useEffect(() => {
    if (!historyOpen) return
    const onDown = (event: MouseEvent): void => {
      const target = event.target as HTMLElement | null
      if (!target?.closest('.skyterm-history, .skyterm-history-btn')) setHistoryOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [historyOpen])

  // 打印机真实状态检测：进入面板时探测一次，此后每 60 秒刷新。
  useEffect(() => {
    let cancelled = false
    const refresh = (): void => {
      void client.detectPrinters().then((info) => {
        if (cancelled) return
        setPrinterInfo(info ?? {
          detected: false, systemPrinter: null, localStatus: '未知', port: '未知', type: '未知',
          detail: '宿主未返回打印机检测结果', checkedAt: Date.now(),
        })
      })
    }
    refresh()
    if (!params.general.monitorPrinter) return () => { cancelled = true }
    const timer = window.setInterval(refresh, 60_000)
    return () => { cancelled = true; window.clearInterval(timer) }
  }, [client, params.general.monitorPrinter])

  /** 对话框/菜单关闭后把键盘焦点还给黑屏终端（未连接时除外）。 */
  const restoreTerminalFocus = useCallback((): void => {
    window.setTimeout(() => {
      if (dialogRef.current !== undefined) return
      const active = client.getActive()
      if (!active || active.status !== 'connected') return
      termApis.current.get(active.id)?.focus()
    }, 30)
  }, [client])

  useEffect(() => {
    if (dialog === undefined) restoreTerminalFocus()
  }, [dialog, restoreTerminalFocus])

  // —— 基础动作 ——
  const log = useCallback((text: string, level: 'info' | 'warn' | 'error' = 'info') => {
    client.log(text, level)
  }, [client])

  const sendLine = useCallback((line: string): void => {
    const target = client.getActive()
    if (!target || target.status !== 'connected') {
      client.log('未连接：请先在黑屏终端中通过「网络 → 连接通信服务器」连接。', 'warn')
      return
    }
    const api = termApis.current.get(target.id)
    if (api) api.submitText(line)
    else void client.send(target.id, line)
  }, [client])

  const connectRequest = useCallback(async (request: ConnectionRequest): Promise<boolean> => {
    const c = client.getConfig()
    const params = loadParamSettings()
    const proxy = request.mode === 'online' && params.proxy.enabled && params.proxy.host.trim()
      ? {
          enabled: true, type: params.proxy.type, host: params.proxy.host.trim(), port: params.proxy.port,
          noAuth: params.proxy.noAuth, username: params.proxy.username, password: loadProxyPassword(),
        }
      : undefined
    const id = await client.connect({
      mode: request.mode, serverId: request.serverId, account: request.account,
      loginServer: request.loginServer, proxy,
      cols: c.cols, rows: c.rows,
    })
    return id !== undefined
  }, [client])

  const newSession = useCallback((): void => {
    const c = client.getConfig()
    const current = client.getActive()
    const mode = current?.mode ?? c.defaultMode
    if (mode === 'online') {
      setDialog({ kind: 'connection' })
      return
    }
    void client.connect({ mode: 'offline', cols: c.cols, rows: c.rows })
  }, [client])

  const disconnectActive = useCallback((): void => {
    const target = client.getActive()
    if (!target) { client.log('没有可断开的会话', 'warn'); return }
    void client.disconnect(target.id)
  }, [client])

  const printActive = useCallback((): void => {
    const target = client.getActive()
    if (!target) { client.log('没有可打印的会话', 'warn'); return }
    const plain = stripAnsi(target.output)
    if (plain.trim().length === 0) { client.log('当前会话暂无可打印内容', 'warn'); return }
    const ok = printText(plain)
    client.log(ok ? `已调用系统打印对话框：${target.title}（${plain.length} 字符）` : '无法创建打印任务', ok ? 'info' : 'error')
  }, [client])

  const previewPrint = useCallback((): void => {
    const target = client.getActive()
    setDialog({ kind: 'printPreview', text: stripAnsi(target?.output ?? '') })
  }, [client])

  const copySelection = useCallback(async (): Promise<void> => {
    const api = state.activeId ? termApis.current.get(state.activeId) : undefined
    if (!api) { client.log('没有当前会话，无法复制', 'warn'); return }
    const selection = api.getSelection()
    const input = api.getInputLine()
    const text = selection.length > 0 ? selection : input
    if (text.length === 0) { client.log('没有可复制的内容：请先在黑屏终端选择文本或输入指令', 'warn'); return }
    try {
      await navigator.clipboard.writeText(text)
      client.log(selection.length > 0 ? `已复制终端选区（${text.length} 字符）` : `已复制输入行（${text.length} 字符）`)
    } catch {
      client.log('复制失败：剪贴板不可用', 'error')
    }
  }, [client, state.activeId])

  const pasteClipboard = useCallback(async (): Promise<void> => {
    const api = state.activeId ? termApis.current.get(state.activeId) : undefined
    if (!api) { client.log('没有当前会话，无法粘贴', 'warn'); return }
    try {
      const text = (await navigator.clipboard.readText()).replace(/\r?\n/g, ' ')
      if (text.length === 0) { client.log('剪贴板为空', 'warn'); return }
      api.insertText(text)
      api.focus()
      client.log(`已粘贴 ${text.length} 个字符到黑屏输入行（按 Enter 发送）`)
    } catch {
      client.log('粘贴失败：剪贴板不可读或权限不足', 'warn')
    }
  }, [client, state.activeId])

  const undoEdit = useCallback(async (): Promise<void> => {
    const api = state.activeId ? termApis.current.get(state.activeId) : undefined
    if (!api?.undo()) client.log('没有可撤消的输入编辑', 'warn')
  }, [client, state.activeId])

  const redoEdit = useCallback(async (): Promise<void> => {
    const api = state.activeId ? termApis.current.get(state.activeId) : undefined
    if (!api?.redo()) client.log('没有可恢复的输入编辑', 'warn')
  }, [client, state.activeId])

  const sendMail = useCallback((): void => {
    const target = client.getActive()
    const body = stripAnsi(target?.output ?? '').slice(-6000)
    const subject = `SkyTerm 屏幕 - ${target?.title ?? '无会话'}`
    const href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    const a = document.createElement('a')
    a.href = href
    a.style.display = 'none'
    document.body.appendChild(a)
    a.click()
    a.remove()
    client.log('已调用本机邮件客户端', 'info')
  }, [client])

  const toggleView = useCallback((key: keyof ViewFlags): void => {
    setView((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      try { localStorage.setItem(VIEW_KEY, JSON.stringify(next)) } catch { /* ignore */ }
      return next
    })
  }, [])

  const insertText = useCallback((text: string): void => {
    const activeId = client.getState().activeId
    const api = activeId ? termApis.current.get(activeId) : undefined
    if (!api) { client.log('没有当前会话，无法插入到黑屏输入行', 'warn'); return }
    api.insertText(text)
    client.log(`已填入黑屏输入行：${text}（按 Enter 发送）`)
  }, [client])

  const updateSkin = useCallback((next: SkinMode): void => {
    setSkin(next)
    void client.saveConfig({ skin: next }).then(setCfg)
  }, [client])

  // —— 设置菜单动作 ——
  const startPlace = useCallback((kind: 'soe' | 'tabstop'): void => {
    const target = client.getActive()
    if (!target || target.status !== 'connected') { client.log('请先连接后再放置标记', 'warn'); return }
    setPlaceMode({ kind, sessionId: target.id })
    client.log(kind === 'soe' ? '放置 SOE：请在终端画面中点击目标位置（Esc 取消）' : '放置 TAB STOP：请在终端画面中点击目标列（Esc 取消）')
  }, [client])

  const onGridClick = useCallback((sessionId: string, row: number, col: number): void => {
    if (!placeMode || placeMode.sessionId !== sessionId) return
    if (placeMode.kind === 'soe') {
      setSoe({ sessionId, row, col })
      client.log(`SOE 已放置：行 ${row} 列 ${col}（${sessionId.slice(0, 8)}）`)
    } else {
      setTabStops((prev) => [...new Set([...prev, col])].sort((a, b) => a - b))
      client.log(`TAB STOP 已放置：行 ${row} 列 ${col}，指令输入 Tab 将停靠到第 ${col} 列`)
    }
    setPlaceMode(undefined)
  }, [placeMode, client])

  const saveSysParams = useCallback((params: SystemParams): void => {
    setSysParams(params)
    try { localStorage.setItem(PARAMS_KEY, JSON.stringify(params)) } catch { /* ignore */ }
    client.log('系统参数已保存到本机')
  }, [client])

  const exportParams = useCallback((): void => {
    downloadJson('skyterm-params.json', { version: 1, exportedAt: new Date().toISOString(), params: sysParams })
    client.log('已导出系统参数 skyterm-params.json')
  }, [sysParams, client])

  const importParamsFile = useCallback(async (file: File): Promise<void> => {
    try {
      const text = await file.text()
      const parsed = JSON.parse(text) as { params?: Partial<SystemParams> } | Partial<SystemParams>
      const source = (parsed as { params?: Partial<SystemParams> }).params ?? parsed as Partial<SystemParams>
      const merged: SystemParams = {
        workNo: typeof source.workNo === 'string' ? source.workNo : '',
        terminalNo: typeof source.terminalNo === 'string' ? source.terminalNo : '',
        department: typeof source.department === 'string' ? source.department : '',
        city: typeof source.city === 'string' ? source.city : '',
        printer: typeof source.printer === 'string' ? source.printer : '',
      }
      saveSysParams(merged)
      client.log(`已导入系统参数：${file.name}`)
    } catch {
      client.log('导入系统参数失败：文件不是有效的 JSON', 'error')
    }
  }, [saveSysParams, client])

  const startBatch = useCallback((lines: readonly string[], intervalMs: number): void => {
    const target = client.getActive()
    if (!target || target.status !== 'connected') { client.log('批处理需要当前会话已连接', 'warn'); return }
    if (lines.length === 0) return
    if (batchTimer.current !== undefined) window.clearTimeout(batchTimer.current)
    setBatchRunning(true)
    client.log(`批处理开始：${lines.length} 条指令，间隔 ${intervalMs} ms`)
    let index = 0
    const step = (): void => {
      if (index >= lines.length) {
        setBatchRunning(false)
        batchTimer.current = undefined
        client.log('批处理完成')
        return
      }
      const line = lines[index++]!
      const api = termApis.current.get(target.id)
      if (api) api.submitText(line)
      else void client.send(target.id, line)
      batchTimer.current = window.setTimeout(step, intervalMs)
    }
    step()
  }, [client])

  const stopBatch = useCallback((): void => {
    if (batchTimer.current !== undefined) {
      window.clearTimeout(batchTimer.current)
      batchTimer.current = undefined
    }
    if (batchRunning) {
      setBatchRunning(false)
      client.log('批处理已停止', 'warn')
    }
  }, [client, batchRunning])

  /** 批处理快捷键：立即把该项指令提交到当前会话。 */
  const runBatchBinding = useCallback((binding: BatchBinding): void => {
    const content = binding.content.trim()
    if (!content) { client.log(`批处理「${binding.name || binding.key}」尚未填写指令内容`, 'warn'); return }
    const target = client.getActive()
    if (!target || target.status !== 'connected') { client.log('批处理需要当前会话已连接', 'warn'); return }
    const api = termApis.current.get(target.id)
    if (api) api.submitText(content)
    else void client.send(target.id, content)
    client.log(`批处理「${binding.name || binding.key}」：${content}`)
  }, [client])

  // —— 退出：关闭全部会话并返回 DSH 会话视图 ——
  const exitAll = useCallback(async (): Promise<void> => {
    for (const s of client.getState().sessions) await client.closeSession(s.id)
    onExit?.()
  }, [client, onExit])

  // —— Log 窗口：合并宿主审计日志与客户端日志 ——
  const refreshAudit = useCallback(async (): Promise<void> => {
    const entries = await client.fetchAudit()
    const mapped: LogTableEntry[] = entries.map((entry) => {
      const ts = typeof entry.ts === 'number' ? entry.ts : Date.now()
      const event = typeof entry.event === 'string' ? entry.event : 'event'
      const detail = typeof entry.detail === 'string' ? entry.detail : ''
      const account = typeof entry.account === 'string' && entry.account ? ` · ${entry.account}` : ''
      const mode = typeof entry.mode === 'string' ? `[${entry.mode}] ` : ''
      return { ts, source: 'host', level: event === 'deny' ? 'error' : 'info', text: `${mode}${event}: ${detail}${account}` }
    })
    setHostAudit(mapped)
  }, [client])

  const openLog = useCallback((): void => {
    setDialog({ kind: 'log' })
    void refreshAudit()
  }, [refreshAudit])

  const openDialog = useCallback((kind: DialogState): void => { setDialog(kind) }, [])

  // —— 快捷键 Ctrl+N / Ctrl+P / Esc 退出确认 ——
  actionsRef.current = { newSession, printActive }
  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return
      const key = event.key.toLowerCase()
      if (key === 'n') { event.preventDefault(); actionsRef.current.newSession() }
      else if (key === 'p') { event.preventDefault(); actionsRef.current.printActive() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const cutSelection = useCallback(async (): Promise<void> => {
    const api = state.activeId ? termApis.current.get(state.activeId) : undefined
    if (!api) { client.log('没有当前会话，无法剪切', 'warn'); return }
    const selection = api.getSelection()
    const text = selection.length > 0 ? selection : api.getInputLine()
    if (text.length === 0) { client.log('没有可剪切的内容：请先在黑屏输入指令或选择文本', 'warn'); return }
    try {
      await navigator.clipboard.writeText(text)
      if (selection.length > 0) api.clearSelection()
      else api.setInputLine('')
      client.log(`已剪切 ${text.length} 个字符到剪贴板`)
    } catch {
      client.log('剪切失败：剪贴板不可用', 'warn')
    }
  }, [client, state.activeId])

  /** XMIT：发送黑屏终端当前输入行。 */
  const xmitCurrent = useCallback((): void => {
    const target = client.getActive()
    if (!target || target.status !== 'connected') { client.log('未连接，无法传送（XMIT）', 'warn'); return }
    termApis.current.get(target.id)?.xmit()
  }, [client])

  // 批处理设定页「传送」按钮：把内容按行发送到当前会话（忽略 SOE / Tab Stop 标记）。
  useEffect(() => {
    const onSend = (event: Event): void => {
      const raw = String((event as CustomEvent<string>).detail ?? '')
      const lines = raw.split(/\r?\n/).map((line) => line.replace(/\[SOE\]|\[Tab Stop\]/g, '').trim()).filter((line) => line.length > 0)
      for (const line of lines) sendLine(line)
    }
    window.addEventListener('skyterm-send-line', onSend as EventListener)
    return () => window.removeEventListener('skyterm-send-line', onSend as EventListener)
  }, [sendLine])

  /** 封口回调：受「参数设置 → 全局参数配置 → 封口回调」开关控制，向当前会话发送封口指令 @。 */
  const handleSeal = useCallback((): void => {
    const prefs = loadParamSettings()
    if (!prefs.general.sealCallback) { client.log('封口回调未启用：请在「参数设置 → 全局参数配置」勾选「封口回调」', 'warn'); return }
    const target = client.getActive()
    if (!target || target.status !== 'connected') { client.log('未连接，无法执行封口回调', 'warn'); return }
    const api = termApis.current.get(target.id)
    if (api) api.submitText('@')
    else void client.send(target.id, '@')
    client.log('封口回调：已向当前会话发送封口指令 @')
  }, [client])

  // —— 工具栏动作分发（23 个按钮） ——
  const onToolbar = useCallback((action: ToolbarAction): void => {
    switch (action) {
      case 'build': setDialog({ kind: 'connection' }); break
      case 'disconnect': disconnectActive(); break
      case 'sysparams':
        if (!onOpenSettings?.('connection')) setDialog({ kind: 'paramsettings', page: 'connection' })
        break
      case 'batch':
        if (!onOpenSettings?.('keys')) setDialog({ kind: 'paramsettings', page: 'keys' })
        break
      case 'fontcolor':
        if (!session) client.log('没有当前会话，无法设置字体颜色', 'warn')
        else if (!onOpenSettings?.('appearance')) setDialog({ kind: 'paramsettings', page: 'appearance' })
        break
      case 'seal': handleSeal(); break
      case 'soe': startPlace('soe'); break
      case 'tabstop': startPlace('tabstop'); break
      case 'xmit': xmitCurrent(); break
      case 'cut': void cutSelection(); break
      case 'copy': void copySelection(); break
      case 'paste': void pasteClipboard(); break
      case 'print': printActive(); break
      case 'email': sendMail(); break
      case 'notepad': setDialog({ kind: 'notepad' }); break
      case 'calc': setDialog({ kind: 'calculator' }); break
      case 'calendar': setDialog({ kind: 'calendar' }); break
      case 'hotel':
        setInfoTab('酒店')
        if (!view.info) toggleView('info')
        break
      case 'newwindow': newSession(); break
      case 'help': setDialog({ kind: 'selfhelp' }); break
      case 'lcc': setDialog({ kind: 'lcc' }); break
      case 'gp': setDialog({ kind: 'gp' }); break
      case 'printer3in1': setDialog({ kind: 'plugin' }); break
    }
  }, [newSession, printActive, disconnectActive, copySelection, pasteClipboard, sendMail, startPlace, xmitCurrent, cutSelection, session, client, toggleView, view.info, handleSeal, onOpenSettings])

  // —— 菜单定义 ——
  const menus: MenuDef[] = [
    {
      id: 'file', label: '文件(F)', items: [
        { id: 'print', label: '打印(P)...', shortcut: 'Ctrl+P', onSelect: printActive },
        { id: 'printPreview', label: 'WINDOWS 打印预览(V)', onSelect: previewPrint },
        { id: 'printSetup', label: 'WINDOWS 打印设置(R)', onSelect: () => { client.log('打印设置请在系统打印对话框中调整'); printActive() } },
        null,
        { id: 'exit', label: '退出(X)', onSelect: () => { setExitConfirm(true) } },
      ],
    },
    {
      id: 'edit', label: '编辑(E)', items: [
        { id: 'cut', label: '剪切(T)', shortcut: 'Ctrl+X', onSelect: () => { void cutSelection() } },
        { id: 'copy', label: '复制(C)', shortcut: 'Ctrl+C', onSelect: () => { void copySelection() } },
        { id: 'paste', label: '粘贴(P)', shortcut: 'Ctrl+V', onSelect: () => { void pasteClipboard() } },
        null,
        { id: 'undo', label: '撤消(Z)', shortcut: 'Ctrl+Z', onSelect: () => { void undoEdit() } },
        { id: 'redo', label: '恢复(Y)', shortcut: 'Ctrl+Y', onSelect: () => { void redoEdit() } },
      ],
    },
    {
      id: 'network', label: '网络', items: [
        { id: 'connect', label: '连接通信服务器(C)', onSelect: () => setDialog({ kind: 'connection' }) },
        { id: 'disconnect', label: '断开连接(D)', disabled: !connected, onSelect: disconnectActive },
        null,
        { id: 'closeSession', label: '关闭当前会话窗口', disabled: session === undefined, onSelect: () => { if (session) void client.closeSession(session.id) } },
      ],
    },
    {
      id: 'view', label: '查看(V)', items: [
        { id: 'toolbar', label: '工具栏(T)', checked: view.toolbar, onSelect: () => toggleView('toolbar') },
        { id: 'info', label: '信息栏(I)', checked: view.info, onSelect: () => toggleView('info') },
        { id: 'messages', label: '消息栏(M)', checked: view.messages, onSelect: () => toggleView('messages') },
      ],
    },
    {
      id: 'settings', label: '设置', items: [
        { id: 'paramsettings', label: '参数设置…', onSelect: () => { if (!onOpenSettings?.('connection')) setDialog({ kind: 'paramsettings', page: 'connection' }) } },
        null,
        { id: 'soe', label: '放置SOE(S)', onSelect: () => startPlace('soe') },
        { id: 'tabstop', label: '放置TAB STOP(T)', onSelect: () => startPlace('tabstop') },
        { id: 'xmit', label: 'XMIT(X)', onSelect: () => xmitCurrent() },
        { id: 'sysparams', label: '放置系统参数(M)', onSelect: () => setDialog({ kind: 'params' }) },
        { id: 'export', label: '导出系统参数', onSelect: exportParams },
        { id: 'import', label: '导入系统参数', onSelect: () => fileInputRef.current?.click() },
        null,
        { id: 'batch', label: '运行批处理(R)...', onSelect: () => setDialog({ kind: 'batch' }) },
        { id: 'stopbatch', label: '停止批处理(P)', disabled: !batchRunning, onSelect: stopBatch },
      ],
    },
    {
      id: 'tools', label: '工具(T)', items: [
        { id: 'names', label: '批量导入姓名(B)', onSelect: () => setDialog({ kind: 'names' }) },
        { id: 'mail', label: '发送电子邮件(S)', onSelect: sendMail },
        { id: 'notepad', label: '记事本(N)', onSelect: () => setDialog({ kind: 'notepad' }) },
        { id: 'calc', label: '计算器(C)', onSelect: () => setDialog({ kind: 'calculator' }) },
        { id: 'calendar', label: '日历(D)', onSelect: () => setDialog({ kind: 'calendar' }) },
      ],
    },
    {
      id: 'window', label: '窗口(W)', items: [
        { id: 'new', label: '新建窗口(N)', shortcut: 'Ctrl+N', onSelect: newSession },
        { id: 'cascade', label: '层叠(C)', checked: layout === 'cascade', onSelect: () => setLayout('cascade') },
        { id: 'tile', label: '平铺(T)', checked: layout === 'tile', onSelect: () => setLayout('tile') },
        { id: 'icons', label: '排列图标(A)', checked: layout === 'tabs', onSelect: () => setLayout('tabs') },
        ...(state.sessions.length > 0 ? [null] : []),
        ...state.sessions.map((s, index) => ({
          id: `session-${s.id}`,
          label: `${index + 1} ${s.title} · ${s.mode === 'offline' ? '离线' : (s.serverName ?? '在线')}${s.status === 'connected' ? ' ●' : s.status === 'closed' ? ' ○' : ''}`,
          checked: s.id === state.activeId,
          onSelect: () => client.setActive(s.id),
        })),
      ],
    },
    {
      id: 'help', label: '帮助(H)', items: [
        { id: 'selfhelp', label: '自助培训（帮助中心）', onSelect: () => setDialog({ kind: 'selfhelp' }) },
        { id: 'topics', label: '帮助主题(H)', onSelect: () => setDialog({ kind: 'help' }) },
        { id: 'wizard', label: '显示 SkyTerm 向导(W)...', onSelect: () => setDialog({ kind: 'wizard' }) },
        { id: 'tech', label: '标题显示技术参数', checked: showTech, onSelect: () => setShowTech((v) => !v) },
        { id: 'log', label: '显示Log窗口', onSelect: openLog },
        null,
        { id: 'about', label: '关于 SkyTerm(A)...', onSelect: () => setDialog({ kind: 'about' }) },
      ],
    },
  ]

  // —— 标题栏文本 ——
  const serverProfile = session?.serverId ? cfg.servers.find((s) => s.id === session.serverId) : undefined
  const titleHost = !session ? '未连接' : session.mode === 'offline' ? '离线模拟器' : `${serverProfile?.host ?? session.serverName ?? '在线主机'}:${serverProfile?.port ?? ''}`
  const titleText = `(口令版) - ${session?.system ? `[${session.system}] ` : ''}${titleHost}${session?.account ? ` (用户名: ${session.account})` : ''}${session ? ` - [${session.title}]` : ''}`
  const techText = session
    ? ` · ${cfg.cols}×${cfg.rows} · ${session.mode} · ${session.status} · ${session.id.slice(0, 8)}`
    : ` · ${cfg.cols}×${cfg.rows}`
  const lastLogs = state.logs.slice(-2)
  const logEntries: LogTableEntry[] = [
    ...state.logs.map((entry): LogTableEntry => ({ ts: entry.ts, source: 'client', level: entry.level, text: entry.text })),
    ...hostAudit,
  ].sort((a, b) => a.ts - b.ts)

  /** 浮动窗口（窗口 → 层叠）拖动：按住子窗口标题栏可随意移动，限制在工作区内。 */
  const startFloatDrag = useCallback((event: ReactMouseEvent<HTMLDivElement>, sessionId: string): void => {
    if (event.button !== 0) return
    if ((event.target as HTMLElement).closest('button')) return
    const workspace = workspaceRef.current
    const pane = event.currentTarget.parentElement as HTMLElement | null
    if (!workspace || !pane) return
    event.preventDefault()
    client.setActive(sessionId)
    const wsRect = workspace.getBoundingClientRect()
    const paneRect = pane.getBoundingClientRect()
    const startX = event.clientX
    const startY = event.clientY
    const originLeft = paneRect.left - wsRect.left
    const originTop = paneRect.top - wsRect.top
    const width = paneRect.width
    const height = paneRect.height
    const maxLeft = Math.max(0, wsRect.width - width)
    const maxTop = Math.max(0, wsRect.height - 36)
    const onMove = (ev: MouseEvent): void => {
      const nx = Math.min(Math.max(0, originLeft + ev.clientX - startX), maxLeft)
      const ny = Math.min(Math.max(0, originTop + ev.clientY - startY), maxTop)
      setFloatingPositions((prev) => ({ ...prev, [sessionId]: { x: nx, y: ny, w: width, h: height } }))
    }
    const onUp = (): void => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      document.body.style.userSelect = ''
      document.body.style.cursor = ''
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    document.body.style.userSelect = 'none'
    document.body.style.cursor = 'grabbing'
  }, [client])

  // —— 渲染终端窗格 ——
  const renderPane = (s: SessionRecord, index: number, standalone: boolean): ReactElement => {
    const isActive = s.id === state.activeId
    const paneTheme = sessionThemes[s.id] ?? theme
    const floating = layout === 'cascade' && !standalone
    let paneStyle: CSSProperties | undefined
    if (floating) {
      const wsRect = workspaceRef.current?.getBoundingClientRect()
      const workspaceW = wsRect?.width || 1000
      const workspaceH = wsRect?.height || 560
      const saved = floatingPositions[s.id]
      const w = saved?.w ?? Math.min(760, Math.max(420, Math.round(workspaceW * 0.72)))
      const h = saved?.h ?? Math.min(560, Math.max(260, Math.round(workspaceH * 0.72)))
      const x = saved?.x ?? Math.min(20 + index * 40, Math.max(0, workspaceW - w))
      const y = saved?.y ?? Math.min(14 + index * 30, Math.max(0, workspaceH - 36))
      paneStyle = { position: 'absolute', left: x, top: y, width: w, height: h, zIndex: isActive ? 100 + index : index + 1 }
    }
    return (
      <div
        key={s.id}
        className={`skyterm-pane${isActive ? ' skyterm-pane-active' : ''}${floating ? ' skyterm-pane-floating' : ''}`}
        style={paneStyle}
        onMouseDown={() => {
          if (!isActive) client.setActive(s.id)
          window.setTimeout(() => { termApis.current.get(s.id)?.focus() }, 30)
        }}
      >
        {!standalone ? (
          <div
            className="skyterm-pane-head"
            title={floating ? '按住拖动移动窗口' : undefined}
            onMouseDown={floating ? (event) => startFloatDrag(event, s.id) : undefined}
          >
            <span className="skyterm-pane-dot" data-status={s.status} />
            <span className="skyterm-pane-title">{index + 1} {s.title}</span>
            <span className="skyterm-pane-status">{statusLabel(s.status)}</span>
            <button type="button" className="skyterm-pane-close" aria-label={`关闭 ${s.title}`} onClick={(e) => { e.stopPropagation(); void client.closeSession(s.id) }}>×</button>
          </div>
        ) : null}
        <div className="skyterm-canvas-wrap" style={{ background: paneTheme.background }}>
          <TerminalCanvas
            output={s.output}
            theme={paneTheme}
            fontSize={state.appearances[s.id]?.fontSize ?? cfg.fontSize}
            cols={cfg.cols}
            rows={cfg.rows}
            scrollback={Math.max(100, Math.min(200_000, params.general.maxHistoryScreens * cfg.rows))}
            keymap={params.keys}
            batch={params.batch.bindings}
            onBatchRun={runBatchBinding}
            sessionId={s.id}
            clearKey={isActive ? clearKey : undefined}
            interactive={isActive && s.status === 'connected'}
            tabStops={tabStops}
            onSubmit={(line) => { void client.send(s.id, line) }}
            onCursor={isActive ? (row, col) => setCursor({ row, col }) : undefined}
            onOverwriteChange={isActive ? setOverwrite : undefined}
            onApi={(api) => {
              if (api) termApis.current.set(s.id, api)
              else termApis.current.delete(s.id)
            }}
            onGridClick={placeMode?.sessionId === s.id ? (row, col) => onGridClick(s.id, row, col) : undefined}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="skyterm-panel" data-skin={skin}>
      {/* 标题栏 */}
      <div className="skyterm-titlebar">
        <div className="skyterm-brand">
          <span className="skyterm-brand-mark" aria-hidden="true">&gt;_</span>
          <span className="skyterm-brand-name">SkyTerm</span>
        </div>
        <span className="skyterm-titletext">{titleText}{showTech ? techText : ''}</span>
        <span className="skyterm-spacer" />
        <select
          className="skyterm-select skyterm-titlebar-select"
          value={skin}
          onChange={(e) => updateSkin(e.target.value as SkinMode)}
          aria-label="终端皮肤"
        >
          {SKINS.map((s) => <option key={s} value={s}>{SKIN_LABELS[s]}</option>)}
        </select>
      </div>

      {/* 菜单栏 */}
      <MenuBar menus={menus} onAfterAction={restoreTerminalFocus} />

      {/* 工具栏 */}
      {view.toolbar ? <Toolbar connected={connected} hasSession={session !== undefined} onAction={(action) => { onToolbar(action); restoreTerminalFocus() }} /> : null}

      {/* 会话标签 */}
      {state.sessions.length > 0 ? (
        <div className="skyterm-tabs" role="tablist" aria-label="会话窗口">
          {state.sessions.map((s, index) => (
            <div
              key={s.id}
              role="tab"
              aria-selected={s.id === state.activeId}
              className="skyterm-tab"
              data-active={s.id === state.activeId}
              onClick={() => client.setActive(s.id)}
            >
              <span className="skyterm-tab-dot" data-status={s.status} />
              <span className="skyterm-tab-label">{index + 1} {s.title}</span>
              <button
                type="button"
                className="skyterm-tab-close"
                aria-label={`关闭 ${s.title}`}
                onClick={(e) => { e.stopPropagation(); void client.closeSession(s.id) }}
              >×</button>
            </div>
          ))}
          <button type="button" className="skyterm-tab-add" title="新建窗口 (Ctrl+N)" aria-label="新建窗口" onClick={newSession}>＋</button>
        </div>
      ) : null}

      {/* 工作区：终端 + 可选信息栏 */}
      <div className="skyterm-workspace-row">
        <div
          ref={workspaceRef}
          className={`skyterm-workspace${layout !== 'tabs' && state.sessions.length > 0 ? ' skyterm-workspace-multi' : ''}`}
          data-layout={layout}
          onMouseDown={(event) => { if (event.target === event.currentTarget) restoreTerminalFocus() }}
        >
          {state.sessions.length === 0 ? (
            <div className="skyterm-emptystate">
              <div className="skyterm-emptystate-mark" aria-hidden="true">&gt;_</div>
              <h2 className="skyterm-emptystate-title">SkyTerm · ETERM 终端工作台</h2>
              <p className="skyterm-emptystate-desc">离线练习即开即用，或连接已登记的远程主机办理在线业务。</p>
              <div className="skyterm-emptystate-actions">
                <button type="button" className="skyterm-btn skyterm-btn-primary" onClick={() => { void client.connect({ mode: 'offline', cols: cfg.cols, rows: cfg.rows }) }}>开始离线练习</button>
                <button type="button" className="skyterm-btn" onClick={() => setDialog({ kind: 'connection' })}>连接通信服务器…</button>
                <button type="button" className="skyterm-btn" onClick={() => setDialog({ kind: 'wizard' })}>新手向导</button>
              </div>
            </div>
          ) : layout === 'tabs' && session ? (
            renderPane(session, state.sessions.findIndex((s) => s.id === session.id), true)
          ) : (
            state.sessions.map((s, index) => renderPane(s, index, false))
          )}
          {placeMode ? <div className="skyterm-place-banner">请在终端画面中点击放置 {placeMode.kind === 'soe' ? 'SOE' : 'TAB STOP'}（Esc 取消）</div> : null}
        </div>

        {view.info ? (
          <aside className="skyterm-infobar" aria-label="信息栏">
            <div className="skyterm-infobar-head">
              <div className="skyterm-infobar-tabs" role="tablist">
                {(['酒店', '租车', '航空公司'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={infoTab === tab}
                    className="skyterm-infobar-tab"
                    data-active={infoTab === tab}
                    onClick={() => setInfoTab(tab)}
                  >{tab}</button>
                ))}
              </div>
              <button type="button" className="skyterm-iconbtn" aria-label="关闭信息栏" onClick={() => toggleView('info')}>×</button>
            </div>
            <div className="skyterm-infobar-body">
              {infoTab === '航空公司' ? (
                <>
                  <div className="skyterm-infobar-hint">点击航司行插入 <code>CO:代码</code> 查询指令</div>
                  {AIRLINES.map(([code, name]) => (
                    <button key={code} type="button" className="skyterm-airline" onClick={() => insertText(`CO:${code}`)}>
                      <span className="skyterm-airline-code">{code}</span><span>{name}</span>
                    </button>
                  ))}
                </>
              ) : (
                <div className="skyterm-empty skyterm-infobar-empty">
                  {infoTab}信息源未接入。<br />eTerm 的{infoTab}内容由第三方订阅提供，SkyTerm 当前版本不包含该数据源。
                </div>
              )}
            </div>
          </aside>
        ) : null}
      </div>

      {/* 消息栏 */}
      {view.messages ? (
        <div className="skyterm-messagebar" aria-label="消息栏">
          {lastLogs.length === 0 ? <span className="skyterm-messagebar-empty">消息栏：暂无消息</span> : lastLogs.map((entry, idx) => (
            <div key={`${entry.ts}-${idx}`} className="skyterm-messagebar-line" data-level={entry.level}>
              <span className="skyterm-messagebar-time">{new Date(entry.ts).toLocaleTimeString('zh-CN', { hour12: false })}</span>
              <span>{entry.text}</span>
            </div>
          ))}
        </div>
      ) : null}

      {/* 快捷指令 chips */}
      <div className="skyterm-quick">
        <span className="skyterm-quick-label">{session?.mode === 'online' ? '常用指令' : '离线练习'}</span>
        {(session?.mode === 'online'
          ? ['AV:PEKSHA/27DEC', 'RT:H3K2LM', 'DETR:TN/999-1234567890', 'SY:CA123/27DEC', 'PD:ALL']
          : ['AV:PEKSHA/27DEC', 'RT:H3K2LM', 'PAT:A*CNY', 'SY:CA123/27DEC', 'PD:ALL']
        ).map((command) => (
          <button
            key={command}
            type="button"
            className="skyterm-chip"
            title={`填入黑屏输入行：${command}（按 Enter 发送）`}
            disabled={!connected}
            onClick={() => {
              const api = state.activeId ? termApis.current.get(state.activeId) : undefined
              if (api) {
                api.setInputLine(command)
                client.log(`已填入黑屏输入行：${command}（按 Enter 发送）`)
              }
            }}
          >{command}</button>
        ))}
        <span className="skyterm-spacer" />
        <button
          type="button"
          className="skyterm-chip skyterm-history-btn"
          title="历史指令：点击回填到终端输入行（终端内 ↑↓ 也可翻阅）"
          onClick={() => setHistoryOpen((v) => !v)}
        >历史 ▾</button>
        <button type="button" className="skyterm-chip skyterm-chip-ghost" title="清屏" onClick={() => setClearKey((k) => k + 1)}>清屏</button>
        {historyOpen ? (
          <div className="skyterm-history" role="menu" aria-label="历史指令">
            <div className="skyterm-history-head">历史指令 · 点击回填到终端输入行</div>
            {loadHistory().slice(0, 30).length === 0 ? (
              <div className="skyterm-history-empty">暂无历史。在终端输入指令后回车即可记录。</div>
            ) : loadHistory().slice(0, 30).map((item, idx) => (
              <button
                key={`${idx}-${item}`}
                type="button"
                role="menuitem"
                className="skyterm-history-item"
                onClick={() => {
                  const api = state.activeId ? termApis.current.get(state.activeId) : undefined
                  if (api) api.setInputLine(item)
                  setHistoryOpen(false)
                }}
              >{item}</button>
            ))}
          </div>
        ) : null}
      </div>

      {/* 状态栏（仿 eTerm 状态栏分段） */}
      <div className="skyterm-statusbar" role="status">
        <span className="skyterm-status-seg" title={printerInfo?.detail ?? '正在检测本机打印机'}>系统打印机 {printerInfo ? (printerInfo.systemPrinter ?? '未定义') : '检测中…'}</span>
        <span className="skyterm-status-seg">本地打印机状态:{printerInfo?.localStatus ?? '检测中…'}</span>
        <span className="skyterm-status-seg">本地打印机端口:{printerInfo?.port ?? '—'}</span>
        <span className="skyterm-status-seg">本地打印机类型:{printerInfo?.type ?? '—'}</span>
        <span className="skyterm-status-seg">{connected ? '键盘可用' : '键盘锁定'}</span>
        <span className="skyterm-status-seg">行: {session ? cursor.row : 0}</span>
        <span className="skyterm-status-seg">列: {session ? cursor.col : 0}</span>
        <span className="skyterm-status-seg">{overwrite ? '改写' : '插入'}</span>
        {soe && soe.sessionId === state.activeId ? <span className="skyterm-status-seg">SOE 行{soe.row} 列{soe.col}</span> : null}
        {tabStops.length > 0 ? <span className="skyterm-status-seg">TAB {tabStops.join(',')}</span> : null}
        <span className="skyterm-spacer" />
        <span className="skyterm-status-seg skyterm-status-conn" data-connected={connected}>
          {session ? (session.status === 'connected' ? (session.mode === 'online' ? '已连接服务器' : '已连接离线模拟器') : statusLabel(session.status)) : '未连接'}
        </span>
      </div>

      {/* 隐藏的文件选择（导入系统参数） */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) void importParamsFile(file)
          e.target.value = ''
        }}
      />

      {/* 对话框 */}
      {dialog?.kind === 'connection' ? (
        <ConnectionDialog
          initialMode={cfg.servers.length > 0 ? 'online' : cfg.defaultMode}
          servers={cfg.servers}
          onClose={() => setDialog(undefined)}
          onConnect={connectRequest}
        />
      ) : null}
      {dialog?.kind === 'printPreview' ? (
        <PrintPreviewDialog
          text={dialog.text}
          onClose={() => setDialog(undefined)}
          onPrint={() => { printText(dialog.text); setDialog(undefined) }}
        />
      ) : null}
      {dialog?.kind === 'notepad' ? <NotepadDialog onClose={() => setDialog(undefined)} /> : null}
      {dialog?.kind === 'calculator' ? <CalculatorDialog onClose={() => setDialog(undefined)} /> : null}
      {dialog?.kind === 'calendar' ? <CalendarDialog onClose={() => setDialog(undefined)} /> : null}
      {dialog?.kind === 'batch' ? (
        <BatchDialog running={batchRunning} onClose={() => setDialog(undefined)} onStart={startBatch} onStop={stopBatch} />
      ) : null}
      {dialog?.kind === 'names' ? (
        <NamesImportDialog onClose={() => setDialog(undefined)} onSend={(command) => { sendLine(command); setDialog(undefined) }} />
      ) : null}
      {dialog?.kind === 'params' ? (
        <SystemParamsDialog
          params={sysParams}
          onClose={() => setDialog(undefined)}
          onSave={saveSysParams}
          onInsert={insertText}
        />
      ) : null}
      {dialog?.kind === 'wizard' ? (
        <WizardDialog
          serverCount={cfg.servers.length}
          onClose={() => setDialog(undefined)}
          onOffline={() => { void client.connect({ mode: 'offline', cols: cfg.cols, rows: cfg.rows }) }}
          onOpenConnection={() => setDialog({ kind: 'connection' })}
        />
      ) : null}
      {dialog?.kind === 'about' ? <AboutDialog version={APP_VERSION} onClose={() => setDialog(undefined)} /> : null}
      {dialog?.kind === 'plugin' ? (
        <PluginDialog
          onClose={() => setDialog(undefined)}
          onPrint={printActive}
          onEmail={sendMail}
          onFax={() => client.log('传真未配置：需要外接传真网关 / 调制解调器', 'warn')}
        />
      ) : null}
      {dialog?.kind === 'log' ? (
        <LogDialog entries={logEntries} onClose={() => setDialog(undefined)} onRefresh={() => { void refreshAudit() }} />
      ) : null}
      {dialog?.kind === 'help' ? <HelpDialog onClose={() => setDialog(undefined)} /> : null}
      {dialog?.kind === 'selfhelp' ? <SelfHelpDialog onClose={() => setDialog(undefined)} /> : null}
      {dialog?.kind === 'settings' ? (
        <Dialog title="SkyTerm 设置" onClose={() => { setDialog(undefined); void client.refreshConfig().then((c) => { setCfg(c); setSkin(c.skin) }) }} width={900} className="skyterm-settings-modal">
          <div className="skyterm-settings-dialog">
            <SkyTermSettings client={client} t={t} />
          </div>
        </Dialog>
      ) : null}
      {dialog?.kind === 'paramsettings' ? (
        <ParamSettingsDialog
          client={client}
          initialPage={dialog.page}
          onClose={() => setDialog(undefined)}
          onLog={(text, level) => client.log(text, level ?? 'info')}
        />
      ) : null}
      {dialog?.kind === 'lcc' ? (
        <LccDialog
          onClose={() => setDialog(undefined)}
          onInsert={(command) => { insertText(command) }}
        />
      ) : null}
      {dialog?.kind === 'gp' ? (
        <GpDialog onClose={() => setDialog(undefined)} onInsert={insertText} onLog={(text) => client.log(text)} />
      ) : null}

      {exitConfirm ? (
        <div className="skyterm-modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setExitConfirm(false) }}>
          <div className="skyterm-modal" role="dialog" aria-modal="true" aria-label="退出 SkyTerm" style={{ maxWidth: 400 }}>
            <div className="skyterm-modal-head"><h3 className="skyterm-modal-title">退出 SkyTerm</h3></div>
            <div className="skyterm-modal-body">
              <p className="skyterm-card-desc">将断开并关闭全部 {state.sessions.length} 个会话，并返回 DSH 会话视图。未封口的 PNR 修改不会保存。</p>
            </div>
            <div className="skyterm-modal-foot">
              <button type="button" className="skyterm-btn" onClick={() => setExitConfirm(false)}>取消</button>
              <button type="button" className="skyterm-btn skyterm-btn-primary" onClick={() => { setExitConfirm(false); void exitAll() }}>退出</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

// ============================================================================
// 批量导入姓名对话框（工具 → 批量导入姓名）
// ============================================================================

function NamesImportDialog({ onClose, onSend }: { readonly onClose: () => void; readonly onSend: (command: string) => void }): ReactElement {
  const [text, setText] = useState('WANG/LI\nZHANG/SAN')
  const [error, setError] = useState<string | undefined>(undefined)

  const submit = (): void => {
    const names = text.split('\n').map((line) => line.trim()).filter((line) => line.length > 0)
    if (names.length === 0) { setError('请输入至少一个姓名，每行一个，格式：姓/名（如 WANG/LI）'); return }
    const invalid = names.find((name) => !/^[A-Za-z\u4e00-\u9fa5]+\/[A-Za-z\u4e00-\u9fa5]+$/.test(name))
    if (invalid) { setError(`姓名格式无效：「${invalid}」，应为 姓/名，如 WANG/LI`); return }
    const command = `NM:${names.map((name, index) => `${index + 1}${name.toUpperCase()}`).join(' ')}`
    setError(undefined)
    onSend(command)
  }

  const names = text.split('\n').map((l) => l.trim()).filter((l) => l.length > 0)
  const preview = names.length > 0 && !names.some((n) => !/^[A-Za-z\u4e00-\u9fa5]+\/[A-Za-z\u4e00-\u9fa5]+$/.test(n))
    ? `NM:${names.map((name, index) => `${index + 1}${name.toUpperCase()}`).join(' ')}`
    : ''

  return (
    <Dialog
      title="批量导入姓名"
      onClose={onClose}
      width={560}
      footer={<>
        <span className="skyterm-dialog-meta">将生成 NM 姓名组指令并发送到当前会话</span>
        <button type="button" className="skyterm-btn" onClick={onClose}>取消</button>
        <button type="button" className="skyterm-btn skyterm-btn-primary" onClick={submit}>导入并发送</button>
      </>}
    >
      <div className="skyterm-form-stack">
        <label className="skyterm-field">
          <span className="skyterm-field-label">每行一个旅客姓名，格式：姓/名（如 WANG/LI）</span>
          <textarea className="skyterm-textarea" rows={6} value={text} spellCheck={false} onChange={(e) => { setText(e.target.value); setError(undefined) }} />
        </label>
        {error ? <div className="skyterm-form-error">{error}</div> : null}
        {preview ? <div className="skyterm-commandpreview"><span className="skyterm-quick-label">预览</span><code>{preview}</code></div> : null}
      </div>
    </Dialog>
  )
}
