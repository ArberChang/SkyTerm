/**
 * ETERM 指令词典：订座系统（RES）+ 离港系统（DCS）两套完整指令体系。
 *
 * 依据中国航信官方手册整理：
 * - 订座：《中国民航航空公司系统订座手册》（RES）
 * - 离港：《中国航信离港系统操作手册——指令功能介绍》（DCS）
 * - 海外离港：Angel Lite IP 图形化前端（CKI 值机 + GATE 登机），直连离港主机
 *
 * 词典可被本地 JSON 覆盖/扩展。危险指令在在线模式下触发二次确认。
 */

export type EtermDomain = 'res' | 'dcs'

export type EtermCategory =
  | 'system'        // 系统/工作区
  | 'flight-query'  // 航班信息查询
  | 'pnr'           // 旅客订座记录
  | 'seat'          // 机上座位
  | 'ticket'        // 出票/运价
  | 'mileage'       // 里程兑换
  | 'queue'         // 信箱
  | 'flight-build'  // 建立计划航班
  | 'checkin-prep'  // 准备值机航班
  | 'checkin'       // 办理值机
  | 'close'         // 关闭航班及发报
  | 'stats'         // 统计/特殊情况
  | 'load'          // 配载平衡
  | 'misc'          // 辅助/公用

export interface EtermCommandDef {
  /** 指令动词，如 AV / PD / LFSD。 */
  readonly verb: string
  /** 所属系统：res = 订座，dcs = 离港。 */
  readonly domain: EtermDomain
  /** 功能分类。 */
  readonly category: EtermCategory
  /** 中文名称。 */
  readonly name: string
  /** 用途说明。 */
  readonly desc: string
  /** 语法骨架。 */
  readonly syntax: string
  /** 示例。 */
  readonly example: string
  /** 危险指令（在线模式二次确认）。 */
  readonly dangerous?: boolean
}

// ============================================================================
// 订座系统（RES）
// ============================================================================

