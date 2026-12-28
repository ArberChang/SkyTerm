/**
 * 终端画布：xterm.js 黑屏渲染，消费客户端服务的 output 流。
 *
 * 输入输出模型（design.md §4.3）：命令栏独立于画布，本组件只做渲染；
 * 输出增量写入，scrollback 保留，选区可复制。
 */

import { useEffect, useRef, type ReactElement } from 'react'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import { SearchAddon } from '@xterm/addon-search'
import type { SkyTermTheme } from '../types.ts'
import { toXtermTheme } from './theme.ts'
import styles from './client.module.css'

interface TerminalCanvasProps {
  readonly output: string
  readonly theme: SkyTermTheme
  readonly fontSize: number
  readonly cols: number
  readonly rows: number
}

export function TerminalCanvas({ output, theme, fontSize, cols, rows }: TerminalCanvasProps): ReactElement {
  const containerRef = useRef<HTMLDivElement>(null)
  const termRef = useRef<Terminal | null>(null)
  const fitRef = useRef<FitAddon | null>(null)

  // 初始化终端。
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const term = new Terminal({
      cols, rows, fontSize, fontFamily: theme.fontFamily,
      cursorBlink: true, scrollback: 10_000, theme: toXtermTheme(theme),
      convertEol: false,
    })
    const fit = new FitAddon()
    const search = new SearchAddon()
    term.loadAddon(fit)
    term.loadAddon(search)
    term.open(container)
    fit.fit()
    term.write('\x1b[1mSKYTERM — ETERM SIMULATION TERMINAL\x1b[0m\r\n')
    termRef.current = term
    fitRef.current = fit

    const onResize = (): void => { try { fit.fit() } catch { /* ignore */ } }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      term.dispose()
      termRef.current = null
      fitRef.current = null
    }
    // 初始化只跑一次；主题/字号变更走下方 effect。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 增量写入输出。
  useEffect(() => {
    const term = termRef.current
    if (!term) return
    // 简化：对比上次长度做增量写入。
    const last = (term as Terminal & { __skytermLen?: number })
    const prevLen = last.__skytermLen ?? 0
    if (output.length > prevLen) {
      term.write(output.slice(prevLen))
    }
    last.__skytermLen = output.length
  }, [output])

  // 主题/字号/尺寸变更即时生效，不重建会话。
  useEffect(() => {
    const term = termRef.current
    if (!term) return
    term.options.fontSize = fontSize
    term.options.fontFamily = theme.fontFamily
    term.options.theme = toXtermTheme(theme)
  }, [theme, fontSize])

  return <div ref={containerRef} className={styles.canvas} />
}
