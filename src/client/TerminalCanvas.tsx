/**
 * 终端画布：xterm.js 渲染，消费宿主 SSE 回推的 output 流。
 *
 * - 输出按增量写入；会话切换 / 清屏时重置；
 * - 主题、字号即时生效；ResizeObserver + rAF 节流 fit；
 * - 向父组件报告光标行列（状态栏 行/列）、暴露选区 API（编辑复制）、
 *   支持"放置 SOE / TAB STOP"时的网格点击坐标上报。
 */

import { useEffect, useRef, type ReactElement } from 'react'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import type { SkyTermTheme } from '../types.ts'
import { toXtermTheme } from './theme.ts'

const DEFAULT_MONO = '"JetBrains Mono", "SF Mono", "SFMono-Regular", Menlo, Consolas, "PingFang SC", monospace'
const WELCOME = '\x1b[2mSkyTerm · ETERM 黑屏仿真终端 — 离线练习默认就绪；在线业务请在顶部选择服务器并连接。\x1b[0m\r\n\r\n'

export interface TerminalApi {
  getSelection(): string
  clearSelection(): void
  focus(): void
}

interface TerminalCanvasProps {
  readonly output: string
  readonly theme: SkyTermTheme
  readonly fontSize: number
  readonly cols: number
  readonly rows: number
  readonly sessionId?: string
  readonly clearKey?: number
  readonly onCursor?: (row: number, col: number) => void
  readonly onApi?: (api: TerminalApi | null) => void
  readonly onGridClick?: (row: number, col: number) => void
}

export function TerminalCanvas({
  output, theme, fontSize, cols, rows, sessionId, clearKey, onCursor, onApi, onGridClick,
}: TerminalCanvasProps): ReactElement {
  const containerRef = useRef<HTMLDivElement>(null)
  const termRef = useRef<Terminal | null>(null)
  const writtenRef = useRef(0)
  const sessionRef = useRef<string | undefined>(sessionId)
  const clearRef = useRef(clearKey ?? 0)
  const outputRef = useRef(output)
  outputRef.current = output
  const onCursorRef = useRef(onCursor)
  onCursorRef.current = onCursor
  const onApiRef = useRef(onApi)
  onApiRef.current = onApi
  const onGridClickRef = useRef(onGridClick)
  onGridClickRef.current = onGridClick

  // 初始化终端（只跑一次）。
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const term = new Terminal({
      cols,
      rows,
      fontSize,
      fontFamily: theme.fontFamily ?? DEFAULT_MONO,
      cursorBlink: true,
      cursorStyle: 'bar',
      scrollback: 10_000,
      disableStdin: true,
      convertEol: false,
      theme: toXtermTheme(theme),
    })
    const fit = new FitAddon()
    term.loadAddon(fit)
    term.open(container)
    term.write(WELCOME)
    termRef.current = term
    writtenRef.current = 0

    const reportCursor = (): void => {
      onCursorRef.current?.(term.buffer.active.cursorY + 1, term.buffer.active.cursorX + 1)
    }
    const cursorDisposable = term.onCursorMove(reportCursor)

    const api: TerminalApi = {
      getSelection: () => term.getSelection(),
      clearSelection: () => term.clearSelection(),
      focus: () => container.focus(),
    }
    onApiRef.current?.(api)

    const onClick = (event: MouseEvent): void => {
      if (!onGridClickRef.current) return
      const screen = container.querySelector('.xterm-screen')
      const rect = (screen ?? container).getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const col = Math.min(term.cols, Math.max(1, Math.floor(((event.clientX - rect.left) / rect.width) * term.cols) + 1))
      const row = Math.min(term.rows, Math.max(1, Math.floor(((event.clientY - rect.top) / rect.height) * term.rows) + 1))
      onGridClickRef.current(row, col)
    }
    container.addEventListener('click', onClick)

    const safeFit = (): void => {
      if (container.clientWidth < 20 || container.clientHeight < 20) return
      try { fit.fit() } catch { /* 容器隐藏或尺寸为 0 时忽略 */ }
    }
    safeFit()
    reportCursor()

    let raf = 0
    const scheduleFit = (): void => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(safeFit)
    }
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleFit) : undefined
    observer?.observe(container)
    window.addEventListener('resize', scheduleFit)

    return () => {
      cancelAnimationFrame(raf)
      observer?.disconnect()
      window.removeEventListener('resize', scheduleFit)
      container.removeEventListener('click', onClick)
      cursorDisposable.dispose()
      onApiRef.current?.(null)
      term.dispose()
      termRef.current = null
    }
    // 初始尺寸/主题只取首帧；后续变更走下方 effect。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 输出增量写入；会话切换或输出回退时重置屏幕。
  useEffect(() => {
    const term = termRef.current
    if (!term) return
    if (sessionRef.current !== sessionId) {
      sessionRef.current = sessionId
      term.reset()
      writtenRef.current = 0
    }
    if (output.length < writtenRef.current) {
      term.reset()
      writtenRef.current = 0
    }
    if (output.length > writtenRef.current) {
      term.write(output.slice(writtenRef.current))
      writtenRef.current = output.length
    }
  }, [output, sessionId])

  // 清屏。
  useEffect(() => {
    if (clearKey === undefined || clearKey === clearRef.current) return
    clearRef.current = clearKey
    const term = termRef.current
    if (!term) return
    term.clear()
    term.write(WELCOME)
    writtenRef.current = outputRef.current.length
  }, [clearKey])

  // 主题 / 字号变更即时生效。
  useEffect(() => {
    const term = termRef.current
    if (!term) return
    term.options.fontSize = fontSize
    term.options.fontFamily = theme.fontFamily ?? DEFAULT_MONO
    term.options.theme = toXtermTheme(theme)
  }, [theme, fontSize])

  return <div ref={containerRef} className="skyterm-canvas" />
}
