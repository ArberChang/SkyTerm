/**
 * SkyTerm 设置卡：卡片分组的配置表单，全面采用 DSH design token。
 *
 * 分组：远程服务器 / 显示设置 / 连接策略。通过 settings.section 槽位注册，
 * 复用 DSH 设置面板，浅色/深色主题自动跟随。
 */

import { useEffect, useState, type ChangeEvent, type ReactElement } from 'react'
import type { ConnectionPolicy, ServerProfile, SkinMode } from '../types.ts'
import type { SkyTermClient } from './service.ts'

export interface SkyTermSettingsProps {
  readonly client: SkyTermClient
  readonly t: (key: string) => string
}

const SKINS: readonly SkinMode[] = ['follow-dsh', 'follow-system', 'classic-green', 'amber', 'paper', 'high-contrast', 'midnight']
const SKIN_LABELS: Readonly<Record<SkinMode, string>> = {
  'follow-dsh': '跟随 DSH',
  'follow-system': '跟随系统',
  'classic-green': '经典绿',
  amber: '琥珀',
  paper: '白底',
  'high-contrast': '高对比',
  midnight: '深蓝',
}

const DEFAULT_POLICY: ConnectionPolicy = {
  heartbeatIntervalMs: 30_000, heartbeatString: '\r', heartbeatTimeoutMs: 90_000,
  keepAlive: true, keepAliveDelayMs: 30_000, reconnect: true, maxReconnect: 0,
  backoffBaseMs: 1_000, backoffMaxMs: 30_000, maxBufferedBytes: 2 * 1024 * 1024,
}

