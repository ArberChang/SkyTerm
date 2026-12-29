/**
 * eTerm 自助培训窗口（帮助中心）：仿 eTerm 3「自助培训」。
 *
 * 顶部工具条：隐藏 / 上一步 / 前进 / 主页 / 选项(O)；
 * 左侧：目录(C) / 索引(N) 切换 + 带 ? 图标的主题列表；
 * 右侧：中文培训内容，指令以深绿代码块高亮，底部「返回目录」。
 */

import { useMemo, useRef, useState, type ReactElement } from 'react'
import { Dialog } from './dialogs.tsx'
import { Icon } from './icons.tsx'
import { WORKFLOW_CHAPTERS } from './workflowHelp.ts'
import { WORLD_CITY_ROWS } from './worldCities.ts'
import { OCR_HELP } from './ocrHelp.ts'
import { AIRLINE_CONTACTS } from './addressHelp.ts'

interface HelpRow {
  readonly label: string
  readonly code?: string
}

interface HelpTopic {
  readonly id: string
  readonly title: string
  readonly paragraphs?: readonly string[]
  readonly rows?: readonly HelpRow[]
  readonly pairs?: readonly (readonly [string, string])[]
  /** 日常工作流程章节的原始行文本（含 > 指令高亮）。 */
  readonly body?: string
}