const RES_COMMANDS: readonly EtermCommandDef[] = [
  // —— 系统 / 工作区 ——
  { verb: '$$OPEN', domain: 'res', category: 'system', name: '进入系统', desc: '进入订座系统', syntax: '$$OPEN TIPC3', example: '$$OPEN TIPC3' },
  { verb: 'DA', domain: 'res', category: 'system', name: '工作区显示', desc: '显示营业员工作区信息', syntax: 'DA', example: 'DA' },
  { verb: 'SI', domain: 'res', category: 'system', name: '输入工作号', desc: '输入营业员工作号', syntax: 'SI:工作号/密码', example: 'SI:12345/ABC' },
  { verb: 'AN', domain: 'res', category: 'system', name: '修改密码', desc: '修改营业员密码', syntax: 'AN:旧密码/新密码', example: 'AN:ABC/XYZ' },
  { verb: 'AO', domain: 'res', category: 'system', name: '临时退出', desc: '临时退出系统', syntax: 'AO', example: 'AO' },
  { verb: 'AI', domain: 'res', category: 'system', name: '恢复退出', desc: '恢复临时退出', syntax: 'AI:工作区', example: 'AI:12345' },
  { verb: 'SO', domain: 'res', category: 'system', name: '退出工作号', desc: '退出工作号', syntax: 'SO', example: 'SO' },

  // —— 航班信息查询 ——
  { verb: 'SK', domain: 'res', category: 'flight-query', name: '航班时刻显示', desc: '显示航班时刻表', syntax: 'SK:城市对/日期/航司', example: 'SK:PEKSHA/27DEC/CA' },
  { verb: 'DS', domain: 'res', category: 'flight-query', name: '班机时刻表', desc: '指定日期的班机时刻表', syntax: 'DS:城市对/日期', example: 'DS:PEKSHA/27DEC' },
  { verb: 'AV', domain: 'res', category: 'flight-query', name: '剩余座位', desc: '可预订的剩余座位状态显示', syntax: 'AV:城市对/日期', example: 'AV:PEKSHA/27DEC' },
  { verb: 'FV', domain: 'res', category: 'flight-query', name: '最早可利用航班', desc: '最早可利用航班显示', syntax: 'FV:城市对/日期', example: 'FV:PEKSHA/27DEC' },
  { verb: 'IT', domain: 'res', category: 'flight-query', name: '航程情况', desc: '航程情况显示', syntax: 'IT:城市对', example: 'IT:PEKSHA' },
  { verb: 'FF', domain: 'res', category: 'flight-query', name: '航班情况', desc: '航班情况显示', syntax: 'FF:航班号/日期', example: 'FF:CA123/27DEC' },
  { verb: 'DSG', domain: 'res', category: 'flight-query', name: '航段情况', desc: '航段情况显示', syntax: 'DSG:航班号/日期', example: 'DSG:CA123/27DEC' },
  { verb: 'FD', domain: 'res', category: 'flight-query', name: '票价显示', desc: '票价显示', syntax: 'FD:城市对/舱位/日期', example: 'FD:PEKSHA/Y/27DEC' },

  // —— 旅客订座记录（PNR）——
  { verb: 'NM', domain: 'res', category: 'pnr', name: '姓名组', desc: '输入旅客姓名', syntax: 'NM:1姓氏/名 2姓氏/名', example: 'NM:1WANG/LI 2ZHANG/SAN' },
  { verb: 'SS', domain: 'res', category: 'pnr', name: '建立航段组', desc: '直接建立航段组', syntax: 'SS:航班号 舱位 日期 城市对 人数', example: 'SS:CA123 Y 27DEC PEKSHA NN1' },
  { verb: 'SD', domain: 'res', category: 'pnr', name: '航段显示', desc: '显示航段可用状态/建立航段', syntax: 'SD:航班号/舱位/日期', example: 'SD:CA123/Y/27DEC' },
  { verb: 'SA', domain: 'res', category: 'pnr', name: '需求航段', desc: '建立需求航段', syntax: 'SA:航班号 舱位 日期 城市对 人数', example: 'SA:CA123 Y 27DEC PEKSHA NN1' },
  { verb: 'SN', domain: 'res', category: 'pnr', name: '航班衔接', desc: '建立航班衔接', syntax: 'SN:航班号/日期 城市对', example: 'SN:CA123/27DEC PEKSHA' },
  { verb: 'CT', domain: 'res', category: 'pnr', name: '联系组', desc: '输入联系信息', syntax: 'CT:城市 电话', example: 'CT:PEK 13800000000' },
  { verb: 'TK', domain: 'res', category: 'pnr', name: '出票组', desc: '输入出票时限', syntax: 'TK:TL/日期', example: 'TK:TL/28DEC' },
  { verb: 'SSR', domain: 'res', category: 'pnr', name: '特殊服务组', desc: '输入特殊服务申请', syntax: 'SSR:类型 航司 数量/文本', example: 'SSR:WCHR CA NN1' },
  { verb: 'OSI', domain: 'res', category: 'pnr', name: '其他服务', desc: '输入其他服务情况', syntax: 'OSI:航司 文本', example: 'OSI:CA PLS CONTACT PAX' },
  { verb: 'RMK', domain: 'res', category: 'pnr', name: '备注组', desc: '输入备注', syntax: 'RMK:文本', example: 'RMK:VIP PAX' },
  { verb: 'MA', domain: 'res', category: 'pnr', name: '邮寄地址', desc: '输入邮寄地址组', syntax: 'MA:地址', example: 'MA:BEIJING/CHINA' },
  { verb: 'OP', domain: 'res', category: 'pnr', name: '选择处理组', desc: '输入选择处理组', syntax: 'OP:内容', example: 'OP:XXX' },
  { verb: 'BA', domain: 'res', category: 'pnr', name: '开帐地址组', desc: '输入开帐地址', syntax: 'BA:地址', example: 'BA:BEIJING/CHINA' },
  { verb: 'RT', domain: 'res', category: 'pnr', name: '提取记录', desc: '按记录编号提取 PNR', syntax: 'RT:记录编号', example: 'RT:H3K2LM' },
  { verb: 'RTC', domain: 'res', category: 'pnr', name: '提取完整记录', desc: '提取完整 PNR', syntax: 'RTC:记录编号', example: 'RTC:H3K2LM' },
  { verb: 'RTN', domain: 'res', category: 'pnr', name: '按姓名提取', desc: '按旅客姓名提取 PNR', syntax: 'RTN:姓名/航班/日期', example: 'RTN:WANG/CA123/27DEC' },
  { verb: 'CS', domain: 'res', category: 'pnr', name: '调整航段顺序', desc: '调整航段顺序', syntax: 'CS:序号/序号', example: 'CS:2/1' },
  { verb: 'ES', domain: 'res', category: 'pnr', name: '并入航段', desc: '将建立的航段并入 PNR', syntax: 'ES:内容', example: 'ES:CA123' },
  { verb: 'SP', domain: 'res', category: 'pnr', name: '分离 PNR', desc: '分离旅客订座记录', syntax: 'SP:序号', example: 'SP:2' },
  { verb: 'GN', domain: 'res', category: 'pnr', name: '团体姓名组', desc: '建立团体姓名组', syntax: 'GN:人数 团体名', example: 'GN:10 TOUR/BEIJING' },
  { verb: 'ML', domain: 'res', category: 'pnr', name: '名单提取', desc: '根据旅客名单提取 PNR', syntax: 'ML:选项/航班号/日期', example: 'ML:C/CA123/27DEC' },
  { verb: 'IG', domain: 'res', category: 'pnr', name: '忽略/还原', desc: '还原 PNR 当前修改', syntax: 'IG', example: 'IG' },
  { verb: '@', domain: 'res', category: 'pnr', name: '封口', desc: 'PNR 生效封口（或 \\）', syntax: '@', example: '@' },
  { verb: 'XE', domain: 'res', category: 'pnr', name: '取消', desc: '取消航段/元素', syntax: 'XE:序号', example: 'XE:2', dangerous: true },

  // —— 机上座位 ——
  { verb: 'ASR', domain: 'res', category: 'seat', name: '机上座位预定', desc: '显示 ASR 航班并预定座位', syntax: 'ASR:航班/日期/座位', example: 'ASR:CA123/27DEC/12A' },
  { verb: 'ADM', domain: 'res', category: 'seat', name: '座位图', desc: '显示航班座位图', syntax: 'ADM:航班/日期', example: 'ADM:CA123/27DEC' },

  // —— 出票 / 运价 ——
  { verb: 'DETR', domain: 'res', category: 'ticket', name: '提取客票', desc: '提取客票信息', syntax: 'DETR:TN/票号', example: 'DETR:TN/999-1234567890' },
  { verb: 'DETN', domain: 'res', category: 'ticket', name: '票面显示', desc: '显示客票票面', syntax: 'DETN:TN/票号', example: 'DETN:TN/999-1234567890' },
  { verb: 'PAT', domain: 'res', category: 'ticket', name: '运价计算', desc: '自动运价计算', syntax: 'PAT:A*税费选项', example: 'PAT:A*CNY' },
  { verb: 'FC', domain: 'res', category: 'ticket', name: '票价计算', desc: '计算票价', syntax: 'FC:城市对 舱位/日期', example: 'FC:PEKSHA Y/27DEC' },
  { verb: 'FN', domain: 'res', category: 'ticket', name: '票价构成', desc: '票价构成显示', syntax: 'FN:FCNY...', example: 'FN:FCNY1234.00' },
  { verb: 'FP', domain: 'res', category: 'ticket', name: '付款方式', desc: '输入付款方式', syntax: 'FP:CASH/货币', example: 'FP:CASH/CNY' },
  { verb: 'ET', domain: 'res', category: 'ticket', name: '出票时限', desc: '设置出票时限', syntax: 'ET:记录/时限', example: 'ET:H3K2LM/28DEC' },
  { verb: 'TKTL', domain: 'res', category: 'ticket', name: '出票时限显示', desc: '显示出票时限', syntax: 'TKTL:记录/日期', example: 'TKTL:H3K2LM/28DEC' },
  { verb: 'ETDZ', domain: 'res', category: 'ticket', name: '封口并打票', desc: '封口并打电子客票', syntax: 'ETDZ', example: 'ETDZ' },
  { verb: 'DZ', domain: 'res', category: 'ticket', name: '封口并打票', desc: '封口并打票', syntax: 'DZ', example: 'DZ' },
  { verb: 'TRFD', domain: 'res', category: 'ticket', name: '退票', desc: '退票处理', syntax: 'TRFD:票号/原因', example: 'TRFD:999-1234567890/REFUND', dangerous: true },
  { verb: 'RFND', domain: 'res', category: 'ticket', name: '退款', desc: '退款处理', syntax: 'RFND:记录/金额', example: 'RFND:H3K2LM/CNY1000', dangerous: true },

  // —— 里程兑换 ——
  { verb: 'FAM', domain: 'res', category: 'mileage', name: '里程查询', desc: '查询会员里程', syntax: 'FAM:卡号', example: 'FAM:CA123456' },
  { verb: 'FGS', domain: 'res', category: 'mileage', name: '里程券注册', desc: '里程券注册', syntax: 'FGS:卡号/里程', example: 'FGS:CA123456/10000' },
  { verb: 'FRP', domain: 'res', category: 'mileage', name: '交易查询', desc: '里程交易查询', syntax: 'FRP:卡号/日期', example: 'FRP:CA123456/27DEC' },
  { verb: 'FXE', domain: 'res', category: 'mileage', name: '交易取消', desc: '取消里程交易', syntax: 'FXE:交易号', example: 'FXE:123456', dangerous: true },
  { verb: 'FRB', domain: 'res', category: 'mileage', name: '取消指定交易', desc: '取消指定的里程交易', syntax: 'FRB:交易号', example: 'FRB:123456', dangerous: true },
  { verb: 'FPS', domain: 'res', category: 'mileage', name: '修改会员卡密码', desc: '修改会员卡密码', syntax: 'FPS:卡号/密码', example: 'FPS:CA123456/1234' },
  { verb: 'FPW', domain: 'res', category: 'mileage', name: '隐蔽输入密码', desc: '隐蔽输入会员卡密码', syntax: 'FPW:卡号', example: 'FPW:CA123456' },

  // —— 信箱 ——
  { verb: 'QT', domain: 'res', category: 'queue', name: '显示信箱', desc: '显示信箱种类及信件数量', syntax: 'QT:信箱/日期', example: 'QT:KK/27DEC' },
  { verb: 'QS', domain: 'res', category: 'queue', name: '开始处理', desc: '信箱开始处理', syntax: 'QS:信箱', example: 'QS:KK' },
  { verb: 'QD', domain: 'res', category: 'queue', name: '延迟处理', desc: '信件延迟处理', syntax: 'QD:信箱/日期', example: 'QD:KK/28DEC' },
  { verb: 'QN', domain: 'res', category: 'queue', name: '释放', desc: '信箱释放', syntax: 'QN:信箱', example: 'QN:KK' },
  { verb: 'QR', domain: 'res', category: 'queue', name: '重新显示', desc: '重新显示当前信箱', syntax: 'QR', example: 'QR' },
  { verb: 'QC', domain: 'res', category: 'queue', name: '转移', desc: '信箱转移', syntax: 'QC:信箱/目标', example: 'QC:KK/TL' },
  { verb: 'QE', domain: 'res', category: 'queue', name: '发送', desc: '信箱发送', syntax: 'QE:信箱', example: 'QE:KK' },

  // —— 公用信息 ——
  { verb: 'GI', domain: 'res', category: 'misc', name: '静态数据', desc: '查询公用静态数据', syntax: 'GI:代码', example: 'GI:PEK' },
  { verb: 'HELP', domain: 'res', category: 'misc', name: '帮助', desc: '指令帮助', syntax: 'HELP:动词', example: 'HELP:AV' },
]

