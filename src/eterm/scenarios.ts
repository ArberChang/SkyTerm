/**
 * 离线练习剧本：指令 → 仿真屏幕流。
 *
 * 每个剧本定义 `match`（正则，作用于解析后的 verb/body）与 `reply`
 * （返回的仿真文本）。内置航班查询/订座/出票/退票流程，覆盖培训核心链路。
 * 自定义剧本（JSON）可导入并覆盖/扩展内置剧本。
 */

import type { ParsedCommand } from './parser.ts'

export interface Scenario {
  readonly id: string
  readonly match: (cmd: ParsedCommand) => boolean
  readonly reply: (cmd: ParsedCommand) => string
}

/** 从 JSON 描述构造剧本（`match` 为动词前缀，`reply` 为模板）。 */
export function scenarioFromJson(id: string, matchVerb: string, reply: string): Scenario {
  return {
    id,
    match: (cmd) => cmd.verb === matchVerb.toUpperCase(),
    reply: () => reply,
  }
}

/** 内置剧本集。 */
export const BUILTIN_SCENARIOS: readonly Scenario[] = [
  {
    id: 'av-query',
    match: (cmd) => cmd.verb === 'AV' || cmd.verb === 'FV',
    reply: (cmd) => {
      const token = cmd.args[0] ?? 'PEKSHA'
      const pair = token.length === 6 ? `${token.slice(0, 3)}${token.slice(3, 6)}` : 'PEKSHA'
      const date = cmd.args[1] ?? '27DEC'
      return [
        `AV:${pair}/${date}  ${cmd.verb === 'FV' ? 'FV ' : ''}AVAILABILITY`,
        ' FLT  DEP  ARR  DEP    ARR    A/C  CLS  STOPS',
        ` CA123 PEK  SHA  08:00  10:10  738  YBHK  0`,
        ` MU510 PEK  SHA  09:30  11:40  320  YBHK  0`,
        ` HO125 PEK  SHA  12:00  14:00  320  YBMQ  0`,
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'rt-pnr',
    match: (cmd) => cmd.verb === 'RT',
    reply: (cmd) => {
      const pnr = cmd.args[0] ?? 'H3K2LM'
      return [
        `RT:${pnr}`,
        ` **ELECTRONIC TICKET PNR**`,
        ` 1.WANG/LI 2.ZHANG/SAN`,
        ` 1. CA123 Y 27DEC PEKSHA HK1 0800 1010`,
        ` PHONE: 13800000000`,
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'detr-ticket',
    match: (cmd) => cmd.verb === 'DETR' || cmd.verb === 'DETN',
    reply: (cmd) => {
      const tn = cmd.args[1] ?? '999-1234567890'
      return [
        `DETR:TN/${tn}`,
        ` ISSUED BY: CAAC`,
        ` PAX: WANG/LI`,
        ` FLT: CA123 27DEC PEKSHA HK1`,
        ` FARE: CNY 1234.00`,
        ` TAX:  CNY 50.00`,
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'pat-a',
    match: (cmd) => cmd.verb === 'PAT' || cmd.body.startsWith('A'),
    reply: () => [
      'PAT:A*CNY',
      ' 01 CNY 1234.00  FARE',
      ' 02 CNY  50.00  YQ',
      ' 03 CNY   0.00  XF',
      ' TTL CNY 1284.00',
      '',
    ].join('\r\n'),
  },
  {
    id: 'fallback',
    match: () => true,
    reply: (cmd) => ` ${cmd.verb.toUpperCase()} RESPONSE SIMULATED — OFFLINE MODE\r\n`,
  },
]

/** 按序匹配剧本（首个命中即返回）。 */
export function resolveScenario(cmd: ParsedCommand, scenarios: readonly Scenario[]): Scenario | undefined {
  return scenarios.find((s) => s.match(cmd))
}