const TOPICS: readonly HelpTopic[] = [
  {
    id: 'login', title: '登录', rows: [
      { label: '进入系统', code: '$$OPEN TIPC3' },
      { label: '输入工作号', code: 'SI: 工作号/密码' },
      { label: '查看PID状态', code: 'DA' },
      { label: '退出系统', code: 'SO' },
      { label: '修改密码', code: 'AN: 旧密码/新密码' },
      { label: '随时查看SIGN-IN信息', code: 'SIIF:' },
      { label: '指令使用帮助', code: 'HELP: 指令' },
      { label: '屏幕向上一页', code: 'PB' },
      { label: '屏幕向下一页', code: 'PN' },
      { label: '清屏指令', code: 'CP' },
      { label: '重复显示当前页', code: 'PG' },
      { label: '一屏显示所有内容', code: 'PNI' },
    ],
  },
  {
    id: 'domestic', title: '国内常用城市机场三字代码', pairs: [
      ['北京首都', 'PEK'], ['北京大兴', 'PKX'], ['上海虹桥', 'SHA'], ['上海浦东', 'PVG'], ['广州白云', 'CAN'],
      ['深圳宝安', 'SZX'], ['成都双流', 'CTU'], ['成都天府', 'TFU'], ['重庆江北', 'CKG'], ['西安咸阳', 'XIY'],
      ['杭州萧山', 'HGH'], ['南京禄口', 'NKG'], ['武汉天河', 'WUH'], ['昆明长水', 'KMG'], ['厦门高崎', 'XMN'],
      ['青岛胶东', 'TAO'], ['大连周水子', 'DLC'], ['三亚凤凰', 'SYX'], ['海口美兰', 'HAK'], ['天津滨海', 'TSN'],
    ],
  },
  {
    id: 'world', title: '世界主要城市机场代码表', pairs: [
      ['香港', 'HKG'], ['东京成田', 'NRT'], ['东京羽田', 'HND'], ['首尔仁川', 'ICN'], ['新加坡樟宜', 'SIN'],
      ['曼谷素万那普', 'BKK'], ['吉隆坡', 'KUL'], ['伦敦希思罗', 'LHR'], ['巴黎戴高乐', 'CDG'], ['法兰克福', 'FRA'],
      ['阿姆斯特丹', 'AMS'], ['洛杉矶', 'LAX'], ['纽约肯尼迪', 'JFK'], ['悉尼', 'SYD'], ['墨尔本', 'MEL'],
      ['迪拜', 'DXB'], ['多哈', 'DOH'], ['旧金山', 'SFO'], ['温哥华', 'YVR'], ['莫斯科', 'SVO'],
    ],
  },
  {
    id: 'airlines', title: '部分航空公司代码表', pairs: [
      ['中国国际航空', 'CA'], ['中国东方航空', 'MU'], ['中国南方航空', 'CZ'], ['海南航空', 'HU'],
      ['吉祥航空', 'HO'], ['春秋航空', '9C'], ['深圳航空', 'ZH'], ['四川航空', '3U'], ['厦门航空', 'MF'],
      ['山东航空', 'SC'], ['上海航空', 'FM'], ['中国联合航空', 'KN'], ['天津航空', 'GS'], ['首都航空', 'JD'],
    ],
  },
  {
    id: 'address', title: '部分航空公司地址电话查询表', paragraphs: [
      '航空公司总部地址与客服电话会随业务调整而变化，请以各航空公司官网或航信运价系统公布的信息为准。',
      '本页仅提供常见航司总部所在城市，便于业务识别：中国国际航空（北京）、中国东方航空（上海）、中国南方航空（广州）、海南航空（海口/北京）、吉祥航空（上海）、春秋航空（上海）、深圳航空（深圳）、四川航空（成都）。',
    ],
  },
  {
    id: 'calendar', title: '月份和星期英文缩写', paragraphs: [
      'ETERM 日期格式为「日 + 三位英文月份缩写」，例如 27DEC、01JAN、15AUG。',
    ], pairs: [
      ['一月', 'JAN'], ['二月', 'FEB'], ['三月', 'MAR'], ['四月', 'APR'], ['五月', 'MAY'], ['六月', 'JUN'],
      ['七月', 'JUL'], ['八月', 'AUG'], ['九月', 'SEP'], ['十月', 'OCT'], ['十一月', 'NOV'], ['十二月', 'DEC'],
      ['星期一', 'MON'], ['星期二', 'TUE'], ['星期三', 'WED'], ['星期四', 'THU'], ['星期五', 'FRI'], ['星期六', 'SAT'], ['星期日', 'SUN'],
    ],
  },
  {
    id: 'structure', title: '指令关系结构', paragraphs: [
      '订座系统（RES）：查询航班（AV / FV / SK）→ 建立或显示航段（SS / SD）→ 输入旅客姓名（NM）→ 联系组（CT）与出票时限（TK）→ 特殊服务（SSR / OSI）→ 提取核对（RT）→ 封口生效（@ / ETDZ）。',
      '离港系统（DCS）：初始化航班（IF）→ 显示与接收旅客（PD / PA）→ 关闭航班（CI / CCL / CC）→ 配载与发报（LFSD / LLSP 等）。',
      '订座与离港是两套独立主机与指令体系；海外离港（Angel Lite IP）为图形化前端，业务仍由离港主机处理。',
    ],
  },
  {
    id: 'stuck', title: '积压客票的处理', paragraphs: [
      '积压客票通常出现在航信主机与航空公司系统数据不同步时。处理前先提取订座记录与票面信息，确认票号、航班、日期及状态。',
      '常用指令：RT:记录编号 提取 PNR；DETR:TN/票号 提取客票；DETN:TN/票号 显示票面；TKTL:记录/日期 查看出票时限。',
      '涉及退票、改期或重新出票前，请按航空公司业务规定核实客票状态，并留存操作记录。',
    ],
  },
  {
    id: 'refund', title: '自动退票功能简明手册', paragraphs: [
      '自动退票属于会改变客票状态的高风险操作，在线模式下需管理员权限，并在输入时二次确认。',
      '基本流程：提取 PNR 与客票（RT / DETR）→ 核对旅客、航班、票号、票价与税费 → 执行退票指令（TRFD:票号/原因）→ 退款处理（RFND:记录/金额）→ 核对返回并留存审计记录。',
      '示例：DETR:TN/999-1234567890；TRFD:999-1234567890/REFUND；RFND:H3K2LM/CNY1000。',
    ],
  },
  {
    id: 'printer', title: '各类打印机安装调试', paragraphs: [
      'eTerm 的本地打印在「本地打印设定」中配置打印模式、端口、型号与网络打印地址；SkyTerm 运行在浏览器环境，实际打印通过系统打印对话框完成。',
      'SkyTerm 打印步骤：确认当前会话有输出 → 工具栏「打印」或 文件 → 打印 → 在系统打印对话框选择打印机 → 如需要先使用「WINDOWS 打印预览」检查纯文本内容。',
    ],
  },
  {
    id: 'english', title: 'CBS系统指令英文全称', pairs: [
      ['AV', 'Availability 航班可利用座位'], ['FV', 'First available 最早可利用航班'], ['SS', 'Sell segment 建立航段'],
      ['SD', 'Sell display 显示可用航段'], ['NM', 'Name 旅客姓名组'], ['RT', 'Retrieve 提取记录'],
      ['DETR', 'Display electronic ticket record'], ['FC', 'Fare calculation 票价计算'], ['FN', 'Fare note 票价构成'],
      ['PAT', 'Price analysis ticket 自动运价'], ['TRFD', 'Ticket refund 退票'], ['RFND', 'Refund 退款'],
      ['IF', 'Initialize flight 初始化航班'], ['PD', 'Passenger display 显示旅客名单'], ['PA', 'Passenger accept 接收旅客'],
      ['CI', 'Close initial 航班初始关闭'], ['CCL', 'Close check-in list 中间关闭'], ['CC', 'Close flight 最后关闭'],
    ],
  },
  {
    id: 'errors', title: '出错信息索引', pairs: [
      ['指令格式错误', '检查动词、冒号与参数之间的空格；可用 HELP:动词 查看语法'],
      ['记录不存在 / 无效记录编号', '确认 PNR 或票号是否输入正确，必要时重新 RT'],
      ['无权执行该指令', '在线模式危险指令需管理员角色；请核对工作号权限'],
      ['连接超时 / 已断开', '检查远程服务器地址与网络；SkyTerm 会按心跳与退避策略自动重连'],
      ['不能识别的指令', '使用 Tab 补全动词前缀，或打开帮助主题搜索指令'],
    ],
  },
  {
    id: 'aircraft', title: '机型代码表', pairs: [
      ['319', '空客 A319'], ['320', '空客 A320'], ['321', '空客 A321'], ['333', '空客 A330-300'],
      ['359', '空客 A350-900'], ['738', '波音 737-800'], ['739', '波音 737-900'], ['788', '波音 787-8'],
      ['789', '波音 787-9'], ['77W', '波音 777-300ER'], ['74H', '波音 747-400'], ['E90', '巴航工业 E190'],
    ],
  },
  {
    id: 'seatmap', title: '各类机型座位图', paragraphs: [
      '各航空公司、各机型的座位布局不同，实时座位以主机返回的座位图为准。',
      '订座系统可用 ADM:航班/日期 显示座位图，ASR 进行机上座位预定；离港系统可用 SE:航班/日期 查看值机座位图，PA:旅客/座位 分配座位。',
      '示例：ADM:CA123/27DEC；SE:CA123/27DEC；PA:WANG/LI/12A。',
    ],
  },
  {
    id: 'contact', title: '联系我们', paragraphs: [
      '中国航信客户服务（摘自操作手册）：helpdesk@travelsky.com，电话 (8610)84018401-3。',
      'SkyTerm 项目：https://github.com/ArberChang/SkyTerm 。问题反馈请附上 Log 窗口内容与复现步骤。',
      '本自助培训内容用于 SkyTerm 内的业务学习；如与航信主机实操指令不一致，请以主机返回说明为准。',
    ],
  },
]

