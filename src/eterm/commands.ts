/**
 * ETERM 指令词典：高频指令的动词、用途、语法与危险标记。
 *
 * 词典可被本地 JSON 覆盖/扩展（F9.3），这里给出完整内置集。
 * 危险指令在在线模式下会触发二次确认（F5.7）。
 */

export interface EtermCommandDef {
  /** 指令动词，如 AV。 */
  readonly verb: string
  /** 中文名称。 */
  readonly name: string
  /** 用途说明。 */
  readonly desc: string
  /** 语法骨架，用于纠错提示与补全。 */
  readonly syntax: string
  /** 示例。 */
  readonly example: string
  /** 是否为危险指令（退票/取消/强制出票等），在线模式二次确认。 */
  readonly dangerous?: boolean
  /** 别名，可与快捷码合并。 */
  readonly aliases?: readonly string[]
}

export const ETERM_COMMANDS: readonly EtermCommandDef[] = [
  { verb: 'AV', name: '航班查询', desc: '查询航班可利用座位', syntax: 'AV:城市对/日期', example: 'AV:PEKSHA/27DEC' },
  { verb: 'FV', name: '最早航班', desc: '查询最早可利用航班', syntax: 'FV:城市对/日期', example: 'FV:PEKSHA/27DEC' },
  { verb: 'SS', name: '订座', desc: '按舱位订座', syntax: 'SS:航班号 舱位 日期 城市对 人数', example: 'SS:CA123 Y 27DEC PEKSHA NN1' },
  { verb: 'SD', name: '订座显示', desc: '显示订座记录', syntax: 'SD:航班号/舱位/日期', example: 'SD:CA123/Y/27DEC' },
  { verb: 'RT', name: '提取记录', desc: '提取旅客订座记录（PNR）', syntax: 'RT:记录编号', example: 'RT:H3K2LM' },
  { verb: 'RTN', name: '按姓名提取', desc: '按旅客姓名提取记录', syntax: 'RTN:姓名/航班/日期', example: 'RTN:WANG/CA123/27DEC' },
  { verb: 'DETR', name: '出票', desc: '提取客票信息/出票', syntax: 'DETR:TN/票号', example: 'DETR:TN/999-1234567890' },
  { verb: 'DETN', name: '票面显示', desc: '显示客票票面', syntax: 'DETN:TN/票号', example: 'DETN:TN/999-1234567890' },
  { verb: 'PAT:A', name: '运价计算', desc: '自动运价计算', syntax: 'PAT:A*税费选项', example: 'PAT:A*CNY' },
  { verb: 'NM', name: '旅客姓名', desc: '输入旅客姓名', syntax: 'NM:1姓氏/名 2姓氏/名', example: 'NM:1WANG/LI 2ZHANG/SAN' },
  { verb: 'ML', name: '名单显示', desc: '显示旅客名单', syntax: 'ML:记录编号', example: 'ML:H3K2LM' },
  { verb: 'FC', name: '票价计算', desc: '计算票价', syntax: 'FC:城市对 舱位/日期', example: 'FC:PEKSHA Y/27DEC' },
  { verb: 'FN', name: '票价构成', desc: '票价构成显示', syntax: 'FN:FCNY...', example: 'FN:FCNY1234.00' },
  { verb: 'FP', name: '付款方式', desc: '输入付款方式', syntax: 'FP:CASH/人民币', example: 'FP:CASH/CNY' },
  { verb: 'XEPNR@', name: '封口', desc: 'PNR 封口', syntax: 'XEPNR@', example: 'XEPNR@' },
  { verb: 'IG', name: '忽略', desc: '忽略记录/航段', syntax: 'IG:内容', example: 'IG:CA123' },
  { verb: 'XE', name: '取消', desc: '取消航段/元素', syntax: 'XE:序号', example: 'XE:2', dangerous: true },
  { verb: 'TRFD', name: '退票', desc: '退票处理', syntax: 'TRFD:票号/原因', example: 'TRFD:999-1234567890/REFUND', dangerous: true },
  { verb: 'RFND', name: '退款', desc: '退款处理', syntax: 'RFND:记录/金额', example: 'RFND:H3K2LM/CNY1000', dangerous: true },
  { verb: 'CT', name: '城市对', desc: '城市对/城市信息', syntax: 'CT:城市', example: 'CT:PEK' },
  { verb: 'DS', name: '日期显示', desc: '显示日期与星期', syntax: 'DS', example: 'DS' },
  { verb: 'HELP', name: '帮助', desc: '指令帮助', syntax: 'HELP:动词', example: 'HELP:AV' },
  { verb: 'ET', name: '出票时限', desc: '设置出票时限', syntax: 'ET:记录/时限', example: 'ET:H3K2LM/28DEC' },
  { verb: 'OSI', name: '其他服务信息', desc: '输入 OSI 信息', syntax: 'OSI:航司 文本', example: 'OSI:CA PLS CONTACT PAX' },
  { verb: 'SSR', name: '特殊服务申请', desc: '输入 SSR 服务', syntax: 'SSR:类型 航司 数量/文本', example: 'SSR:WCHR CA NN1' },
  { verb: 'TKTL', name: '出票时限显示', desc: '显示出票时限', syntax: 'TKTL:记录/日期', example: 'TKTL:H3K2LM/28DEC' },
]

/** 动词 → 定义索引。 */
export const ETERM_INDEX: ReadonlyMap<string, EtermCommandDef> = new Map(
  ETERM_COMMANDS.flatMap((def) => [[def.verb, def], ...(def.aliases ?? []).map((a) => [a, def] as const)]),
)

/** 危险指令动词集合。 */
export const DANGEROUS_VERBS: ReadonlySet<string> = new Set(
  ETERM_COMMANDS.filter((def) => def.dangerous).map((def) => def.verb),
)

/** 前缀补全：返回以 prefix 开头的候选动词。 */
export function completeVerb(prefix: string, limit = 10): readonly EtermCommandDef[] {
  const p = prefix.toUpperCase()
  if (p.length === 0) return ETERM_COMMANDS.slice(0, limit)
  return ETERM_COMMANDS.filter((def) => def.verb.startsWith(p)).slice(0, limit)
}

/** 判断指令是否危险（供二次确认）。 */
export function isDangerous(line: string): boolean {
  const verb = line.trim().split(/[:/ ]/, 1)[0]?.toUpperCase() ?? ''
  return DANGEROUS_VERBS.has(verb)
}
