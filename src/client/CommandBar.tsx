/**
 * 指令输入栏：ETERM 指令补全、历史翻阅与提交。
 *
 * - Tab 补全（前缀匹配动词词典）
 * - ↑↓ 翻阅历史，Ctrl+R 增量搜索（简化实现）
 * - 回车提交，走客户端服务 send
 */

import { useCallback, useRef, useState, type KeyboardEvent, type ReactElement } from 'react'
import { completeVerb, isDangerous } from '../eterm/commands.ts'
import styles from './client.module.css'

interface CommandBarProps {
  readonly onSubmit: (line: string) => void
  readonly placeholder: string
}

const HISTORY_LIMIT = 200

export function CommandBar({ onSubmit, placeholder }: CommandBarProps): ReactElement {
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [danger, setDanger] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const submit = useCallback(() => {
    const line = value.trim()
    if (!line) return
    if (isDangerous(line) && !confirm) {
      setDanger(true)
      setConfirm(true)
      return
    }
    onSubmit(line)
    setHistory((prev) => [line, ...prev].slice(0, HISTORY_LIMIT))
    setValue('')
    setHistoryIdx(-1)
    setDanger(false)
    setConfirm(false)
  }, [value, confirm, onSubmit])

  const onKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      submit()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHistoryIdx((idx) => {
        const next = Math.min(idx + 1, history.length - 1)
        if (history[next]) setValue(history[next])
        return next
      })
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHistoryIdx((idx) => {
        const next = Math.max(idx - 1, -1)
        setValue(next === -1 ? '' : history[next] ?? '')
        return next
      })
    } else if (event.key === 'Tab') {
      event.preventDefault()
      const candidates = completeVerb(value)
      if (candidates.length === 1) {
        setValue(`${candidates[0]!.verb}:`)
      } else if (candidates.length > 1) {
        // 取公共前缀
        let common = candidates[0]!.verb
        for (const c of candidates.slice(1)) {
          while (!c.verb.startsWith(common)) common = common.slice(0, -1)
        }
        if (common.length > value.length) setValue(common)
      }
    }
  }, [submit, history, value])

  return (
    <div className={styles.commandBar}>
      {danger && confirm ? (
        <span className={styles.dangerHint}>危险指令，再次回车确认执行</span>
      ) : null}
      <input
        ref={inputRef}
        className={styles.commandInput}
        value={value}
        placeholder={placeholder}
        onChange={(event) => { setValue(event.target.value); setConfirm(false) }}
        onKeyDown={onKeyDown}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
      />
    </div>
  )
}
