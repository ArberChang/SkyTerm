/**
 * SkyTerm 设置卡：DSH 设置面板中的独立分组页面。
 *
 * 三张卡片：远程服务器 / 显示与模式 / 连接策略（心跳 · 重连 · 保活）。
 * 颜色、边框、圆角全部取 DSH design token，浅色 / 深色主题自动适配。
 */

import { useEffect, useState, type ChangeEvent, type ReactElement } from 'react'
import type { ConnectionPolicy, ServerProfile, SkinMode } from '../types.ts'
import type { SkyTermClient } from './service.ts'
import { ParamSettingsDialog, type PageId } from './ParamSettings.tsx'

export interface SkyTermSettingsProps {
  readonly client: SkyTermClient
  readonly t: (key: string) => string
}

const SKINS: readonly SkinMode[] = ['eterm-light', 'claude-dark', 'follow-dsh', 'follow-system', 'classic-green', 'amber', 'paper', 'high-contrast', 'midnight']
const SKIN_LABELS: Readonly<Record<SkinMode, string>> = {
  'eterm-light': 'eTerm 白（白框黑屏 · 默认）',
  'claude-dark': 'Claude 黑（全黑）',
  'follow-dsh': '跟随 DSH',
  'follow-system': '跟随系统',
  'classic-green': '经典绿 — ETERM 黑屏',
  amber: '琥珀 — ETERM 黑屏',
  paper: '白底',
  'high-contrast': '高对比',
  midnight: '深蓝',
}

const DEFAULT_POLICY: ConnectionPolicy = {
  heartbeatIntervalMs: 30_000, heartbeatString: '\r', heartbeatTimeoutMs: 90_000,
  keepAlive: true, keepAliveDelayMs: 30_000, reconnect: true, maxReconnect: 0,
  backoffBaseMs: 1_000, backoffMaxMs: 30_000, maxBufferedBytes: 2 * 1024 * 1024,
}

