/**
 * SkyTerm 主面板：工具栏 + 终端画布 + 指令栏组合。
 *
 * 皮肤联动：读 DSH ThemeRuntime 的 active.colorScheme，结合配置的 skin
 * 策略解析具体主题（design.md §7.2）。状态经 SkyTermClient.subscribe 订阅。
 */

import { useEffect, useState, type ReactElement } from 'react'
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

export function SkyTermPanel({ client, t, useTheme }: SkyTermPanelProps): ReactElement {
  const [mode, setMode] = useState<'offline' | 'online'>('offline')
  const [serverId, setServerId] = useState<string | undefined>(undefined)
  const [skin, setSkin] = useState<SkinMode>('follow-dsh')
  const [cfg, setCfg] = useState<SkyTermConfigState>(DEFAULT_CONFIG)
  const [state, setState] = useState<SkyTermSnapshot>(client.getState())

  const scheme = useTheme((s) => s.active.colorScheme)

  useEffect(() => {
    const unsubscribe = client.subscribe(setState)
    void client.refreshConfig().then((c) => {
      setCfg(c)
      setMode(c.defaultMode)
      setSkin(c.skin)
    })
    return unsubscribe
  }, [client])

  const theme = resolveTheme(skin, scheme)

  const connect = (): void => {
    void client.connect({ mode, serverId, cols: cfg.cols, rows: cfg.rows }).catch(() => {
      // 错误已通过 state.error 呈现。
    })
  }

  return (
    <div className="skyterm-panel">
      <Toolbar
        mode={mode}
        status={state.snapshot?.status ?? 'idle'}
        servers={cfg.servers}
        selectedServer={serverId}
        skin={skin}
        onModeChange={(m) => { setMode(m); if (m === 'offline') setServerId(undefined) }}
        onServerChange={setServerId}
        onSkinChange={setSkin}
        onConnect={connect}
        onDisconnect={() => void client.disconnect()}
        t={t}
      />
      <TerminalCanvas
        output={state.output}
        theme={theme}
        fontSize={cfg.fontSize}
        cols={cfg.cols}
        rows={cfg.rows}
      />
      <CommandBar onSubmit={(line) => void client.send(line)} placeholder={t('commandPlaceholder')} />
      {mode === 'offline' ? <div className="skyterm-hint">{t('offlineHint')}</div> : null}
      {state.error ? <div className="skyterm-hint">{state.error}</div> : null}
    </div>
  )
}
