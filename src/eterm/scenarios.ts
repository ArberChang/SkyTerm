/**
 * 离线练习剧本：指令 → 仿真屏幕流。
 *
 * 覆盖订座（RES）与离港（DCS）两套体系的核心链路。每个剧本定义
 * `match`（作用于解析后的 verb/body）与 `reply`（仿真文本）。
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

// ============================================================================
// 订座系统（RES）剧本
// ============================================================================

const resScenarios: readonly Scenario[] = [
  {
    id: 'res-av',
    match: (cmd) => cmd.verb === 'AV' || cmd.verb === 'FV',
    reply: (cmd) => {
      const pair = cmd.args[0] ?? 'PEKSHA'
      const date = cmd.args[1] ?? '27DEC'
      return [
        `${cmd.verb}:${pair}/${date}  AVAILABILITY`,
        ' FLT  DEP  ARR  DEP    ARR    A/C  CLS  STOPS',
        ` CA123 PEK  SHA  08:00  10:10  738  YBHK  0`,
        ` MU510 PEK  SHA  09:30  11:40  320  YBHK  0`,
        ` HO125 PEK  SHA  12:00  14:00  320  YBMQ  0`,
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'res-sk',
    match: (cmd) => cmd.verb === 'SK' || cmd.verb === 'DS',
    reply: (cmd) => {
      const pair = cmd.args[0] ?? 'PEKSHA'
      return [
        `${cmd.verb}:${pair}  TIMETABLE`,
        ' FLT  DEP  ARR  DEP    ARR    FREQ',
        ' CA123 PEK  SHA  08:00  10:10  DAILY',
        ' MU510 PEK  SHA  09:30  11:40  DAILY',
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'res-rt',
    match: (cmd) => cmd.verb === 'RT' || cmd.verb === 'RTC',
    reply: (cmd) => {
      const pnr = cmd.args[0] ?? 'H3K2LM'
      return [
        `RT:${pnr}`,
        ' **ELECTRONIC TICKET PNR**',
        ' 1.WANG/LI 2.ZHANG/SAN',
        ' 1. CA123 Y 27DEC PEKSHA HK1 0800 1010',
        ' PHONE: 13800000000',
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'res-detr',
    match: (cmd) => cmd.verb === 'DETR' || cmd.verb === 'DETN',
    reply: (cmd) => {
      const tn = cmd.args[1] ?? '999-1234567890'
      return [
        `DETR:TN/${tn}`,
        ' ISSUED BY: CAAC',
        ' PAX: WANG/LI',
        ' FLT: CA123 27DEC PEKSHA HK1',
        ' FARE: CNY 1234.00',
        ' TAX:  CNY 50.00',
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'res-pat',
    match: (cmd) => cmd.verb === 'PAT',
    reply: () => [
      'PAT:A*CNY',
      ' 01 CNY 1234.00  FARE',
      ' 02 CNY  50.00  YQ',
      ' TTL CNY 1284.00',
      '',
    ].join('\r\n'),
  },
]

// ============================================================================
// 离港系统（DCS）剧本
// ============================================================================

const dcsScenarios: readonly Scenario[] = [
  {
    id: 'dcs-sy',
    match: (cmd) => cmd.verb === 'SY',
    reply: (cmd) => {
      const flt = cmd.args[0] ?? 'CA123'
      const date = cmd.args[1] ?? '27DEC'
      return [
        `SY:${flt}/${date}`,
        ` FLT ${flt} ${date} PEKSHA  A/C 738`,
        ' C/M 150  B/M 150  ID  0  GS  0  SBY  0',
        ' ACC  0  NACC 150  INF 0',
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'dcs-pd',
    match: (cmd) => cmd.verb === 'PD',
    reply: () => [
      'PD: ALL',
      ' NO  NAME       SEAT  ST  BAG  C/M',
      ' 01  WANG/LI    12A   ACC  0    1',
      ' 02  ZHANG/SAN  12B   ACC  0    1',
      ' 03  LI/SI      12C   NACC 0    1',
      '',
    ].join('\r\n'),
  },
  {
    id: 'dcs-pa',
    match: (cmd) => cmd.verb === 'PA' || cmd.verb === 'AC' || cmd.verb === 'JC',
    reply: (cmd) => {
      const pax = cmd.args[0] ?? 'WANG/LI'
      const seat = cmd.args[1] ?? '12A'
      return [
        `PA:${pax}/${seat}`,
        ` PAX ${pax} ACCEPTED  SEAT ${seat}`,
        ' BOARDING PASS ISSUED',
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'dcs-se',
    match: (cmd) => cmd.verb === 'SE',
    reply: () => [
      'SEAT MAP',
      '   A B C   D E F',
      ' 1 . . .   . . .',
      ' 2 . . X   . . .',
      ' . = AVAILABLE  X = OCCUPIED',
      '',
    ].join('\r\n'),
  },
  {
    id: 'dcs-ci',
    match: (cmd) => cmd.verb === 'CI' || cmd.verb === 'CCL' || cmd.verb === 'CC',
    reply: (cmd) => {
      const flt = cmd.args[0] ?? 'CA123'
      return [
        `${cmd.verb}:${flt} ${cmd.args[1] ?? '27DEC'}`,
        ' FLIGHT CLOSED',
        ' MESSAGE SENT',
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'dcs-lfsd',
    match: (cmd) => cmd.verb === 'LFSD',
    reply: (cmd) => {
      const flt = cmd.args[0] ?? 'CA123'
      return [
        `LFSD:${flt}/${cmd.args[1] ?? '27DEC'}`,
        ' LOAD CLOSED',
        ' LOADSHEET READY TO PRINT',
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'dcs-ft',
    match: (cmd) => cmd.verb === 'FT',
    reply: (cmd) => {
      const flt = cmd.args[0] ?? 'CA123'
      return [
        `FT:${flt}/${cmd.args[1] ?? '27DEC'}`,
        ' DEFAULT FLIGHT SET',
        '',
      ].join('\r\n')
    },
  },
  {
    id: 'dcs-if',
    match: (cmd) => cmd.verb === 'IF',
    reply: (cmd) => {
      const flt = cmd.args[0] ?? 'CA123'
      return [
        `IF:${flt}/${cmd.args[1] ?? '27DEC'}`,
        ' FLIGHT INITIALIZED',
        '',
      ].join('\r\n')
    },
  },
]

/** 全量内置剧本：订座 + 离港 + 兜底。 */
export const BUILTIN_SCENARIOS: readonly Scenario[] = [
  ...resScenarios,
  ...dcsScenarios,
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