export function SkyTermSettings({ client }: SkyTermSettingsProps): ReactElement {
  const [servers, setServers] = useState<readonly ServerProfile[]>([])
  const [defaultMode, setDefaultMode] = useState<'offline' | 'online'>('offline')
  const [skin, setSkin] = useState<SkinMode>('eterm-light')
  const [cols, setCols] = useState(80)
  const [rows, setRows] = useState(24)
  const [fontSize, setFontSize] = useState(15)
  const [policy, setPolicy] = useState<ConnectionPolicy>(DEFAULT_POLICY)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | undefined>(undefined)
  const [initialFocus] = useState<PageId | null>(() => {
    try {
      const focus = localStorage.getItem('skyterm.settingsFocus')
      if (focus) { localStorage.removeItem('skyterm.settingsFocus'); return focus as PageId }
    } catch { /* ignore */ }
    return null
  })
  const [tab, setTab] = useState<'basic' | 'params'>(initialFocus ? 'params' : 'basic')
  const focusPage: PageId = initialFocus ?? 'general'

  useEffect(() => {
    let cancelled = false
    void client.refreshConfig().then((c) => {
      if (cancelled) return
      setServers(c.servers)
      setDefaultMode(c.defaultMode)
      setSkin(c.skin)
      setCols(c.cols)
      setRows(c.rows)
      setFontSize(c.fontSize)
      setPolicy(c.policy)
    })
    return () => { cancelled = true }
  }, [client])

  const updateServer = (id: string, patch: Partial<ServerProfile>): void => {
    setServers((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)))
    setSaved(false)
  }

  const addServer = (): void => {
    setServers((prev) => [...prev, {
      id: crypto.randomUUID(), name: '新服务器', host: '127.0.0.1', port: 23, protocol: 'tcp',
    }])
    setSaved(false)
  }

  const removeServer = (id: string): void => {
    setServers((prev) => prev.filter((s) => s.id !== id))
    setSaved(false)
  }

  const save = (): void => {
    const errors: string[] = []
    for (const s of servers) {
      if (!s.name.trim() || !s.host.trim()) errors.push('服务器名称与主机地址不能为空')
      if (!Number.isInteger(s.port) || s.port < 1 || s.port > 65535) errors.push('服务器端口需为 1–65535 的整数')
    }
    if (cols < 24 || cols > 200) errors.push('列数需在 24–200 之间')
    if (rows < 5 || rows > 100) errors.push('行数需在 5–100 之间')
    if (fontSize < 8 || fontSize > 40) errors.push('字号需在 8–40 之间')
    if (policy.heartbeatIntervalMs < 0 || policy.heartbeatTimeoutMs < 0) errors.push('心跳间隔与心跳超时不能为负数')
    if (policy.backoffBaseMs < 100 || policy.backoffMaxMs < policy.backoffBaseMs) errors.push('退避参数无效：退避上限需不小于退避基数')
    if (policy.maxBufferedBytes < 4096) errors.push('输出缓冲上限至少 4096 字节')
    if (errors.length > 0) { setError(errors.join('；')); setSaved(false); return }
    setError(undefined)
    void client.saveConfig({ servers, defaultMode, skin, cols, rows, fontSize, auditEnabled: true, policy }).then(() => {
      setSaved(true)
      window.setTimeout(() => setSaved(false), 2400)
    })
  }

  return (
    <div className="skyterm-settings">
      <div>
        <h2 className="skyterm-page-title">SkyTerm 终端设置</h2>
        <p className="skyterm-page-desc">配置远程 ETERM 主机、默认运行模式、终端皮肤、连接保活策略与 eTerm 参数设置。保存后即时生效，配置写入本机 ~/.dsh/skyterm/config.json。</p>
      </div>
      <div className="skyterm-settings-tabs" role="tablist" aria-label="SkyTerm 设置分区">
        <button type="button" role="tab" className="skyterm-seg-btn" data-active={tab === 'basic'} onClick={() => setTab('basic')}>基础设置</button>
        <button type="button" role="tab" className="skyterm-seg-btn" data-active={tab === 'params'} onClick={() => setTab('params')}>eTerm 参数设置</button>
      </div>
      {tab === 'basic' ? (<>

      {/* —— eTerm 参数设置入口（与主面板工具栏联动） —— */}
      <section className="skyterm-card">
        <div className="skyterm-card-head">
          <div>
            <h3 className="skyterm-card-title">eTerm 参数设置</h3>
            <p className="skyterm-card-desc">全局参数配置、用户设定、代理服务器、邮件、数据库、本地打印、键盘设定（键值表）、批处理设定、工作日志、城市代码、航空公司代码、Session 字体/颜色设定。与主面板工具栏按钮「设置系统参数」「批处理设定」「当前屏幕字体颜色」「封口回调」联动。</p>
          </div>
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={() => setTab('params')}>打开参数设置…</button>
        </div>
      </section>

      {/* —— 远程服务器 —— */}
      <section className="skyterm-card">
        <div className="skyterm-card-head">
          <div>
            <h3 className="skyterm-card-title">远程服务器</h3>
            <p className="skyterm-card-desc">在线业务办理时连接的 ETERM 主机或网关。支持 TCP 直连、TLS 加密直连与 WebSocket 网关三种协议。</p>
          </div>
          <button type="button" className="skyterm-btn skyterm-btn-sm" onClick={addServer}>＋ 新增服务器</button>
        </div>

        {servers.length === 0 ? (
          <div className="skyterm-empty">尚未登记服务器。点击右上角「新增服务器」，填写名称、主机地址与端口即可。</div>
        ) : (
          servers.map((s) => (
            <div key={s.id} className="skyterm-serverrow">
              <label className="skyterm-serverfield skyterm-serverfield-name">
                <span className="skyterm-field-label">名称</span>
                <input
                  className="skyterm-input"
                  value={s.name}
                  placeholder="如 离港主机"
                  onChange={(e: ChangeEvent<HTMLInputElement>) => updateServer(s.id, { name: e.target.value })}
                />
              </label>
              <label className="skyterm-serverfield skyterm-serverfield-host">
                <span className="skyterm-field-label">主机地址</span>
                <input
                  className="skyterm-input"
                  value={s.host}
                  placeholder="如 10.0.0.8"
                  spellCheck={false}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => updateServer(s.id, { host: e.target.value })}
                />
              </label>
              <label className="skyterm-serverfield skyterm-serverfield-port">
                <span className="skyterm-field-label">端口</span>
                <input
                  className="skyterm-input"
                  type="number"
                  min={1}
                  max={65535}
                  value={s.port}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => updateServer(s.id, { port: Number(e.target.value) || 23 })}
                />
              </label>
              <label className="skyterm-serverfield skyterm-serverfield-proto">
                <span className="skyterm-field-label">协议</span>
                <select
                  className="skyterm-select"
                  value={s.protocol}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) => updateServer(s.id, { protocol: e.target.value as ServerProfile['protocol'] })}
                >
                  <option value="tcp">TCP 直连</option>
                  <option value="tls">TLS 加密</option>
                  <option value="gateway">WS 网关</option>
                </select>
              </label>
              <button type="button" className="skyterm-btn skyterm-btn-sm skyterm-btn-danger skyterm-server-delete" onClick={() => removeServer(s.id)}>删除</button>
            </div>
          ))
        )}
      </section>

      {/* —— 显示与模式 —— */}
      <section className="skyterm-card">
        <div className="skyterm-card-head">
          <div>
            <h3 className="skyterm-card-title">显示与模式</h3>
            <p className="skyterm-card-desc">打开 SkyTerm 时的默认运行模式、终端皮肤与字符网格尺寸。</p>
          </div>
        </div>

        <div className="skyterm-grid">
          <div className="skyterm-field">
            <span className="skyterm-field-label">默认运行模式</span>
            <div className="skyterm-seg skyterm-settings-seg" role="tablist" aria-label="默认运行模式">
              <button
                type="button"
                role="tab"
                aria-selected={defaultMode === 'offline'}
                data-active={defaultMode === 'offline'}
                className="skyterm-seg-btn"
                onClick={() => { setDefaultMode('offline'); setSaved(false) }}
              >离线练习</button>
              <button
                type="button"
                role="tab"
                aria-selected={defaultMode === 'online'}
                data-active={defaultMode === 'online'}
                className="skyterm-seg-btn"
                onClick={() => { setDefaultMode('online'); setSaved(false) }}
              >在线业务</button>
            </div>
          </div>

          <label className="skyterm-field">
            <span className="skyterm-field-label">终端皮肤</span>
            <select className="skyterm-select" value={skin} onChange={(e: ChangeEvent<HTMLSelectElement>) => { setSkin(e.target.value as SkinMode); setSaved(false) }}>
              {SKINS.map((s) => <option key={s} value={s}>{SKIN_LABELS[s]}</option>)}
            </select>
          </label>

          <label className="skyterm-field">
            <span className="skyterm-field-label">列数（cols）</span>
            <input className="skyterm-input" type="number" min={24} max={200} value={cols}
              onChange={(e: ChangeEvent<HTMLInputElement>) => { setCols(Number(e.target.value)); setSaved(false) }} />
          </label>

          <label className="skyterm-field">
            <span className="skyterm-field-label">行数（rows）</span>
            <input className="skyterm-input" type="number" min={5} max={100} value={rows}
              onChange={(e: ChangeEvent<HTMLInputElement>) => { setRows(Number(e.target.value)); setSaved(false) }} />
          </label>

          <label className="skyterm-field">
            <span className="skyterm-field-label">字号（px）</span>
            <input className="skyterm-input" type="number" min={8} max={40} value={fontSize}
              onChange={(e: ChangeEvent<HTMLInputElement>) => { setFontSize(Number(e.target.value)); setSaved(false) }} />
          </label>
        </div>
      </section>

      {/* —— 连接策略 —— */}
      <section className="skyterm-card">
        <div className="skyterm-card-head">
          <div>
            <h3 className="skyterm-card-title">连接策略</h3>
            <p className="skyterm-card-desc">心跳保活、断线自动重连与 TCP keepalive。默认每 30 秒发送心跳，90 秒无任何数据判定断线并自动重连。</p>
          </div>
        </div>

        <div className="skyterm-grid">
          <label className="skyterm-field">
            <span className="skyterm-field-label">心跳间隔（ms）</span>
            <input className="skyterm-input" type="number" min={0} step={1000} value={policy.heartbeatIntervalMs}
              onChange={(e: ChangeEvent<HTMLInputElement>) => { setPolicy({ ...policy, heartbeatIntervalMs: Number(e.target.value) }); setSaved(false) }} />
          </label>
          <label className="skyterm-field">
            <span className="skyterm-field-label">心跳超时（ms）</span>
            <input className="skyterm-input" type="number" min={0} step={1000} value={policy.heartbeatTimeoutMs}
              onChange={(e: ChangeEvent<HTMLInputElement>) => { setPolicy({ ...policy, heartbeatTimeoutMs: Number(e.target.value) }); setSaved(false) }} />
          </label>
          <label className="skyterm-field">
            <span className="skyterm-field-label">退避上限（ms）</span>
            <input className="skyterm-input" type="number" min={1000} step={1000} value={policy.backoffMaxMs}
              onChange={(e: ChangeEvent<HTMLInputElement>) => { setPolicy({ ...policy, backoffMaxMs: Number(e.target.value) }); setSaved(false) }} />
          </label>
          <label className="skyterm-field">
            <span className="skyterm-field-label">心跳内容（\r 表示回车）</span>
            <input className="skyterm-input" value={policy.heartbeatString}
              onChange={(e: ChangeEvent<HTMLInputElement>) => { setPolicy({ ...policy, heartbeatString: e.target.value }); setSaved(false) }} />
          </label>
        </div>

        <div className="skyterm-checkrow">
          <label className="skyterm-check">
            <input type="checkbox" checked={policy.reconnect}
              onChange={(e: ChangeEvent<HTMLInputElement>) => { setPolicy({ ...policy, reconnect: e.target.checked }); setSaved(false) }} />
            <span>断线自动重连</span>
          </label>
          <label className="skyterm-check">
            <input type="checkbox" checked={policy.keepAlive}
              onChange={(e: ChangeEvent<HTMLInputElement>) => { setPolicy({ ...policy, keepAlive: e.target.checked }); setSaved(false) }} />
            <span>TCP keepalive</span>
          </label>
        </div>
      </section>

      {error ? <div className="skyterm-form-error" role="alert">{error}</div> : null}
      <div className="skyterm-settings-footer">
        {saved ? <span className="skyterm-saved">✓ 已保存</span> : null}
        <button type="button" className="skyterm-btn skyterm-btn-primary" onClick={save}>保存设置</button>
      </div>
      </>) : (
        <ParamSettingsDialog embedded initialPage={focusPage} onClose={() => setTab('basic')} onLog={(text) => client.log(text)} />
      )}
    </div>
  )
}
