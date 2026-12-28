/**
 * 工具栏：模式切换、服务器选择、连接控制、状态显示、皮肤切换。
 */

import type { ChangeEvent } from 'react'
import type { EtermStatus, ServerProfile } from '../types.ts'
import type { SkinMode } from '../types.ts'
import styles from './client.module.css'

export interface ToolbarProps {
  readonly mode: 'offline' | 'online'
  readonly status: EtermStatus
  readonly servers: readonly ServerProfile[]
  readonly selectedServer: string | undefined
  readonly skin: SkinMode
  readonly onModeChange: (mode: 'offline' | 'online') => void
  readonly onServerChange: (serverId: string) => void
  readonly onSkinChange: (skin: SkinMode) => void
  readonly onConnect: () => void
  readonly onDisconnect: () => void
  readonly t: (key: string) => string
}

const SKINS: readonly SkinMode[] = ['follow-dsh', 'follow-system', 'classic-green', 'amber', 'paper', 'high-contrast', 'midnight']

export function Toolbar(props: ToolbarProps): React.ReactElement {
  const { mode, status, servers, selectedServer, skin, t } = props
  const connected = status === 'connected' || status === 'connecting' || status === 'reconnecting'

  return (
    <div className={styles.toolbar}>
      <select
        value={mode}
        onChange={(e: ChangeEvent<HTMLSelectElement>) => props.onModeChange(e.target.value as 'offline' | 'online')}
        className={styles.select}
      >
        <option value="offline">{t('modeOffline')}</option>
        <option value="online">{t('modeOnline')}</option>
      </select>

      {mode === 'online' ? (
        <select
          value={selectedServer ?? ''}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => props.onServerChange(e.target.value)}
          className={styles.select}
          disabled={connected}
        >
          <option value="">{servers.length === 0 ? t('noServers') : '—'}</option>
          {servers.map((s) => (
            <option key={s.id} value={s.id}>{s.name} ({s.host}:{s.port})</option>
          ))}
        </select>
      ) : null}

      <select
        value={skin}
        onChange={(e: ChangeEvent<HTMLSelectElement>) => props.onSkinChange(e.target.value as SkinMode)}
        className={styles.select}
      >
        {SKINS.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>

      <span className={styles.status} data-status={status}>{t(`status${status[0]!.toUpperCase()}${status.slice(1)}`)}</span>

      <span className={styles.spacer} />

      {connected ? (
        <button type="button" className={styles.button} onClick={props.onDisconnect}>{t('disconnect')}</button>
      ) : (
        <button type="button" className={styles.button} onClick={props.onConnect} disabled={mode === 'online' && !selectedServer}>{t('connect')}</button>
      )}
    </div>
  )
}