/** 严格按 eTerm 自助培训目录结构：日常工作流程 + 14 个参考主题（共 15 项）。 */
const DIRECTORY_TOPICS: readonly HelpTopic[] = [
  { id: 'workflow', title: '日常工作流程' },
  ...TOPICS.filter((t) => t.id !== 'login'),
]

const FONT_SCALES = [12.5, 14, 16] as const
const FONT_LABELS = ['标准字号', '较大字号', '特大字号'] as const

/** 渲染日常工作流程章节：> 后作为高亮指令，其余作为说明行/小标题。 */
function WorkflowBody({ body }: { readonly body: string }): ReactElement {
  const lines = body.split(/\r?\n/).map((line) => line.replace(/\s+$/, '')).filter((line) => line.trim().length > 0)
  return (
    <div className="skyterm-sh-workflow">
      {lines.map((line, idx) => {
        const gt = line.indexOf('>')
        if (gt >= 0) {
          return (
            <div key={idx} className="skyterm-sh-line">
              <span className="skyterm-sh-linelabel">{line.slice(0, gt)}</span>
              <code className="skyterm-sh-code">{line.slice(gt)}</code>
            </div>
          )
        }
        const heading = /^[一二三四五六七八九十]+、/.test(line) || /^(常用特殊服务代码|操作流程示例|机位申请|特殊餐食|其他)[：:]?$/.test(line)
        return <div key={idx} className={`skyterm-sh-line${heading ? ' skyterm-sh-line-heading' : ''}`}>{line}</div>
      })}
    </div>
  )
}

