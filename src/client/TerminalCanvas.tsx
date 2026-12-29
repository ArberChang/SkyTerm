/**
 * 终端画布：xterm.js 渲染 + 黑屏内联命令行编辑（终端内任何位置可直接键入）。
 *
 * - 内联编辑：可打印字符 / Backspace / Delete / ←→ / Home End / Ctrl+C / Ctrl+L /
 *   Ctrl+U / Ctrl+A / Ctrl+E / Tab 补全（无候选时跳 TAB STOP）/ Insert 切换改写；
 *   ↑↓ 翻阅历史（与快捷「历史 ▾」共用 localStorage 历史），历史填入后需手动 Enter 才发送。
 * - 对外 API：选区读取 / 清选区 / 聚焦 / setInputLine / insertText / submitText / getInputLine / undo / redo / xmit。
 * - 光标行列上报（状态栏 行/列）、网格点击上报（放置 SOE / TAB STOP）。
 * - 主题、字号即时生效；ResizeObserver + rAF 节流 fit。
 */

import { useEffect, useRef, type ReactElement } from 'react'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import type { SkyTermTheme } from '../types.ts'
import { toXtermTheme } from './theme.ts'
import { completeVerb } from '../eterm/commands.ts'
import { loadHistory, pushHistory } from './history.ts'
import type { BatchBinding, KeyBinding } from './ParamSettings.ts'

const DEFAULT_MONO = '"JetBrains Mono", "SF Mono", "SFMono-Regular", Menlo, Consolas, "PingFang SC", monospace'
const WELCOME = '\x1b[2mSkyTerm · ETERM 黑屏仿真终端 — 离线练习默认就绪；在线业务请在顶部选择服务器并连接。\x1b[0m\r\n\r\n'
const PROMPT = '\x1b[1m❯\x1b[0m '
const UNDO_LIMIT = 200

export interface TerminalApi {
  getSelection(): string
  clearSelection(): void
  focus(): void
  setInputLine(text: string): void
  insertText(text: string): void
  /** 在提示符行写入 text 并提交（工具栏封口回调 / 批处理 / 批量姓名等外部发送）。 */
  submitText(text: string): void
  getInputLine(): string
  undo(): boolean
  redo(): boolean
  xmit(): void
}

interface TerminalCanvasProps {
  readonly output: string
  readonly theme: SkyTermTheme
  readonly fontSize: number
  readonly cols: number
  readonly rows: number
  readonly sessionId?: string
  readonly clearKey?: number
  readonly interactive?: boolean
  readonly tabStops?: readonly number[]
  readonly onSubmit?: (line: string) => void
  readonly onCursor?: (row: number, col: number) => void
  readonly onApi?: (api: TerminalApi | null) => void
  readonly onGridClick?: (row: number, col: number) => void
  readonly onOverwriteChange?: (overwrite: boolean) => void
  /** xterm 回看历史行数（由「保留历史屏幕数 × 每屏行数」得出）。 */
  readonly scrollback?: number
  /** 键盘设定：动作 → 快捷键。 */
  readonly keymap?: readonly KeyBinding[]
  /** 批处理设定：快捷键 → 一条指令。 */
  readonly batch?: readonly BatchBinding[]
  /** 命中批处理快捷键时回调，由主面板发送到当前会话。 */
  readonly onBatchRun?: (binding: BatchBinding) => void
}

/** 中日韩全角字符宽度按 2 列计算，用于行内编辑光标定位。 */
function isWide(ch: string): boolean {
  const cp = ch.codePointAt(0) ?? 0
  return (cp >= 0x1100 && cp <= 0x115f) || (cp >= 0x2e80 && cp <= 0xa4cf) || (cp >= 0xac00 && cp <= 0xd7a3)
    || (cp >= 0xf900 && cp <= 0xfaff) || (cp >= 0xfe30 && cp <= 0xfe4f) || (cp >= 0xff00 && cp <= 0xff60)
    || (cp >= 0xffe0 && cp <= 0xffe6) || (cp >= 0x20000 && cp <= 0x3fffd)
}

