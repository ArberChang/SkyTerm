/**
 * ETERM 指令解析器：把一条指令行解析为动词 + 参数组，用于离线模拟器
 * 路由、纠错提示与危险指令识别。
 */

export interface ParsedCommand {
  /** 指令动词（大写）。 */
  readonly verb: string
  /** 原始输入行（去首尾空白）。 */
  readonly raw: string
  /** 冒号后的参数整体。 */
  readonly body: string
  /** 按空格/逗号切分的参数 tokens。 */
  readonly args: readonly string[]
}

/**
 * 解析一条 ETERM 指令行。
 *
 * 语法骨架：`动词:参数`，动词与参数之间也兼容空格分隔（部分指令）。
 * 动词取首个 `:`、`/` 或空白之前的 token，统一大写。
 */
export function parseCommand(line: string): ParsedCommand {
  const raw = line.trim()
  // 动词允许 $ 前缀（如 $$OPEN 进入系统）；# 留在参数侧（如 JCS# 预留座位）。
  const match = /^([$@A-Za-z0-9]+)[:/]?(.*)$/.exec(raw)
  const verb = (match?.[1] ?? raw).toUpperCase()
  const body = (match?.[2] ?? '').trim()
  const args = body.length === 0 ? [] : body.split(/[\s,]+/).filter((token) => token.length > 0)
  return { verb, raw, body, args }
}

/** 城市对解析：PEKSHA → [PEK, SHA]。 */
export function parseCityPair(token: string): readonly [string, string] | undefined {
  if (token.length !== 6) return undefined
  return [token.slice(0, 3), token.slice(3, 6)]
}

/** 日期解析：27DEC → { day, month, full }。 */
export function parseDate(token: string): { day: string; month: string; full: string } | undefined {
  const m = /^(\d{1,2})(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)$/i.exec(token)
  if (!m) return undefined
  return { day: m[1]!, month: m[2]!.toUpperCase(), full: `${m[1]}${m[2]!.toUpperCase()}` }
}