function AirlineContactsView(): ReactElement {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const airlines = AIRLINE_CONTACTS.map((airline) => {
    const airlineHit = q.length === 0 || (airline.code + airline.name).toLowerCase().includes(q)
    const blocks = airlineHit ? airline.blocks : airline.blocks.filter((b) => (b.office + ' ' + b.lines.join(' ')).toLowerCase().includes(q))
    return { ...airline, blocks }
  }).filter((a) => a.blocks.length > 0)
  return (
    <div className="skyterm-contacts">
      <div className="skyterm-contact-search">
        <input className="skyterm-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索航司代码 / 航司名称 / 办事处 / 电话 / 邮箱" aria-label="搜索航空公司联系方式" />
        <span className="skyterm-contact-summary">共 {AIRLINE_CONTACTS.length} 家航司 · {AIRLINE_CONTACTS.reduce((n, a) => n + a.blocks.length, 0)} 条联系方式</span>
      </div>
      {airlines.length === 0 ? <div className="skyterm-empty">未找到匹配的航空公司或联系方式。</div> : null}
      {airlines.map((airline) => (
        <section key={airline.code} className="skyterm-contact-card">
          <header className="skyterm-contact-head">
            <span className="skyterm-contact-code">{airline.code}</span>
            <h4 className="skyterm-contact-name">{airline.name}</h4>
            <span className="skyterm-contact-count">{airline.blocks.length} 条</span>
          </header>
          <div className="skyterm-contact-grid">
            {airline.blocks.map((block, idx) => (
              <div key={idx} className="skyterm-contact-block">
                <div className="skyterm-contact-office">{block.office}</div>
                {block.lines.map((line, i) => <div key={i} className="skyterm-contact-line">{line}</div>)}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function WorldCityTable(): ReactElement {
  return (
    <div className="skyterm-sh-tablewrap">
      <table className="skyterm-sh-worldtable">
        <thead>
          <tr>
            <th>机场名称</th><th>机场三字码</th><th>所属城市名称</th><th>城市代码</th><th>所属国家名</th><th>所属大洲</th>
          </tr>
        </thead>
        <tbody>
          {WORLD_CITY_ROWS.map((row, idx) => (
            <tr key={`${idx}-${row.airportCode}-${row.cityCode}`}>
              <td>{row.airport}</td><td className="skyterm-sh-tdcode">{row.airportCode}</td><td>{row.city}</td><td className="skyterm-sh-tdcode">{row.cityCode}</td><td>{row.country}</td><td>{row.continent}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function SelfHelpDialog({ onClose }: { readonly onClose: () => void }): ReactElement {
  const [topicId, setTopicId] = useState('workflow')
  const [history, setHistory] = useState<string[]>(['workflow'])
  const [historyIndex, setHistoryIndex] = useState(0)
  const [sideOpen, setSideOpen] = useState(true)
  const [leftTab, setLeftTab] = useState<'目录' | '索引'>('目录')
  const [scaleIndex, setScaleIndex] = useState(0)
  const mainRef = useRef<HTMLElement>(null)

  const topic = useMemo(() => DIRECTORY_TOPICS.find((t) => t.id === topicId) ?? DIRECTORY_TOPICS[0]!, [topicId])
  const indexed = useMemo(() => [...DIRECTORY_TOPICS].sort((a, b) => a.title.localeCompare(b.title, 'zh-Hans-CN')), [])
  const scrollMainTop = (smooth = false): void => {
    mainRef.current?.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
  }
  const go = (id: string): void => {
    const nextHistory = [...history.slice(0, historyIndex + 1), id]
    setHistory(nextHistory)
    setHistoryIndex(nextHistory.length - 1)
    setTopicId(id)
    requestAnimationFrame(() => scrollMainTop())
  }
  const back = (): void => {
    if (historyIndex <= 0) return
    const idx = historyIndex - 1
    setHistoryIndex(idx)
    setTopicId(history[idx]!)
    requestAnimationFrame(() => scrollMainTop())
  }
  const forward = (): void => {
    if (historyIndex >= history.length - 1) return
    const idx = historyIndex + 1
    setHistoryIndex(idx)
    setTopicId(history[idx]!)
    requestAnimationFrame(() => scrollMainTop())
  }
  const scrollToChapter = (chapterId: string): void => {
    const el = document.getElementById(`skyterm-sh-chapter-${chapterId}`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const topicButton = (t: HelpTopic): ReactElement => (
    <button
      key={t.id}
      type="button"
      className="skyterm-sh-topic"
      data-active={t.id === topicId}
      onClick={() => go(t.id)}
    >
      <span className="skyterm-sh-q" aria-hidden="true">?</span><span>{t.title}</span>
    </button>
  )

  return (
    <Dialog
      title="eTerm 自助培训（SkyTerm 0.1.13 版）"
      onClose={onClose}
      width={1060}
      className="skyterm-selfhelp-modal"
    >
      <div className="skyterm-sh">
        <div className="skyterm-sh-toolbar">
          <button type="button" className="skyterm-sh-tool" onClick={() => setSideOpen((v) => !v)}>
            <Icon name={sideOpen ? 'close' : 'log'} size={17} /><span>{sideOpen ? '隐藏' : '显示'}</span>
          </button>
          <button type="button" className="skyterm-sh-tool" disabled={historyIndex <= 0} onClick={back}>
            <Icon name="undo" size={17} /><span>上一步</span>
          </button>
          <button type="button" className="skyterm-sh-tool" disabled={historyIndex >= history.length - 1} onClick={forward}>
            <Icon name="redo" size={17} /><span>前进</span>
          </button>
          <button type="button" className="skyterm-sh-tool" onClick={() => go('workflow')}>
            <Icon name="hotel" size={17} /><span>主页</span>
          </button>
          <button type="button" className="skyterm-sh-tool" onClick={() => setScaleIndex((i) => (i + 1) % FONT_SCALES.length)}>
            <Icon name="settings" size={17} /><span>选项(O)</span>
          </button>
          <span className="skyterm-sh-toolbar-note">当前：{FONT_LABELS[scaleIndex]}（点击「选项」切换）</span>
        </div>
        <div className="skyterm-sh-body">
          {sideOpen ? (
            <aside className="skyterm-sh-side">
              <div className="skyterm-sh-tabs">
                <button type="button" data-active={leftTab === '目录'} onClick={() => setLeftTab('目录')}>目录(C)</button>
                <button type="button" data-active={leftTab === '索引'} onClick={() => setLeftTab('索引')}>索引(N)</button>
              </div>
              <div className="skyterm-sh-list">
                {(leftTab === '目录' ? DIRECTORY_TOPICS : indexed).map(topicButton)}
              </div>
            </aside>
          ) : null}
          <main ref={mainRef} className="skyterm-sh-main" style={{ fontSize: FONT_SCALES[scaleIndex] }}>
            {topic.id === 'workflow' ? (
              <>
                <h3 className="skyterm-sh-title skyterm-sh-title-center">日常工作流程</h3>
                <ul className="skyterm-sh-workflow-toc">
                  {WORKFLOW_CHAPTERS.map((chapter) => (
                    <li key={chapter.id}>
                      <button type="button" className="skyterm-sh-chapter-link" onClick={() => scrollToChapter(chapter.id)}>{chapter.title}</button>
                    </li>
                  ))}
                </ul>
                <div className="skyterm-sh-hr" />
                {WORKFLOW_CHAPTERS.map((chapter) => (
                  <section key={chapter.id} id={`skyterm-sh-chapter-${chapter.id}`} className="skyterm-sh-chapter">
                    <h4 className="skyterm-sh-chapter-title">{chapter.title}</h4>
                    <WorkflowBody body={chapter.body} />
                    <div className="skyterm-sh-return">
                      <button type="button" className="skyterm-sh-link" onClick={() => scrollMainTop()}>返回目录</button>
                    </div>
                    <div className="skyterm-sh-hr" />
                  </section>
                ))}
              </>
            ) : (
              <>
                <h3 className="skyterm-sh-title skyterm-sh-title-center">{topic.title}</h3>
                {topic.id === 'world' ? <WorldCityTable /> : topic.id === 'address' ? (
                  <>
                    {topic.paragraphs?.map((p, i) => <p key={i} className="skyterm-sh-para">{p}</p>)}
                    <AirlineContactsView />
                  </>
                ) : OCR_HELP[topic.id] ? (
                  <>
                    {topic.paragraphs?.map((p, i) => <p key={i} className="skyterm-sh-para">{p}</p>)}
                    <WorkflowBody body={OCR_HELP[topic.id]!} />
                  </>
                ) : (
                  <>
                    {topic.paragraphs?.map((p, i) => <p key={i} className="skyterm-sh-para">{p}</p>)}
                    {topic.rows ? (
                      <ol className="skyterm-sh-rows">
                        {topic.rows.map((row) => (
                          <li key={row.label}>
                            <span className="skyterm-sh-rowlabel">{row.label}</span>
                            {row.code ? <code className="skyterm-sh-code">{row.code}</code> : null}
                          </li>
                        ))}
                      </ol>
                    ) : null}
                    {topic.pairs ? (
                      <div className="skyterm-sh-pairs">
                        {topic.pairs.map(([left, right]) => (
                          <div key={`${left}-${right}`} className="skyterm-sh-pair">
                            <span className="skyterm-sh-pairleft">{left}</span>
                            <code className="skyterm-sh-code">{right}</code>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </>
                )}
                <div className="skyterm-sh-return">
                  <button type="button" className="skyterm-sh-link" onClick={() => go('workflow')}>返回目录</button>
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </Dialog>
  )
}