// ============================================================================
// 离港系统（DCS）
// ============================================================================

const DCS_COMMANDS: readonly EtermCommandDef[] = [
  // —— 基本指令 / 工作区 ——
  { verb: 'DA', domain: 'dcs', category: 'system', name: '工作区显示', desc: '显示离港工作区', syntax: 'DA', example: 'DA' },
  { verb: 'SI', domain: 'dcs', category: 'system', name: '输入工作号', desc: '输入工作号/终端号', syntax: 'SI:工作号/密码', example: 'SI:12345/ABC' },
  { verb: 'AN', domain: 'dcs', category: 'system', name: '修改密码', desc: '修改密码', syntax: 'AN:旧/新', example: 'AN:ABC/XYZ' },
  { verb: 'AO', domain: 'dcs', category: 'system', name: '临时退出', desc: '临时退出', syntax: 'AO', example: 'AO' },
  { verb: 'AI', domain: 'dcs', category: 'system', name: '恢复退出', desc: '恢复临时退出', syntax: 'AI:工作区', example: 'AI:12345' },
  { verb: 'SO', domain: 'dcs', category: 'system', name: '退出工作号', desc: '退出工作号', syntax: 'SO', example: 'SO' },
  { verb: 'PG', domain: 'dcs', category: 'system', name: '页面显示', desc: '显示页面', syntax: 'PG', example: 'PG' },
  { verb: 'PF', domain: 'dcs', category: 'system', name: '上页', desc: '显示上一页', syntax: 'PF', example: 'PF' },
  { verb: 'PN', domain: 'dcs', category: 'system', name: '下页', desc: '显示下一页', syntax: 'PN', example: 'PN' },
  { verb: 'PB', domain: 'dcs', category: 'system', name: '首页', desc: '显示首页', syntax: 'PB', example: 'PB' },
  { verb: 'PL', domain: 'dcs', category: 'system', name: '末页', desc: '显示末页', syntax: 'PL', example: 'PL' },
  { verb: 'MW', domain: 'dcs', category: 'system', name: '报文释放', desc: '释放报文', syntax: 'MW', example: 'MW' },
  { verb: 'CD', domain: 'dcs', category: 'system', name: '城市代码', desc: '显示城市/机场三字码', syntax: 'CD:代码', example: 'CD:PEK' },
  { verb: 'CNTD', domain: 'dcs', category: 'system', name: '国家代码', desc: '显示国家代码', syntax: 'CNTD:代码', example: 'CNTD:CN' },
  { verb: 'CO', domain: 'dcs', category: 'system', name: '航司代码', desc: '显示航空公司代码', syntax: 'CO:代码', example: 'CO:CA' },
  { verb: 'TIME', domain: 'dcs', category: 'system', name: '时间显示', desc: '显示系统时间', syntax: 'TIME', example: 'TIME' },
  { verb: 'ACRT', domain: 'dcs', category: 'system', name: '机场代码', desc: '显示机场代码', syntax: 'ACRT:代码', example: 'ACRT:PEK' },
  { verb: 'HELP', domain: 'dcs', category: 'system', name: '帮助', desc: '指令帮助', syntax: 'HELP:动词', example: 'HELP:PD' },

  // —— 建立计划航班信息 ——
  { verb: 'EX', domain: 'dcs', category: 'flight-build', name: '查看机型', desc: '查看机型', syntax: 'EX:机型', example: 'EX:738' },
  { verb: 'CND', domain: 'dcs', category: 'flight-build', name: '布局表号', desc: '显示布局表号', syntax: 'CND:机型', example: 'CND:738' },
  { verb: 'SEI', domain: 'dcs', category: 'flight-build', name: '座位源图', desc: '显示座位源图', syntax: 'SEI:机型/布局', example: 'SEI:738/1' },
  { verb: 'SEM', domain: 'dcs', category: 'flight-build', name: '修改座位图', desc: '修改座位源图', syntax: 'SEM:机型/布局', example: 'SEM:738/1' },
  { verb: 'BF', domain: 'dcs', category: 'flight-build', name: '季节性航班', desc: '显示/建立/修改季节性航班', syntax: 'BF:T/航班', example: 'BF:T/CA123' },
  { verb: 'SFL', domain: 'dcs', category: 'flight-build', name: '过渡区航班', desc: '查看过渡区航班', syntax: 'SFL:航班', example: 'SFL:CA123' },
  { verb: 'BP', domain: 'dcs', category: 'flight-build', name: '生效过渡区', desc: '生效过渡区中的航班', syntax: 'BP:R/ACT 航班', example: 'BP:R/CA123' },
  { verb: 'AFL', domain: 'dcs', category: 'flight-build', name: '生效航班', desc: '查看生效航班', syntax: 'AFL:航班', example: 'AFL:CA123' },
  { verb: 'FI', domain: 'dcs', category: 'flight-build', name: '查看航班信息', desc: '查看航班信息', syntax: 'FI:航班/日期', example: 'FI:CA123/27DEC' },
  { verb: 'FU', domain: 'dcs', category: 'flight-build', name: '修改航班信息', desc: '修改航班信息', syntax: 'FU:航班/日期', example: 'FU:CA123/27DEC' },
  { verb: 'FDC', domain: 'dcs', category: 'flight-build', name: '修改航班信息', desc: '修改航班信息（显示）', syntax: 'FDC:航班/日期', example: 'FDC:CA123/27DEC' },
  { verb: 'FDU', domain: 'dcs', category: 'flight-build', name: '修改航班信息', desc: '修改航班信息（更新）', syntax: 'FDU:航班/日期', example: 'FDU:CA123/27DEC' },
  { verb: 'CSD', domain: 'dcs', category: 'flight-build', name: '编目航班显示', desc: '显示编目航班信息', syntax: 'CSD:航班/日期', example: 'CSD:CA123/27DEC' },
  { verb: 'CSM', domain: 'dcs', category: 'flight-build', name: '编目航班修改', desc: '修改编目航班信息', syntax: 'CSM:航班/日期', example: 'CSM:CA123/27DEC' },

  // —— 准备值机航班 ——
  { verb: 'IF', domain: 'dcs', category: 'checkin-prep', name: '初始化航班', desc: '初始化值机航班', syntax: 'IF:航班/日期', example: 'IF:CA123/27DEC' },
  { verb: 'MB', domain: 'dcs', category: 'checkin-prep', name: '名单报状态', desc: '旅客名单报状态显示', syntax: 'MB:航班/日期', example: 'MB:CA123/27DEC' },
  { verb: 'MD', domain: 'dcs', category: 'checkin-prep', name: '名单报详情', desc: '显示名单报详细内容', syntax: 'MD:航班/日期', example: 'MD:CA123/27DEC' },
  { verb: 'FT', domain: 'dcs', category: 'checkin-prep', name: '设置缺省航班', desc: '设置缺省航班', syntax: 'FT:航班/日期', example: 'FT:CA123/27DEC' },
  { verb: 'SY', domain: 'dcs', category: 'checkin-prep', name: '航班状态显示', desc: '航班状态显示', syntax: 'SY:航班/日期', example: 'SY:CA123/27DEC' },
  { verb: 'DFL', domain: 'dcs', category: 'checkin-prep', name: '删除初始化', desc: '删除航班初始化', syntax: 'DFL:航班/日期', example: 'DFL:CA123/27DEC', dangerous: true },
  { verb: 'SE', domain: 'dcs', category: 'checkin-prep', name: '座位图显示', desc: '航班座位图显示', syntax: 'SE:航班/日期', example: 'SE:CA123/27DEC' },
  { verb: 'BS', domain: 'dcs', category: 'checkin-prep', name: '锁定座位', desc: '锁定座位', syntax: 'BS:座位/航班', example: 'BS:12A/CA123' },
  { verb: 'SU', domain: 'dcs', category: 'checkin-prep', name: '改变座位性质', desc: '改变座位性质', syntax: 'SU:座位/性质', example: 'SU:12A/B' },
  { verb: 'RS', domain: 'dcs', category: 'checkin-prep', name: '保留座位', desc: '保留座位', syntax: 'RS:座位', example: 'RS:12A' },
  { verb: 'BT', domain: 'dcs', category: 'checkin-prep', name: '锁过站座位', desc: '锁定过站座位', syntax: 'BT:座位', example: 'BT:12A' },
  { verb: 'AL', domain: 'dcs', category: 'checkin-prep', name: '分配座位', desc: '分配座位', syntax: 'AL:座位', example: 'AL:12A' },
  { verb: 'JCS', domain: 'dcs', category: 'checkin-prep', name: '预留座位', desc: '预留座位', syntax: 'JCS:座位#数量', example: 'JCS:12A#2' },
  { verb: 'JCR', domain: 'dcs', category: 'checkin-prep', name: '预留座位', desc: '预留座位', syntax: 'JCR:座位#数量', example: 'JCR:12A#2' },
  { verb: 'RA', domain: 'dcs', category: 'checkin-prep', name: '释放保留座位', desc: '释放保留座位', syntax: 'RA:座位', example: 'RA:12A' },
  { verb: 'GS', domain: 'dcs', category: 'checkin-prep', name: 'GO-SHOW 限额', desc: '设定/修改 GO-SHOW 限额', syntax: 'GS:数量', example: 'GS:5' },
  { verb: 'HL', domain: 'dcs', category: 'checkin-prep', name: '登机人数限制', desc: '登机人数限制', syntax: 'HL:数量', example: 'HL:150' },
  { verb: 'SL', domain: 'dcs', category: 'checkin-prep', name: '候补限制', desc: '候补状态旅客限制', syntax: 'SL:数量', example: 'SL:5' },
  { verb: 'ID', domain: 'dcs', category: 'checkin-prep', name: '折扣票限额', desc: '设定/调整持折扣票旅客限额', syntax: 'ID:数量', example: 'ID:10' },
  { verb: 'HO', domain: 'dcs', category: 'checkin-prep', name: '保持/拒绝接收', desc: '设定航班保持/拒绝接收', syntax: 'HO:选项', example: 'HO:1' },
  { verb: 'PO', domain: 'dcs', category: 'checkin-prep', name: '航班保护', desc: '航班保护', syntax: 'PO:选项', example: 'PO:1' },
  { verb: 'POC', domain: 'dcs', category: 'checkin-prep', name: '航班保护显示', desc: '航班保护显示', syntax: 'POC', example: 'POC' },
  { verb: 'RK', domain: 'dcs', category: 'checkin-prep', name: '航班备注', desc: '航班备注信息显示与修改', syntax: 'RK:文本', example: 'RK:NOTE' },
  { verb: 'CFL', domain: 'dcs', category: 'checkin-prep', name: '值机航班列表', desc: '值机航班列表', syntax: 'CFL', example: 'CFL' },

  // —— 办理值机手续 ——
  { verb: 'PD', domain: 'dcs', category: 'checkin', name: '旅客名单', desc: '显示旅客名单', syntax: 'PD:选项', example: 'PD:ALL' },
  { verb: 'RL', domain: 'dcs', category: 'checkin', name: '按名单提取', desc: '按旅客名单提取记录', syntax: 'RL:姓名', example: 'RL:WANG' },
  { verb: 'RN', domain: 'dcs', category: 'checkin', name: '按姓名提取', desc: '按姓名提取记录', syntax: 'RN:姓名', example: 'RN:WANG/LI' },
  { verb: 'FB', domain: 'dcs', category: 'checkin', name: '按登机号提取', desc: '按登机号提取记录', syntax: 'FB:登机号', example: 'FB:10' },
  { verb: 'FSN', domain: 'dcs', category: 'checkin', name: '按座位提取', desc: '按座位号提取记录', syntax: 'FSN:座位', example: 'FSN:12A' },
  { verb: 'PR', domain: 'dcs', category: 'checkin', name: '旅客详细记录', desc: '提取旅客详细记录', syntax: 'PR:姓名', example: 'PR:WANG/LI' },
  { verb: 'ETKD', domain: 'dcs', category: 'checkin', name: '提取电子客票', desc: '从订座系统提取电子客票旅客记录', syntax: 'ETKD:票号', example: 'ETKD:999-1234567890' },
  { verb: 'PA', domain: 'dcs', category: 'checkin', name: '接收旅客', desc: '接收旅客办理值机', syntax: 'PA:旅客/座位', example: 'PA:WANG/LI/12A' },
  { verb: 'PU', domain: 'dcs', category: 'checkin', name: '修改旅客记录', desc: '修改旅客记录', syntax: 'PU:旅客/项', example: 'PU:WANG/LI/1' },
  { verb: 'PW', domain: 'dcs', category: 'checkin', name: '删除旅客记录', desc: '删除旅客记录或数据项', syntax: 'PW:旅客/项', example: 'PW:WANG/LI/1', dangerous: true },
  { verb: 'SBY', domain: 'dcs', category: 'checkin', name: '产生候补', desc: '产生候补原因代码', syntax: 'SBY:原因', example: 'SBY:V' },
  { verb: 'SB', domain: 'dcs', category: 'checkin', name: '显示候补', desc: '显示候补旅客', syntax: 'SB:选项', example: 'SB:ALL' },
  { verb: 'JC', domain: 'dcs', category: 'checkin', name: '接收候补', desc: '接收候补旅客', syntax: 'JC:旅客/座位', example: 'JC:WANG/LI/12A' },
  { verb: 'AC', domain: 'dcs', category: 'checkin', name: '接收旅客', desc: '接收候补旅客', syntax: 'AC:旅客/座位', example: 'AC:WANG/LI/12A' },

  // —— 关闭航班及发报 ——
  { verb: 'CI', domain: 'dcs', category: 'close', name: '初始关闭', desc: '航班初始关闭', syntax: 'CI:航班/日期', example: 'CI:CA123/27DEC' },
  { verb: 'CCL', domain: 'dcs', category: 'close', name: '中间关闭', desc: '航班中间关闭', syntax: 'CCL:航班/日期', example: 'CCL:CA123/27DEC' },
  { verb: 'CC', domain: 'dcs', category: 'close', name: '最后关闭', desc: '航班最后关闭', syntax: 'CC:航班/日期', example: 'CC:CA123/27DEC', dangerous: true },
  { verb: 'LR', domain: 'dcs', category: 'close', name: '手工发报', desc: '手工发报', syntax: 'LR:报文', example: 'LR:XXX' },
  { verb: 'JL', domain: 'dcs', category: 'close', name: '登机名单', desc: '旅客登机名单的产生', syntax: 'JL:航班/日期', example: 'JL:CA123/27DEC' },
  { verb: 'MSG', domain: 'dcs', category: 'close', name: '系统发报', desc: '系统内部发报', syntax: 'MSG:内容', example: 'MSG:XXX' },

  // —— 特殊情况处理及统计 ——
  { verb: 'MBP', domain: 'dcs', category: 'stats', name: '手工加 PNL', desc: '手工加入 PNL 名单报', syntax: 'MBP:航班/日期', example: 'MBP:CA123/27DEC' },
  { verb: 'MBA', domain: 'dcs', category: 'stats', name: '手工名单增减', desc: '手工输入名单增减报', syntax: 'MBA:航班/日期', example: 'MBA:CA123/27DEC' },
  { verb: 'AEC', domain: 'dcs', category: 'stats', name: '自动换飞机', desc: '已有值机旅客时换飞机', syntax: 'AEC:航班/日期', example: 'AEC:CA123/27DEC' },
  { verb: 'REA', domain: 'dcs', category: 'stats', name: '换飞机', desc: '已有值机旅客时换飞机', syntax: 'REA:航班/日期', example: 'REA:CA123/27DEC' },
  { verb: 'BR', domain: 'dcs', category: 'stats', name: '航班转换', desc: '航班转换', syntax: 'BR:航班/日期', example: 'BR:CA123/27DEC' },
  { verb: 'BRC', domain: 'dcs', category: 'stats', name: '航班转换显示', desc: '航班转换显示', syntax: 'BRC:航班/日期', example: 'BRC:CA123/27DEC' },
  { verb: 'BRN', domain: 'dcs', category: 'stats', name: '航班转换', desc: '航班转换', syntax: 'BRN:航班/日期', example: 'BRN:CA123/27DEC' },
  { verb: 'JFL', domain: 'dcs', category: 'stats', name: '统计', desc: '航班统计', syntax: 'JFL:航班/日期', example: 'JFL:CA123/27DEC' },
  { verb: 'ACPT', domain: 'dcs', category: 'stats', name: '接收统计', desc: '接收旅客统计', syntax: 'ACPT:航班/日期', example: 'ACPT:CA123/27DEC' },
  { verb: 'ACL', domain: 'dcs', category: 'stats', name: '名单统计', desc: '旅客名单统计', syntax: 'ACL:航班/日期', example: 'ACL:CA123/27DEC' },
  { verb: 'JB', domain: 'dcs', category: 'stats', name: '登机统计', desc: '登机旅客统计', syntax: 'JB:航班/日期', example: 'JB:CA123/27DEC' },
  { verb: 'FSD', domain: 'dcs', category: 'stats', name: '座位统计', desc: '座位统计', syntax: 'FSD:航班/日期', example: 'FSD:CA123/27DEC' },
  { verb: 'DIL', domain: 'dcs', category: 'stats', name: '航段统计', desc: '航段统计', syntax: 'DIL:航班/日期', example: 'DIL:CA123/27DEC' },
  { verb: 'AIL', domain: 'dcs', category: 'stats', name: '航段统计', desc: '航段统计', syntax: 'AIL:航班/日期', example: 'AIL:CA123/27DEC' },
  { verb: 'CSTD', domain: 'dcs', category: 'stats', name: '舱位统计', desc: '舱位统计', syntax: 'CSTD:航班/日期', example: 'CSTD:CA123/27DEC' },
  { verb: 'CSBD', domain: 'dcs', category: 'stats', name: '舱位统计', desc: '舱位统计', syntax: 'CSBD:航班/日期', example: 'CSBD:CA123/27DEC' },
  { verb: 'CSFD', domain: 'dcs', category: 'stats', name: '舱位统计', desc: '舱位统计', syntax: 'CSFD:航班/日期', example: 'CSFD:CA123/27DEC' },

  // —— 配载平衡（LDP）——
  { verb: 'LCFD', domain: 'dcs', category: 'load', name: '配载航班显示', desc: '显示配载航班', syntax: 'LCFD:航班/日期', example: 'LCFD:CA123/27DEC' },
  { verb: 'LCFU', domain: 'dcs', category: 'load', name: '配载航班修改', desc: '修改配载航班', syntax: 'LCFU:航班/日期', example: 'LCFU:CA123/27DEC' },
  { verb: 'LFFD', domain: 'dcs', category: 'load', name: '油量显示', desc: '航班油量数据显示', syntax: 'LFFD:航班/日期', example: 'LFFD:CA123/27DEC' },
  { verb: 'LFFU', domain: 'dcs', category: 'load', name: '油量修改', desc: '航班油量数据修改', syntax: 'LFFU:航班/日期', example: 'LFFU:CA123/27DEC' },
  { verb: 'LODD', domain: 'dcs', category: 'load', name: '操作数据显示', desc: '航班操作数据显示', syntax: 'LODD:航班/日期', example: 'LODD:CA123/27DEC' },
  { verb: 'LODU', domain: 'dcs', category: 'load', name: '操作数据修改', desc: '航班操作数据修改', syntax: 'LODU:航班/日期', example: 'LODU:CA123/27DEC' },
  { verb: 'LPAD', domain: 'dcs', category: 'load', name: '业载输入', desc: '业载数据显示和输入', syntax: 'LPAD:航班/日期', example: 'LPAD:CA123/27DEC' },
  { verb: 'LPAU', domain: 'dcs', category: 'load', name: '业载修改', desc: '业载数据修改', syntax: 'LPAU:航班/日期', example: 'LPAU:CA123/27DEC', dangerous: true },
  { verb: 'LPDD', domain: 'dcs', category: 'load', name: '业载分布', desc: '业载的分布显示', syntax: 'LPDD:航班/日期', example: 'LPDD:CA123/27DEC' },
  { verb: 'LFSD', domain: 'dcs', category: 'load', name: '航班状态/关闭', desc: '航班状态显示和航班关闭', syntax: 'LFSD:航班/日期', example: 'LFSD:CA123/27DEC', dangerous: true },
  { verb: 'LLSP', domain: 'dcs', category: 'load', name: '打印舱单', desc: '打印舱单', syntax: 'LLSP:航班/日期', example: 'LLSP:CA123/27DEC' },
  { verb: 'LAID', domain: 'dcs', category: 'load', name: '航站信息显示', desc: '航站信息显示', syntax: 'LAID:航站', example: 'LAID:PEK' },
  { verb: 'LAIU', domain: 'dcs', category: 'load', name: '航站信息修改', desc: '航站信息修改', syntax: 'LAIU:航站', example: 'LAIU:PEK' },
  { verb: 'LLPM', domain: 'dcs', category: 'load', name: '报文发送', desc: '报文发送', syntax: 'LLPM:报文', example: 'LLPM:XXX' },
  { verb: 'LLDM', domain: 'dcs', category: 'load', name: '报文发送', desc: '报文发送', syntax: 'LLDM:报文', example: 'LLDM:XXX' },
  { verb: 'LCPM', domain: 'dcs', category: 'load', name: '报文发送', desc: '报文发送', syntax: 'LCPM:报文', example: 'LCPM:XXX' },
  { verb: 'LUCM', domain: 'dcs', category: 'load', name: '报文发送', desc: '报文发送', syntax: 'LUCM:报文', example: 'LUCM:XXX' },
  { verb: 'LDSP', domain: 'dcs', category: 'load', name: '打印装机单', desc: '打印装机单', syntax: 'LDSP:航班/日期', example: 'LDSP:CA123/27DEC' },
  { verb: 'LLAF', domain: 'dcs', category: 'load', name: '机队数据', desc: '航空公司配载机队数据显示', syntax: 'LLAF:航司', example: 'LLAF:CA' },
  { verb: 'LADD', domain: 'dcs', category: 'load', name: '静态数据', desc: '飞机静态数据的显示', syntax: 'LADD:机型', example: 'LADD:738' },
  { verb: 'LDPD', domain: 'dcs', category: 'load', name: '打印历史', desc: '飞机打印历史数据显示', syntax: 'LDPD:航班/日期', example: 'LDPD:CA123/27DEC' },
  { verb: 'LLOG', domain: 'dcs', category: 'load', name: '历史操作', desc: '配载航班的历史操作', syntax: 'LLOG:航班/日期', example: 'LLOG:CA123/27DEC' },

  // —— 护照校验 APP / AQQ-ESTA ——
  { verb: 'JAPP', domain: 'dcs', category: 'checkin', name: '旅客 APP', desc: '旅客护照信息校验', syntax: 'JAPP:旅客', example: 'JAPP:WANG/LI' },
  { verb: 'CWD', domain: 'dcs', category: 'checkin', name: '机组显示', desc: '机组处理（显示）', syntax: 'CWD:航班/日期', example: 'CWD:CA123/27DEC' },
  { verb: 'CWI', domain: 'dcs', category: 'checkin', name: '机组输入', desc: '机组处理（输入）', syntax: 'CWI:航班/日期', example: 'CWI:CA123/27DEC' },
  { verb: 'CWW', domain: 'dcs', category: 'checkin', name: '机组', desc: '机组处理', syntax: 'CWW:航班/日期', example: 'CWW:CA123/27DEC' },
  { verb: 'BAB', domain: 'dcs', category: 'checkin', name: '旅客登机', desc: 'AQQ/ESTA 旅客登机', syntax: 'BAB:旅客', example: 'BAB:WANG/LI' },
  { verb: 'BAS', domain: 'dcs', category: 'checkin', name: '旅客登机', desc: 'AQQ/ESTA 旅客登机', syntax: 'BAS:旅客', example: 'BAS:WANG/LI' },
]