export function SkyTermSettings({ client, t }: SkyTermSettingsProps): ReactElement {
  const [servers, setServers] = useState<readonly ServerProfile[]>([])
  const [defaultMode, setDefaultMode] = useState<'offline' | 'online'>('offline')
  const [skin, setSkin] = useState<SkinMode>('follow-dsh')
  const [cols, setCols] = useState(80)
  const [rows, setRows] = useState(24)
  const [fontSize, setFontSize] = useState(15)
  const [policy, setPolicy] = useState<ConnectionPolicy>(DEFAULT_POLICY)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    void client.refreshConfig().then((c) => {
      setServers(c.servers)
      setDefaultMode(c.defaultMode)
      setSkin(c.skin)
      setCols(c.cols)
      setRows(c.rows)
      setFontSize(c.fontSize)
      setPolicy(c.policy)
    })
  }, [client])

  const updateServer = (id: string, patch: Partial<ServerProfile>): void => {
    setServers((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  }

  const addServer = (): void => {
    setServers((prev) => [...prev, {
      id: crypto.randomUUID(), name: '新服务器', host: '127.0.0.1', port: 23, protocol: 'tcp',
    }])
  }

  const removeServer = (id: string): void => {
    setServers((prev) => prev.filter((s) => s.id !== id))
  }

  const save = (): void => {
    void client.saveConfig({ servers, defaultMode, skin, cols, rows, fontSize, policy }).then(() => {
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    })
  }

  return (
    <div className="skyterm-settings">
      {/* —— 远程服务器 —— */}
      <section className="skyterm-card">
        <div className="skyterm-card-header">
          <div>
            <h3 className="skyterm-settings-title">{t('servers')}</h3>
            <p className="skyterm-card-desc">在线业务办理连接的远程 ETERM 主机 / 网关</p>
          </div>
          <button type="button" className="skyterm-btn" onClick={addServer}>{t('addServer')}</button>
        </div>

        {servers.length === 0 ? (
          <p className="skyterm-card-desc">尚未配置服务器，点击「{t('addServer')}」添加。</p>
        ) : null}

        {servers.map((s) => (
          <div key={s.id} className="skyterm-serverrow">
            <input
              className="skyterm-input"
              value={s.name}
              placeholder={t('serverName')}
              onChange={(e: ChangeEvent<HTMLInputElement>) => updateServer(s.id, { name: e.target.value })}
            />
            <input
              className="skyterm-input"
              value={s.host}
              placeholder={t('serverHost')}
              onChange={(e: ChangeEvent<HTMLInputElement>) => updateServer(s.id, { host: e.target.value })}
            />
            <input
              className="skyterm-input-narrow"
              type="number"
              value={s.port}
              placeholder={t('serverPort')}
              onChange={(e: ChangeEvent<HTMLInputElement>) => updateServer(s.id, { port: Number(e.target.value) })}
            />
            <select
              className="skyterm-select"
              value={s.protocol}
              onChange={(e: ChangeEvent<HTMLSelectElement>) => updateServer(s.id, { protocol: e.target.value as ServerProfile['protocol'] })}
            >
              <option value="tcp">TCP</option>
              <option value="tls">TLS</option>
              <option value="gateway">Gateway</option>
            </select>
            <button type="button" className="skyterm-btn skyterm-btn-danger" onClick={() => removeServer(s.id)}>删除</button>
          </div>
        ))}
      </section>

      {/* —— 显示设置 —— */}
      <section className="skyterm-card">
        <h3 className="skyterm-settings-title">显示设置</h3>
        <div className="skyterm-fieldgroup" style={{ marginTop: 14 }}>
          <label className="skyterm-field">
            <span>{t('defaultMode')}</span>
            <select
              className="skyterm-select"
              value={defaultMode}
              onChange={(e: ChangeEvent<HTMLSelectElement>) => setDefaultMode(e.target.value as 'offline' | 'online')}
            >
              <option value="offline">{t('modeOffline')}</option>
              <option value="online">{t('modeOnline')}</option>
            </select>
          </label>
          <label className="skyterm-field">
            <span>{t('skin')}</span>
            <select className="skyterm-select" value={skin} onChange={(e: ChangeEvent<HTMLSelectElement>) => setSkin(e.target.value as SkinMode)}>
              {SKINS.map((s) => <option key={s} value={s}>{SKIN_LABELS[s]}</option>)}
            </select>
          </label>
        </div>
        <div className="skyterm-fieldgroup">
          <label className="skyterm-field">
            <span>{t('cols')}</span>
            <input className="skyterm-input-narrow" type="number" value={cols} onChange={(e: ChangeEvent<HTMLInputElement>) => setCols(Number(e.target.value))} />
          </label>
          <label className="skyterm-field">
            <span>{t('rows')}</span>
            <input className="skyterm-input-narrow" type="number" value={rows} onChange={(e: ChangeEvent<HTMLInputElement>) => setRows(Number(e.target.value))} />
          </label>
          <label className="skyterm-field">
            <span>{t('fontSize')}</span>
            <input className="skyterm-input-narrow" type="number" value={fontSize} onChange={(e: ChangeEvent<HTMLInputElement>) => setFontSize(Number(e.target.value))} />
          </label>
        </div>
      </section>

      {/* —— 连接策略 —— */}
      <section className="skyterm-card">
        <h3 className="skyterm-settings-title">连接策略（心跳 / 重连 / 保活）</h3>
        <div className="skyterm-fieldgroup" style={{ marginTop: 14 }}>
          <label className="skyterm-field">
            <span>心跳间隔(ms)</span>
            <input className="skyterm-input-narrow" type="number" value={policy.heartbeatIntervalMs}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, heartbeatIntervalMs: Number(e.target.value) })} />
          </label>
          <label className="skyterm-field">
            <span>心跳超时(ms)</span>
            <input className="skyterm-input-narrow" type="number" value={policy.heartbeatTimeoutMs}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, heartbeatTimeoutMs: Number(e.target.value) })} />
          </label>
          <label className="skyterm-field">
            <span>退避上限(ms)</span>
            <input className="skyterm-input-narrow" type="number" value={policy.backoffMaxMs}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, backoffMaxMs: Number(e.target.value) })} />
          </label>
        </div>
        <div className="skyterm-fieldgroup">
          <label className="skyterm-field">
            <input type="checkbox" checked={policy.reconnect}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, reconnect: e.target.checked })} />
            <span>自动重连</span>
          </label>
          <label className="skyterm-field">
            <input type="checkbox" checked={policy.keepAlive}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, keepAlive: e.target.checked })} />
            <span>TCP keepalive</span>
          </label>
          <label className="skyterm-field">
            <span>心跳串</span>
            <input className="skyterm-input" value={policy.heartbeatString}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, heartbeatString: e.target.value })} />
          </label>
        </div>
      </section>

      <div>
        <button type="button" className="skyterm-btn skyterm-btn-primary" onClick={save}>
          {saved ? '已保存' : '保存设置'}
        </button>
      </div>
    </div>
  )
}
