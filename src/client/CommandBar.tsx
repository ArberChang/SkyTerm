/**
 * 指令输入区（Composer）：
 * - 等宽输入 + `❯` 提示符 + 发送按钮；
 * - 动词前缀候选弹层（动词 / 名称 / 语法），Tab 补全、↑↓ 选候选、点击填入；
 * - 历史持久化；Insert 切换插入/改写（改写模式覆盖后续字符）；
 * - 暴露命令式句柄供菜单/工具栏调用：insert / xmit / copy / cut / paste / undo / redo。
 */

import {
  forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState,
  type ChangeEvent, type KeyboardEvent, type ReactElement,
} from 'react'
import { completeVerb, isDangerous } from '../eterm/commands.ts'
import { HISTORY_LIMIT, loadHistory, saveHistory } from './history.ts'

export interface CommandBarHandle {
  focus(): void
  insert(text: string): void
  xmit(): void
  copy(): Promise<boolean>
  cut(): Promise<boolean>
  paste(): Promise<boolean>
  undo(): Promise<boolean>
  redo(): Promise<boolean>
}

interface CommandBarProps {
  readonly onSubmit: (line: string) => void
  readonly placeholder: string
  readonly disabled?: boolean
  readonly onOverwriteChange?: (overwrite: boolean) => void
  /** 由「设置 → 放置TAB STOP」在终端列上放置的停靠列（1 起始），Tab 时光标跳转。 */
  readonly tabStops?: readonly number[]
}

export interface CommandBarHandle {
  focus(): void
  insert(text: string): void
  xmit(): void
  copy(): Promise<boolean>
  cut(): Promise<boolean>
  paste(): Promise<boolean>
  undo(): Promise<boolean>
  redo(): Promise<boolean>
}

interface CommandBarProps {
  readonly onSubmit: (line: string) => void
  readonly placeholder: string
  readonly disabled?: boolean
  readonly onOverwriteChange?: (overwrite: boolean) => void
  /** 由「设置 → 放置TAB STOP」在终端列上放置的停靠列（1 起始），Tab 时光标跳转。 */
  readonly tabStops?: readonly number[]
}

const HISTORY_KEY = 'skyterm.history.v1'
const HISTORY_LIMIT = 200
const VERB_PREFIX = /^[$@A-Za-z]+$/

function loadHistory(): string[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is string => typeof item === 'string').slice(0, HISTORY_LIMIT)
  } catch {
    return []
  }
}

function saveHistory(history: string[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, HISTORY_LIMIT)))
  } catch {
    // 存储不可用时忽略（隐私模式等）。
  }
}