// ============================================================================
// 索引与查询
// ============================================================================

/** 全量指令表。 */
export const ETERM_COMMANDS: readonly EtermCommandDef[] = [...RES_COMMANDS, ...DCS_COMMANDS]

/** 订座系统指令。 */
export const RES_INDEX: ReadonlyMap<string, EtermCommandDef> = new Map(RES_COMMANDS.map((d) => [d.verb, d]))

/** 离港系统指令。 */
export const DCS_INDEX: ReadonlyMap<string, EtermCommandDef> = new Map(DCS_COMMANDS.map((d) => [d.verb, d]))

/** 危险指令动词集合（在线模式二次确认）。 */
export const DANGEROUS_VERBS: ReadonlySet<string> = new Set(
  ETERM_COMMANDS.filter((d) => d.dangerous).map((d) => d.verb),
)

/** 按前缀补全（跨订座 + 离港），返回去重候选。 */
export function completeVerb(prefix: string, limit = 10): readonly EtermCommandDef[] {
  const p = prefix.toUpperCase()
  const seen = new Set<string>()
  const out: EtermCommandDef[] = []
  for (const def of ETERM_COMMANDS) {
    if (p.length > 0 && !def.verb.startsWith(p)) continue
    if (seen.has(def.verb)) continue
    seen.add(def.verb)
    out.push(def)
    if (out.length >= limit) break
  }
  return out
}

/** 判断指令是否危险（供二次确认）。 */
export function isDangerous(line: string): boolean {
  const verb = line.trim().split(/[:/ ]/, 1)[0]?.toUpperCase() ?? ''
  return DANGEROUS_VERBS.has(verb)
}

/** 按动词查找（优先离港，同名时返回两条）。 */
export function findCommand(verb: string): readonly EtermCommandDef[] {
  const v = verb.toUpperCase()
  return ETERM_COMMANDS.filter((d) => d.verb === v)
}
