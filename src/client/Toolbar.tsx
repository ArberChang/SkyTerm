/**
 * 顶部标题栏：品牌、模式分段切换、服务器选择、皮肤选择、状态与连接控制。
 */

import type { ChangeEvent, ReactElement } from 'react'
import type { EtermStatus, ServerProfile, SkinMode } from '../types.ts'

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
  readonly onClear: () => void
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

export function Toolbar(props: ToolbarProps): ReactElement {
  const { mode, status, servers, selectedServer, skin, t } = props
  const busy = status === 'connected' || status === 'connecting' || status === 'reconnecting'

  return (
    <div className="skyterm-toolbar">
      <div className="skyterm-brand">
        <span className="skyterm-brand-mark" aria-hidden="true">&gt;_</span>
        <span className="skyterm-brand-name">SkyTerm</span>
        <span className="skyterm-brand-sub">ETERM 终端</span>
      </div>

      <span className="skyterm-spacer" />

      {/* 模式分段切换 */}
      <div className="skyterm-seg" role="tablist" aria-label="运行模式">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'offline'}
          data-active={mode === 'offline'}
          className="skyterm-seg-btn"
          onClick={() => props.onModeChange('offline')}
        >{t('modeOffline')}</button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'online'}
          data-active={mode === 'online'}
          className="skyterm-seg-btn"
          onClick={() => props.onModeChange('online')}
        >{t('modeOnline')}</button>
      </div>

      {mode === 'online' ? (
        <select
          className="skyterm-select"
          value={selectedServer ?? ''}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => props.onServerChange(e.target.value)}
          disabled={busy}
          aria-label={t('servers')}
        >
          <option value="">{servers.length === 0 ? t('noServers') : t('selectServer')}</option>
          {servers.map((s) => (
            <option key={s.id} value={s.id}>{s.name} · {s.host}:{s.port}</option>
          ))}
        </select>
      ) : null}

      <select
        className="skyterm-select"
        value={skin}
        onChange={(e: ChangeEvent<HTMLSelectElement>) => props.onSkinChange(e.target.value as SkinMode)}
        aria-label={t('skin')}
      >
        {SKINS.map((s) => <option key={s} value={s}>{SKIN_LABELS[s]}</option>)}
      </select>

      <span className="skyterm-status" data-status={status}>
        {t(`status${status[0]!.toUpperCase()}${status.slice(1)}`)}
      </span>

      <button type="button" className="skyterm-btn skyterm-btn-ghost" onClick={props.onClear}>{t('clear')}</button>

      {busy ? (
        <button type="button" className="skyterm-btn skyterm-btn-danger" onClick={props.onDisconnect}>
          {status === 'reconnecting' || status === 'connecting' ? t('cancel') : t('disconnect')}
        </button>
      ) : (
        <button
          type="button"
          className="skyterm-btn skyterm-btn-primary"
          onClick={props.onConnect}
          disabled={mode === 'online' && !selectedServer}
        >{t('connect')}</button>
      )}
    </div>
  )
}
