/** 指令历史持久化（终端内联输入与底部 composer 共用同一份历史）。 */

export const HISTORY_KEY = 'skyterm.history.v1'
export const HISTORY_LIMIT = 200

export function loadHistory(): string[] {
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

export function saveHistory(history: string[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, HISTORY_LIMIT)))
  } catch {
    // 存储不可用（隐私模式等）时忽略。
  }
}

/** 新指令置顶、去重并持久化，返回最新历史。 */
export function pushHistory(line: string): string[] {
  const next = [line, ...loadHistory().filter((item) => item !== line)].slice(0, HISTORY_LIMIT)
  saveHistory(next)
  return next
}
