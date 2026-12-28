/**
 * SkyTerm 设置卡：远程服务器登记 + 默认模式 + 皮肤 + 尺寸。
 *
 * 通过 `settings.section` 槽位注册（design.md §3），复用 DSH 设置面板。
 * 编辑走客户端服务的 saveConfig，落回宿主生效配置。
 */

import { useEffect, useState, type ChangeEvent, type ReactElement } from 'react'
import { randomUUID } from '@deepseek-ai/dsh-util-crypto'
import type { ConnectionPolicy, ServerProfile, SkinMode } from '../types.ts'
import type { SkyTermClient } from './service.ts'
import styles from './client.module.css'

export interface SkyTermSettingsProps {
  readonly client: SkyTermClient
  readonly t: (key: string) => string
}

const SKINS: readonly SkinMode[] = ['follow-dsh', 'follow-system', 'classic-green', 'amber', 'paper', 'high-contrast', 'midnight']

export function SkyTermSettings({ client, t }: SkyTermSettingsProps): ReactElement {
  const [servers, setServers] = useState<readonly ServerProfile[]>([])
  const [defaultMode, setDefaultMode] = useState<'offline' | 'online'>('offline')
  const [skin, setSkin] = useState<SkinMode>('follow-dsh')
  const [cols, setCols] = useState(80)
  const [rows, setRows] = useState(24)
  const [fontSize, setFontSize] = useState(15)
  const [policy, setPolicy] = useState<ConnectionPolicy>({
    heartbeatIntervalMs: 30_000, heartbeatString: '\r', heartbeatTimeoutMs: 90_000,
    keepAlive: true, keepAliveDelayMs: 30_000, reconnect: true, maxReconnect: 0,
    backoffBaseMs: 1_000, backoffMaxMs: 30_000, maxBufferedBytes: 2 * 1024 * 1024,
  })

  useEffect(() => {
    void client.refreshConfig().then(() => {
      const c = client.config.getSnapshot()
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
      id: randomUUID(), name: '新服务器', host: '127.0.0.1', port: 23, protocol: 'tcp',
    }])
  }

  const removeServer = (id: string): void => {
    setServers((prev) => prev.filter((s) => s.id !== id))
  }

  const save = (): void => {
    void client.saveConfig({ servers, defaultMode, skin, cols, rows, fontSize, policy })
  }

  return (
    <div className={styles.settings}>
      <h3 className={styles.settingsTitle}>{t('servers')}</h3>
      {servers.map((s) => (
        <div key={s.id} className={styles.serverRow}>
          <input
            className={styles.input}
            value={s.name}
            placeholder={t('serverName')}
            onChange={(e: ChangeEvent<HTMLInputElement>) => updateServer(s.id, { name: e.target.value })}
          />
          <input
            className={styles.input}
            value={s.host}
            placeholder={t('serverHost')}
            onChange={(e: ChangeEvent<HTMLInputElement>) => updateServer(s.id, { host: e.target.value })}
          />
          <input
            className={styles.inputNarrow}
            type="number"
            value={s.port}
            onChange={(e: ChangeEvent<HTMLInputElement>) => updateServer(s.id, { port: Number(e.target.value) })}
          />
          <select
            className={styles.select}
            value={s.protocol}
            onChange={(e: ChangeEvent<HTMLSelectElement>) => updateServer(s.id, { protocol: e.target.value as ServerProfile['protocol'] })}
          >
            <option value="tcp">TCP</option>
            <option value="tls">TLS</option>
            <option value="gateway">Gateway</option>
          </select>
          <button type="button" className={styles.button} onClick={() => removeServer(s.id)}>×</button>
        </div>
      ))}
      <button type="button" className={styles.button} onClick={addServer}>{t('addServer')}</button>

      <div className={styles.fieldGroup}>
        <label className={styles.field}>
          <span>{t('defaultMode')}</span>
          <select
            className={styles.select}
            value={defaultMode}
            onChange={(e: ChangeEvent<HTMLSelectElement>) => setDefaultMode(e.target.value as 'offline' | 'online')}
          >
            <option value="offline">{t('modeOffline')}</option>
            <option value="online">{t('modeOnline')}</option>
          </select>
        </label>
        <label className={styles.field}>
          <span>{t('skin')}</span>
          <select className={styles.select} value={skin} onChange={(e: ChangeEvent<HTMLSelectElement>) => setSkin(e.target.value as SkinMode)}>
            {SKINS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.field}>
          <span>{t('cols')}</span>
          <input className={styles.inputNarrow} type="number" value={cols} onChange={(e: ChangeEvent<HTMLInputElement>) => setCols(Number(e.target.value))} />
        </label>
        <label className={styles.field}>
          <span>{t('rows')}</span>
          <input className={styles.inputNarrow} type="number" value={rows} onChange={(e: ChangeEvent<HTMLInputElement>) => setRows(Number(e.target.value))} />
        </label>
        <label className={styles.field}>
          <span>{t('fontSize')}</span>
          <input className={styles.inputNarrow} type="number" value={fontSize} onChange={(e: ChangeEvent<HTMLInputElement>) => setFontSize(Number(e.target.value))} />
        </label>
      </div>

      <h3 className={styles.settingsTitle}>连接策略（心跳 / 重连 / 保活）</h3>
      <div className={styles.fieldGroup}>
        <label className={styles.field}>
          <span>心跳间隔(ms)</span>
          <input className={styles.inputNarrow} type="number" value={policy.heartbeatIntervalMs}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, heartbeatIntervalMs: Number(e.target.value) })} />
        </label>
        <label className={styles.field}>
          <span>心跳超时(ms)</span>
          <input className={styles.inputNarrow} type="number" value={policy.heartbeatTimeoutMs}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, heartbeatTimeoutMs: Number(e.target.value) })} />
        </label>
        <label className={styles.field}>
          <span>退避上限(ms)</span>
          <input className={styles.inputNarrow} type="number" value={policy.backoffMaxMs}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, backoffMaxMs: Number(e.target.value) })} />
        </label>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.field}>
          <input type="checkbox" checked={policy.reconnect}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, reconnect: e.target.checked })} />
          <span>自动重连</span>
        </label>
        <label className={styles.field}>
          <input type="checkbox" checked={policy.keepAlive}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, keepAlive: e.target.checked })} />
          <span>TCP keepalive</span>
        </label>
        <label className={styles.field}>
          <span>心跳串</span>
          <input className={styles.input} value={policy.heartbeatString}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPolicy({ ...policy, heartbeatString: e.target.value })} />
        </label>
      </div>

      <button type="button" className={styles.button} onClick={save}>保存</button>
    </div>
  )
}
