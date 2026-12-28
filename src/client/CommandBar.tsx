/**
 * 指令输入区（Claude Code 风格 composer）：
 * - 等宽输入 + `❯` 提示符 + 发送按钮，聚焦态高亮；
 * - 输入动词前缀弹出候选（动词 / 名称 / 语法），Tab 补全，↑↓ 选择，点击填入；
 * - 空输入或已进入参数时 ↑↓ 翻阅历史（localStorage 持久化）；
 * - 危险指令二次确认（再次回车或再点发送）。
 */

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactElement } from 'react'
import { completeVerb, isDangerous } from '../eterm/commands.ts'

interface CommandBarProps {
  readonly onSubmit: (line: string) => void
  readonly placeholder: string
  readonly disabled?: boolean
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

export function CommandBar({ onSubmit, placeholder, disabled = false }: CommandBarProps): ReactElement {
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>(loadHistory)
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [confirmDanger, setConfirmDanger] = useState(false)
  const [suggestIdx, setSuggestIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const suggestions = useMemo(() => {
    const v = value.trim()
    if (v.length === 0 || !VERB_PREFIX.test(v)) return []
    return completeVerb(v, 8)
  }, [value])

  useEffect(() => {
    setSuggestIdx(0)
  }, [value])

  useEffect(() => {
    if (!disabled) inputRef.current?.focus()
  }, [disabled])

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

  const onKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      submit()
      return
    }
    if (event.key === 'Tab') {
      if (suggestions.length > 0) {
        event.preventDefault()
        pickSuggestion(suggestions[0]!.verb)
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
  }, [submit, suggestions, pickSuggestion, history])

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
          onChange={(event) => { setValue(event.target.value); setConfirmDanger(false) }}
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
}
