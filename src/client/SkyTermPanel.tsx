/**
 * SkyTerm 主面板：终端优先的 Claude Code 风格布局。
 *
 * 顶部：品牌 / 模式分段 / 服务器 / 皮肤 / 状态 / 清屏 / 连接
 * 中部：终端卡片（xterm.js，皮肤背景随主题）
 * 底部：快捷指令 chips → 指令 composer → 状态行（连接状态 + 快捷键提示）
 *
 * 默认离线练习模式在首次挂载时自动连接，打开即可输入指令。
 */

import { useCallback, useEffect, useMemo, useRef, useState, type ReactElement } from 'react'
import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots/client'
import type { ThemeSnapshot } from '@deepseek-ai/dsh-client-ui-theme/client'
import type { SkinMode } from '../types.ts'
import { resolveTheme } from './theme.ts'
import { SkyTermClient, type SkyTermConfigState, type SkyTermSnapshot } from './service.ts'
import { Toolbar } from './Toolbar.tsx'
import { TerminalCanvas } from './TerminalCanvas.tsx'
import { CommandBar } from './CommandBar.tsx'

export interface SkyTermPanelProps {
  readonly client: SkyTermClient
  readonly t: (key: string) => string
  readonly useTheme: SnapshotSelectorHook<ThemeSnapshot>
}

const DEFAULT_CONFIG: SkyTermConfigState = {
  servers: [], defaultMode: 'offline', cols: 80, rows: 24, skin: 'follow-dsh', fontSize: 15, auditEnabled: true,
  policy: {
    heartbeatIntervalMs: 30_000, heartbeatString: '\r', heartbeatTimeoutMs: 90_000,
    keepAlive: true, keepAliveDelayMs: 30_000, reconnect: true, maxReconnect: 0,
    backoffBaseMs: 1_000, backoffMaxMs: 30_000, maxBufferedBytes: 2 * 1024 * 1024,
  },
}

const QUICK_COMMANDS: Readonly<Record<'offline' | 'online', readonly string[]>> = {
  offline: ['AV:PEKSHA/27DEC', 'RT:H3K2LM', 'PAT:A*CNY', 'SY:CA123/27DEC', 'PD:ALL'],
  online: ['AV:PEKSHA/27DEC', 'RT:H3K2LM', 'DETR:TN/999-1234567890', 'SY:CA123/27DEC', 'SE'],
}

export function SkyTermPanel({ client, t, useTheme }: SkyTermPanelProps): ReactElement {
  const [mode, setMode] = useState<'offline' | 'online'>('offline')
  const [serverId, setServerId] = useState<string | undefined>(undefined)
  const [skin, setSkin] = useState<SkinMode>('follow-dsh')
  const [cfg, setCfg] = useState<SkyTermConfigState>(DEFAULT_CONFIG)
  const [state, setState] = useState<SkyTermSnapshot>(client.getState())
  const [clearKey, setClearKey] = useState(0)
  const autoStarted = useRef(false)

  const scheme = useTheme((s) => s.active.colorScheme)

  useEffect(() => {
    const unsubscribe = client.subscribe(setState)
    let cancelled = false
    void client.refreshConfig().then((c) => {
      if (cancelled) return
      setCfg(c)
      setMode(c.defaultMode)
      setSkin(c.skin)
      if (c.defaultMode === 'offline' && !autoStarted.current && !client.getState().snapshot) {
        autoStarted.current = true
        void client.connect({ mode: 'offline', cols: c.cols, rows: c.rows })
      }
    })
    return () => {
      cancelled = true
      unsubscribe()
    }
  }, [client])

  const status = state.snapshot?.status ?? 'idle'
  const connected = status === 'connected'
  const busy = connected || status === 'connecting' || status === 'reconnecting'

  const theme = useMemo(() => resolveTheme(skin, scheme), [skin, scheme])

  const connect = useCallback(() => {
    void client.connect({ mode, serverId, cols: cfg.cols, rows: cfg.rows })
  }, [client, mode, serverId, cfg.cols, cfg.rows])

  const disconnect = useCallback(() => {
    void client.disconnect()
  }, [client])

  const switchMode = useCallback(async (next: 'offline' | 'online') => {
    if (next === mode) return
    if (busy) await client.disconnect()
    setMode(next)
    if (next === 'offline') {
      setServerId(undefined)
      await client.connect({ mode: 'offline', cols: cfg.cols, rows: cfg.rows })
    } else if (!serverId && cfg.servers.length > 0) {
      setServerId(cfg.servers[0]!.id)
    }
  }, [mode, busy, client, cfg.cols, cfg.rows, cfg.servers, serverId])

  const changeSkin = useCallback((next: SkinMode) => {
    setSkin(next)
    void client.saveConfig({ skin: next }).then(setCfg)
  }, [client])

  const runQuick = useCallback((line: string) => {
    void client.send(line)
  }, [client])

  const selectedServerName = cfg.servers.find((s) => s.id === serverId)?.name

  return (
    <div className="skyterm-panel">
      <Toolbar
        mode={mode}
        status={status}
        servers={cfg.servers}
        selectedServer={serverId}
        skin={skin}
        onModeChange={(m) => { void switchMode(m) }}
        onServerChange={setServerId}
        onSkinChange={changeSkin}
        onConnect={connect}
        onDisconnect={disconnect}
        onClear={() => setClearKey((k) => k + 1)}
        t={t}
      />

      <div className="skyterm-terminal-shell">
        <div className="skyterm-terminal-card" style={{ background: theme.background }}>
          <TerminalCanvas
            output={state.output}
            theme={theme}
            fontSize={cfg.fontSize}
            cols={cfg.cols}
            rows={cfg.rows}
            sessionId={state.snapshot?.sessionId}
            clearKey={clearKey}
          />
        </div>
      </div>

      <div className="skyterm-quick">
        <span className="skyterm-quick-label">{t('quickCommands')}</span>
        {QUICK_COMMANDS[mode].map((command) => (
          <button
            key={command}
            type="button"
            className="skyterm-chip"
            title={`执行 ${command}`}
            disabled={!connected}
            onClick={() => runQuick(command)}
          >{command}</button>
        ))}
      </div>

      <CommandBar
        onSubmit={(line) => { void client.send(line) }}
        placeholder={connected ? t('commandPlaceholder') : t('disconnectedHint')}
        disabled={!connected}
      />

      <div className="skyterm-statusline">
        <span className="skyterm-status" data-status={status}>{t(`status${status[0]!.toUpperCase()}${status.slice(1)}`)}</span>
        <span className="skyterm-statusline-sep">·</span>
        <span className="skyterm-statusline-item">
          {mode === 'offline' ? t('offlineLabel') : `${t('onlineLabel')}${selectedServerName ? ` · ${selectedServerName}` : ''}`}
        </span>
        <span className="skyterm-statusline-sep">·</span>
        <span className="skyterm-statusline-item">{cfg.cols}×{cfg.rows}</span>
        {state.error ? (
          <>
            <span className="skyterm-statusline-sep">·</span>
            <span className="skyterm-statusline-item skyterm-statusline-error">{state.error}</span>
          </>
        ) : null}
        <span className="skyterm-spacer" />
        <span className="skyterm-statusline-item"><kbd className="skyterm-kbd">Tab</kbd> {t('hintTab')}</span>
        <span className="skyterm-statusline-item"><kbd className="skyterm-kbd">↑↓</kbd> {t('hintHistory')}</span>
        <span className="skyterm-statusline-item"><kbd className="skyterm-kbd">Enter</kbd> {t('hintEnter')}</span>
      </div>
    </div>
  )
}