export const CommandBar = forwardRef<CommandBarHandle, CommandBarProps>(function CommandBar(
  { onSubmit, placeholder, disabled = false, onOverwriteChange, tabStops = [] },
  ref,
): ReactElement {
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>(loadHistory)
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [confirmDanger, setConfirmDanger] = useState(false)
  const [suggestIdx, setSuggestIdx] = useState(0)
  const [overwrite, setOverwrite] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const suggestions = useMemo(() => {
    const v = value.trim()
    if (v.length === 0 || !VERB_PREFIX.test(v)) return []
    return completeVerb(v, 8)
  }, [value])

  useEffect(() => { setSuggestIdx(0) }, [value])

  const submit = useCallback(() => {
    if (disabled) return
    const line = value.trim()
    if (!line) return
    if (isDangerous(line) && !confirmDanger) {
      setConfirmDanger(true)
      return
    }
    onSubmit(line)
    setHistory((prev) => {
      const next = [line, ...prev.filter((item) => item !== line)].slice(0, HISTORY_LIMIT)
      saveHistory(next)
      return next
    })
    setValue('')
    setHistoryIdx(-1)
    setConfirmDanger(false)
  }, [value, disabled, confirmDanger, onSubmit])

  const pickSuggestion = useCallback((verb: string) => {
    const filled = verb === '@' || verb.startsWith('$$') ? verb : `${verb}:`
    setValue(filled)
    setConfirmDanger(false)
    inputRef.current?.focus()
  }, [])

  // 供 Edit 菜单 / 工具栏与设置菜单使用的命令式操作。
  const insertText = useCallback((text: string) => {
    const el = inputRef.current
    const start = el?.selectionStart ?? value.length
    const end = el?.selectionEnd ?? value.length
    setValue(value.slice(0, start) + text + value.slice(end))
    setConfirmDanger(false)
    requestAnimationFrame(() => {
      el?.focus()
      const pos = start + text.length
      try { el?.setSelectionRange(pos, pos) } catch { /* ignore */ }
    })
  }, [value])

  const copySelection = useCallback(async (cut: boolean): Promise<boolean> => {
    const el = inputRef.current
    if (!el) return false
    const start = el.selectionStart ?? 0
    const end = el.selectionEnd ?? 0
    if (end <= start) return false
    const text = value.slice(start, end)
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      el.focus()
      el.setSelectionRange(start, end)
      if (!document.execCommand('copy')) return false
    }
    if (cut) {
      setValue(value.slice(0, start) + value.slice(end))
      requestAnimationFrame(() => { el.focus(); el.setSelectionRange(start, start) })
    }
    return true
  }, [value])

  useImperativeHandle(ref, (): CommandBarHandle => ({
    focus: () => inputRef.current?.focus(),
    insert: insertText,
    xmit: submit,
    copy: () => copySelection(false),
    cut: () => copySelection(true),
    paste: async () => {
      const el = inputRef.current
      if (!el) return false
      try {
        const text = await navigator.clipboard.readText()
        insertText(text)
        return true
      } catch {
        return false
      }
    },
    undo: async () => {
      const el = inputRef.current
      el?.focus()
      return document.execCommand('undo')
    },
    redo: async () => {
      const el = inputRef.current
      el?.focus()
      return document.execCommand('redo')
    },
  }), [insertText, submit, copySelection])

  const onChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value
    setConfirmDanger(false)
    if (overwrite && next.length === value.length + 1) {
      const caret = event.target.selectionStart ?? next.length
      const inserted = next[caret - 1] ?? ''
      const merged = value.slice(0, caret - 1) + inserted + value.slice(caret)
      setValue(merged.length > 0 ? merged : next)
      return
    }
    setValue(next)
  }, [overwrite, value])

  const onKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      submit()
      return
    }
    if (event.key === 'Insert') {
      event.preventDefault()
      const el = inputRef.current
      if (el) {
        const start = el.selectionStart ?? value.length
        const end = el.selectionEnd ?? value.length
        const next = !overwrite
        setOverwrite(next)
        onOverwriteChange?.(next)
        if (next && end > start) {
          // 进入改写模式时，把选中文本替换为空（后续输入覆盖）。
          setValue(value.slice(0, start) + value.slice(end))
          requestAnimationFrame(() => el.setSelectionRange(start, start))
        }
      }
      return
    }
    if (event.key === 'Tab') {
      if (suggestions.length > 0) {
        event.preventDefault()
        pickSuggestion(suggestions[0]!.verb)
        return
      }
      if (tabStops.length > 0) {
        event.preventDefault()
        const el = inputRef.current
        if (!el) return
        const caret = el.selectionStart ?? value.length
        const stops = tabStops.map((col) => col - 1).sort((a, b) => a - b)
        const next = stops.find((stop) => stop > caret)
        const target = Math.min(next ?? stops[0] ?? caret, value.length)
        el.focus()
        el.setSelectionRange(target, target)
      }
      return
    }
    if (event.key === 'Escape') {
      if (suggestions.length > 0) { event.preventDefault(); setValue('') }
      return
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const down = event.key === 'ArrowDown'
      if (suggestions.length > 1) {
        event.preventDefault()
        setSuggestIdx((idx) => {
          const next = down ? idx + 1 : idx - 1
          if (next < 0) return suggestions.length - 1
          if (next >= suggestions.length) return 0
          return next
        })
        return
      }
      if (history.length === 0) return
      event.preventDefault()
      if (down) {
        setHistoryIdx((idx) => {
          const next = Math.max(idx - 1, -1)
          setValue(next === -1 ? '' : history[next] ?? '')
          return next
        })
      } else {
        setHistoryIdx((idx) => {
          const next = Math.min(idx + 1, history.length - 1)
          setValue(history[next] ?? '')
          return next
        })
      }
    }
  }, [submit, suggestions, pickSuggestion, history, overwrite, onOverwriteChange, value, tabStops])

  return (
    <div className="skyterm-composer">
      {suggestions.length > 0 ? (
        <div className="skyterm-suggest" role="listbox" aria-label="指令候选">
          {suggestions.map((c, idx) => (
            <button
              key={`${c.domain}-${c.verb}`}
              type="button"
              role="option"
              aria-selected={idx === suggestIdx}
              data-active={idx === suggestIdx}
              className="skyterm-suggest-item"
              onMouseEnter={() => setSuggestIdx(idx)}
              onMouseDown={(e) => { e.preventDefault(); pickSuggestion(c.verb) }}
            >
              <span className="skyterm-suggest-verb">{c.verb}</span>
              <span className="skyterm-suggest-name">{c.name}</span>
              <span className="skyterm-suggest-syntax">{c.syntax}</span>
            </button>
          ))}
        </div>
      ) : null}

      {confirmDanger ? (
        <div className="skyterm-danger">危险指令：再次回车确认执行（输入任意字符可取消）</div>
      ) : null}

      <div className="skyterm-inputrow" data-disabled={disabled}>
        <span className="skyterm-prompt" aria-hidden="true">❯</span>
        <input
          ref={inputRef}
          className="skyterm-commandinput"
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onChange={onChange}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          aria-label="ETERM 指令输入"
        />
        <button
          type="button"
          className="skyterm-btn skyterm-btn-primary"
          onClick={submit}
          disabled={disabled || value.trim().length === 0}
        >发送</button>
      </div>
    </div>
  )
})
