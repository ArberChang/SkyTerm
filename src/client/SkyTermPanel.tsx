/**
 * SkyTerm 主面板：工具栏 + 终端画布 + 指令栏组合。
 *
 * 皮肤联动：读 DSH ThemeRuntime 的 active.colorScheme，结合配置的 skin
 * 策略解析具体主题（design.md §7.2）。
 */

import { useEffect, useState, type ReactElement } from 'react'
import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots/client'
import type { ThemeSnapshot } from '@deepseek-ai/dsh-client-ui-theme/client'
import type { SkinMode } from '../types.ts'
import { resolveTheme } from './theme.ts'
import type { SkyTermClient } from './service.ts'
import { Toolbar } from './Toolbar.tsx'
import { TerminalCanvas } from './TerminalCanvas.tsx'
import { CommandBar } from './CommandBar.tsx'
import styles from './client.module.css'

export interface SkyTermPanelProps {
  readonly client: SkyTermClient
  readonly t: (key: string) => string
  readonly useTheme: SnapshotSelectorHook<ThemeSnapshot>
}

export function SkyTermPanel({ client, t, useTheme }: SkyTermPanelProps): ReactElement {
  const [mode, setMode] = useState<'offline' | 'online'>('offline')
  const [serverId, setServerId] = useState<string | undefined>(undefined)
  const [skin, setSkin] = useState<SkinMode>('follow-dsh')

  const scheme = useTheme((s) => s.active.colorScheme)
  const cfg = client.config.getSnapshot()
  const snap = client.state.getSnapshot()

  // 首次挂载拉取配置，初始化默认值。
  useEffect(() => {
    void client.refreshConfig().then(() => {
      const c = client.config.getSnapshot()
      setMode(c.defaultMode)
      setSkin(c.skin)
    })
  }, [client])

  const theme = resolveTheme(skin, scheme)

  const connect = (): void => {
    void client.connect({ mode, serverId, cols: cfg.cols, rows: cfg.rows })
  }

  return (
    <div className={styles.panel}>
      <Toolbar
        mode={mode}
        status={snap.snapshot?.status ?? 'idle'}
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
        output={snap.output}
        theme={theme}
        fontSize={cfg.fontSize}
        cols={cfg.cols}
        rows={cfg.rows}
      />
      <CommandBar onSubmit={(line) => void client.send(line)} placeholder={t('commandPlaceholder')} />
      {mode === 'offline' ? <div className={styles.hint}>{t('offlineHint')}</div> : null}
    </div>
  )
}