function displayWidth(text: string): number {
  let width = 0
  for (const ch of text) width += isWide(ch) ? 2 : 1
  return width
}

export function TerminalCanvas({
  output, theme, fontSize, cols, rows, sessionId, clearKey, interactive = false, tabStops = [],
  onSubmit, onCursor, onApi, onGridClick, onOverwriteChange, scrollback = 10_000, keymap = [], batch = [], onBatchRun,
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
  const onSubmitRef = useRef(onSubmit)
  onSubmitRef.current = onSubmit
  const onOverwriteRef = useRef(onOverwriteChange)
  onOverwriteRef.current = onOverwriteChange
  const interactiveRef = useRef(interactive)
  interactiveRef.current = interactive
  const tabStopsRef = useRef(tabStops)
  tabStopsRef.current = tabStops
  const keymapRef = useRef(keymap)
  keymapRef.current = keymap
  const batchRef = useRef(batch)
  batchRef.current = batch
  const onBatchRunRef = useRef(onBatchRun)
  onBatchRunRef.current = onBatchRun

  // 内联命令行状态。
  const lineRef = useRef('')
  const caretRef = useRef(0)
  const histIdxRef = useRef(-1)
  const draftRef = useRef('')
  const overwriteRef = useRef(false)
  const undoStackRef = useRef<string[]>([])
  const redoStackRef = useRef<string[]>([])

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
      scrollback: Math.max(100, Math.min(200_000, scrollback)),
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

    // —— 内联编辑 ——
    const redrawLine = (): void => {
      term.write('\r\x1b[2K')
      term.write(PROMPT + lineRef.current)
      const back = displayWidth(lineRef.current.slice(caretRef.current))
      if (back > 0) term.write(`\x1b[${back}D`)
      reportCursor()
    }

    const pushUndo = (): void => {
      undoStackRef.current.push(lineRef.current)
      if (undoStackRef.current.length > UNDO_LIMIT) undoStackRef.current.shift()
      redoStackRef.current = []
    }

    /** 替换整行并重绘（记录撤销栈）。 */
    const replaceLine = (next: string, caret = next.length): void => {
      if (next === lineRef.current && caret === caretRef.current) return
      pushUndo()
      lineRef.current = next
      caretRef.current = caret
      histIdxRef.current = -1
      redrawLine()
    }

    const resetLineState = (): void => {
      lineRef.current = ''
      caretRef.current = 0
      histIdxRef.current = -1
      draftRef.current = ''
      undoStackRef.current = []
      redoStackRef.current = []
    }

    const submitLine = (): void => {
      const value = lineRef.current.trim()
      if (value.length === 0) { redrawLine(); return }
      // 提交后先擦除当前提示符行（不再显示输入过的指令），直接输出主机结果。
      term.write('\r\x1b[2K')
      resetLineState()
      pushHistory(value)
      onSubmitRef.current?.(value)
      reportCursor()
    }

    const historyPrev = (): void => {
      const history = loadHistory()
      if (history.length === 0) return
      if (histIdxRef.current === -1) {
        draftRef.current = lineRef.current
        histIdxRef.current = history.length - 1
      } else {
        histIdxRef.current = Math.max(0, histIdxRef.current - 1)
      }
      replaceLine(history[histIdxRef.current] ?? '')
    }

    const historyNext = (): void => {
      if (histIdxRef.current === -1) return
      const history = loadHistory()
      if (histIdxRef.current >= history.length - 1) {
        histIdxRef.current = -1
        replaceLine(draftRef.current)
      } else {
        histIdxRef.current += 1
        replaceLine(history[histIdxRef.current] ?? '')
      }
    }

    const eraseBack = (): void => {
      const caret = caretRef.current
      if (caret <= 0) return
      let start = caret - 1
      const code = lineRef.current.charCodeAt(start)
      if (code >= 0xdc00 && code <= 0xdfff && start > 0) start -= 1
      replaceLine(lineRef.current.slice(0, start) + lineRef.current.slice(caret), start)
    }

    const deleteForward = (): void => {
      const caret = caretRef.current
      const line = lineRef.current
      if (caret >= line.length) return
      let end = caret + 1
      const code = line.charCodeAt(caret)
      if (code >= 0xd800 && code <= 0xdbff && end < line.length) end += 1
      replaceLine(line.slice(0, caret) + line.slice(end), caret)
    }

    const moveLeft = (): void => {
      if (caretRef.current <= 0) return
      let next = caretRef.current - 1
      const code = lineRef.current.charCodeAt(next)
      if (code >= 0xdc00 && code <= 0xdfff && next > 0) next -= 1
      caretRef.current = next
      redrawLine()
    }

    const moveRight = (): void => {
      const line = lineRef.current
      if (caretRef.current >= line.length) return
      let next = caretRef.current + 1
      const code = line.charCodeAt(caretRef.current)
      if (code >= 0xd800 && code <= 0xdbff && next < line.length) next += 1
      caretRef.current = next
      redrawLine()
    }

    const toggleOverwrite = (): void => {
      overwriteRef.current = !overwriteRef.current
      onOverwriteRef.current?.(overwriteRef.current)
    }

    const completeInline = (): void => {
      const raw = lineRef.current
      const candidates = /^[$@A-Za-z]+$/.test(raw) ? completeVerb(raw, 8) : []
      if (candidates.length > 0) {
        let common = candidates[0]!.verb
        for (const c of candidates.slice(1)) {
          while (!c.verb.startsWith(common)) common = common.slice(0, -1)
        }
        let filled: string
        if (candidates.length === 1) {
          const verb = candidates[0]!.verb
          filled = verb === '@' || verb.startsWith('$$') ? verb : `${verb}:`
        } else if (common.length > raw.length) {
          filled = common
        } else {
          const verb = candidates[0]!.verb
          filled = verb === '@' || verb.startsWith('$$') ? verb : `${verb}:`
        }
        replaceLine(filled)
        return
      }
      // 无候选动词时，若放置过 TAB STOP 则跳到下一个停靠列。
      const stops = [...tabStopsRef.current].sort((a, b) => a - b)
      if (stops.length === 0) return
      const caret = caretRef.current
      const target = stops.map((col) => Math.max(0, col - 1)).find((pos) => pos > caret) ?? Math.max(0, stops[0]! - 1)
      caretRef.current = Math.min(target, lineRef.current.length)
      redrawLine()
    }

    const sequences: readonly [string, () => void][] = [
      ['\x1b[A', historyPrev], ['\x1bOA', historyPrev],
      ['\x1b[B', historyNext], ['\x1bOB', historyNext],
      ['\x1b[C', moveRight], ['\x1bOC', moveRight],
      ['\x1b[D', moveLeft], ['\x1bOD', moveLeft],
      ['\x1b[3~', deleteForward],
      ['\x1b[2~', toggleOverwrite],
      ['\x1b[H', (): void => { caretRef.current = 0; redrawLine() }],
      ['\x1bOH', (): void => { caretRef.current = 0; redrawLine() }],
      ['\x1b[1~', (): void => { caretRef.current = 0; redrawLine() }],
      ['\x1b[F', (): void => { caretRef.current = lineRef.current.length; redrawLine() }],
      ['\x1bOF', (): void => { caretRef.current = lineRef.current.length; redrawLine() }],
      ['\x1b[4~', (): void => { caretRef.current = lineRef.current.length; redrawLine() }],
    ]

    const dataDisposable = term.onData((chunk: string) => {
      if (!interactiveRef.current) return
      let i = 0
      while (i < chunk.length) {
        const rest = chunk.slice(i)
        const matched = sequences.find(([seq]) => rest.startsWith(seq))
        if (matched) {
          i += matched[0].length
          matched[1]()
          continue
        }
        if (rest.startsWith('\x1b')) {
          const escape = /^\x1b(?:\[[0-9;?]*[A-Za-z~]|O[A-Za-z]|.)/.exec(rest)
          i += escape ? escape[0].length : 1
          continue
        }
        const cp = chunk.codePointAt(i) ?? 0
        const ch = String.fromCodePoint(cp)
        i += ch.length
        if (ch === '\r' || ch === '\n') { submitLine(); continue }
        if (ch === '\x7f' || ch === '\b') { eraseBack(); continue }
        if (ch === '\t') { completeInline(); continue }
        if (ch === '\x03') {
          replaceLine('')
          term.write('^C\r\n')
          redrawLine()
          continue
        }
        if (ch === '\x0c') { term.clear(); resetLineState(); redrawLine(); continue }
        if (ch === '\x0b') { replaceLine(lineRef.current.slice(0, caretRef.current), caretRef.current); continue }
        if (ch === '\x15') { replaceLine(''); continue }
        if (ch === '\x01') { caretRef.current = 0; redrawLine(); continue }
        if (ch === '\x05') { caretRef.current = lineRef.current.length; redrawLine(); continue }
        if (ch >= ' ' && ch !== '\x7f') {
          const caret = caretRef.current
          const line = lineRef.current
          if (overwriteRef.current && caret < line.length) {
            let end = caret + 1
            const code = line.charCodeAt(caret)
            if (code >= 0xd800 && code <= 0xdbff && end < line.length) end += 1
            replaceLine(line.slice(0, caret) + ch + line.slice(end), caret + ch.length)
          } else {
            replaceLine(line.slice(0, caret) + ch + line.slice(caret), caret + ch.length)
          }
        }
      }
    })

    /** 执行键盘设定里的动作（func 与 KEY_ACTIONS 对应）。 */
    const runKeyAction = (func: string): void => {
      if (func === 'DUPLICATE_LINE') {
        const history = loadHistory()
        const latest = history[0]
        if (latest) replaceLine(latest)
        return
      }
      if (func === 'ERASE_ALL') { term.clear(); redrawLine(); return }
      if (func === 'ERASE_WHOLELINE') { replaceLine(''); return }
      if (func === 'ERASE_TO_LINEEND') { replaceLine(lineRef.current.slice(0, caretRef.current), caretRef.current); return }
    }

    /** 键盘事件 → 规范快捷键文本（与 ParamSettings.normalizeHotkey 输出一致）。 */
    const comboFromEvent = (event: KeyboardEvent): string => {
      const raw = event.key
      if (raw === 'Control' || raw === 'Alt' || raw === 'Shift' || raw === 'Meta' || raw === 'OS') return ''
      const key = raw.length === 1 ? raw.toUpperCase() : raw
      const parts: string[] = []
      if (event.ctrlKey) parts.push('Ctrl')
      if (event.altKey) parts.push('Alt')
      if (event.shiftKey) parts.push('Shift')
      parts.push(key)
      return parts.join('+')
    }

    // 键盘设定 / 批处理快捷键：在 xterm 处理前拦截，命中则执行并阻止字符送往终端。
    term.attachCustomKeyEventHandler((event: KeyboardEvent): boolean => {
      if (!interactiveRef.current || event.type !== 'keydown') return true
      const combo = comboFromEvent(event).toUpperCase()
      if (!combo) return true
      const keyHit = keymapRef.current.find((k) => k.key.toUpperCase() === combo)
      if (keyHit) {
        event.preventDefault()
        runKeyAction(keyHit.func)
        return false
      }
      const batchHit = batchRef.current.find((b) => b.key.toUpperCase() === combo && b.content.trim().length > 0)
      if (batchHit) {
        event.preventDefault()
        onBatchRunRef.current?.(batchHit)
        return false
      }
      return true
    })

    const api: TerminalApi = {
      getSelection: () => term.getSelection(),
      clearSelection: () => term.clearSelection(),
      focus: () => term.focus(),
      setInputLine: (text: string) => {
        replaceLine(text)
        term.focus()
      },
      insertText: (text: string) => {
        const caret = caretRef.current
        const line = lineRef.current
        replaceLine(line.slice(0, caret) + text + line.slice(caret), caret + text.length)
        term.focus()
      },
      submitText: (text: string) => {
        lineRef.current = text
        caretRef.current = text.length
        submitLine()
      },
      getInputLine: () => lineRef.current,
      undo: () => {
        const prev = undoStackRef.current.pop()
        if (prev === undefined) return false
        redoStackRef.current.push(lineRef.current)
        lineRef.current = prev
        caretRef.current = prev.length
        redrawLine()
        return true
      },
      redo: () => {
        const next = redoStackRef.current.pop()
        if (next === undefined) return false
        undoStackRef.current.push(lineRef.current)
        lineRef.current = next
        caretRef.current = next.length
        redrawLine()
        return true
      },
      xmit: () => { submitLine() },
    }
    onApiRef.current?.(api)

    const onMouseDown = (): void => { if (interactiveRef.current) term.focus() }
    container.addEventListener('mousedown', onMouseDown)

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
      container.removeEventListener('mousedown', onMouseDown)
      container.removeEventListener('click', onClick)
      dataDisposable.dispose()
      cursorDisposable.dispose()
      onApiRef.current?.(null)
      term.dispose()
      termRef.current = null
    }
    // 初始化只跑一次；尺寸/主题/交互状态变更走下方 effect。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 交互开关：只有当前活动且已连接的终端接收键盘输入。
  useEffect(() => {
    interactiveRef.current = interactive
    const term = termRef.current
    if (!term) return
    term.options.disableStdin = !interactive
    if (interactive) {
      const raf = requestAnimationFrame(() => { try { term.focus() } catch { /* ignore */ } })
      return () => cancelAnimationFrame(raf)
    }
    return undefined
  }, [interactive])

  // 输出增量写入；会话切换或输出回退时重置屏幕与内联输入。
  useEffect(() => {
    const term = termRef.current
    if (!term) return
    if (sessionRef.current !== sessionId) {
      sessionRef.current = sessionId
      term.reset()
      writtenRef.current = 0
      lineRef.current = ''
      caretRef.current = 0
      histIdxRef.current = -1
      draftRef.current = ''
      undoStackRef.current = []
      redoStackRef.current = []
      overwriteRef.current = false
      onOverwriteRef.current?.(false)
    }
    if (output.length < writtenRef.current) {
      term.reset()
      writtenRef.current = 0
      lineRef.current = ''
      caretRef.current = 0
    }
    if (output.length > writtenRef.current) {
      term.write(output.slice(writtenRef.current))
      writtenRef.current = output.length
    }
  }, [output, sessionId])

  // 清屏：重置并在末尾补提示符，保证仍可继续输入。
  useEffect(() => {
    if (clearKey === undefined || clearKey === clearRef.current) return
    clearRef.current = clearKey
    const term = termRef.current
    if (!term) return
    term.clear()
    lineRef.current = ''
    caretRef.current = 0
    histIdxRef.current = -1
    undoStackRef.current = []
    redoStackRef.current = []
    term.write(WELCOME + PROMPT)
    writtenRef.current = outputRef.current.length
  }, [clearKey])

  // 回看历史行数随「保留历史屏幕数」变化即时生效。
  useEffect(() => {
    const term = termRef.current
    if (!term) return
    term.options.scrollback = Math.max(100, Math.min(200_000, scrollback))
  }, [scrollback])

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
