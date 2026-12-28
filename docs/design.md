# SkyTerm 设计思路与技术方案

> 版本：v0.1 ｜ 对应 PRD：`docs/prd.md` ｜ 宿主：DSH（DeepSeek Harness）

## 1. 设计原则

1. **复用宿主能力，不自造轮子**：入口、设置、皮肤、凭据、审计全部走 DSH 既有插件机制，SkyTerm 只负责 ETERM 领域逻辑。
2. **协议与渲染解耦**：终端渲染（xterm.js）与连接适配（offline/tcp/gateway）分层，便于扩展。
3. **离线优先**：离线模拟器是独立可用的完整实现，不依赖任何网络。
4. **安全默认**：凭据不落明文、敏感指令留痕、危险指令二次确认。
5. **类型安全 + 模块边界清晰**：TypeScript + Cordis 插件契约，配置走 schema 校验。

---

## 2. DSH 插件机制（先搞清楚宿主怎么挂）

DSH 插件是一个 npm 包（`@scope/pkg`），核心结构：

```
package.json            # exports + dsh.client 声明 + peer/devDependencies
src/index.ts            # 宿主侧 apply(ctx)：服务、配置、后端逻辑
src/client/index.ts     # 客户端侧 apply(ctx)：UI 槽位注册
locale/*.json           # 多语言
lib/                    # 构建产物（src 编译后）
```

关键字段：

- `exports`：`.`（宿主）、`./client`（客户端半侧）、`./src/*`、`./package.json`、`./locale/*.json`。
- `dsh.client`：`{ "inject": [...依赖服务...], "platform": "web", "immediately": true }`——声明客户端半侧要注入的客户端服务。
- `peerDependencies` / `devDependencies`：`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`、所需 `@deepseek-ai/dsh-*` 包。

宿主侧与客户端侧是两份 `apply(ctx)`，通过 DSH 的客户端模块系统分别加载。

---

## 3. 左侧独立入口（核心机制）

DSH 左侧栏与主面板的注册依赖 `dsh-client-ui-layout` 的槽位契约：

```
SlotMap（dsh-client-ui-layout）:
  'main'          : { kind: 'keyed', scope: 'root' }   # 主面板，按 key 区分
  'sidebar'       : { kind: 'single', scope: 'root' }  # 左栏整体（不注册）
SlotMap（dsh-client-ui-sidebar）:
  'sidebar.panellist' : { kind: 'list', scope: 'root' }  # 左栏全局面板图标行
```

**注册一个左侧独立入口分三步：**

```ts
// 1) 注册主面板内容（key = 入口 id = MainPanelId）
ctx.slots.register({ name: 'main', key: 'skyterm' }, SkyTermPanel)

// 2) 在左栏注册图标行（id 与 main 的 key 对应）
ctx.slots.register({ name: 'sidebar.panellist', id: 'skyterm', ... }, PanelIcon)

// 3) 选中该面板
ctx.layout.selectPanel('skyterm')
```

- `MainPanelId` 是品牌化字符串（`dsh-client-ui-layout`），`ctx.layout.selectPanel(id)` 校验该 id 已注册，否则抛错。
- 入口的 pin/取消 pin、收起竖排图标态由 `dsh-client-ui-sidebar` 的 `sidebar.panellist` / `sidebar.panellist.actions` 自动提供，插件只需注册图标与主面板。
- `conversation` 是保留 key（主会话）；SkyTerm 用独立 key `skyterm`，不受会话绑定影响。

**主面板内容结构：**

```
SkyTermPanel（main 面板）
├── SkyTermToolbar         # 连接选择、模式切换、状态、皮肤
├── TerminalCanvas         # xterm.js 黑屏画布
└── CommandBar             # ETERM 指令输入栏
```

---

## 4. 终端仿真引擎

### 4.1 渲染层

采用 **xterm.js**（成熟、可定制、支持 scrollback/选区/SGR/双字节），外层封装为 ETERM 语义：

- 黑屏画布：黑底 + 主题前景色，默认 80×24 网格。
- 字符集：内置 ETERM 字符映射表（行画字符 `─│┌┐└┘` 等 + 全角/双字节回退），处理主机返回的乱码边界。
- SGR 属性：高亮、反显、闪烁、下划线、8/16/256 色前景背景。
- 输入法：接入 IME（composition 事件），中文/全角输入不破坏字符对齐。

### 4.2 ETERM 特性层（比原生更便捷）

| 特性 | 实现 |
|---|---|
| 指令自动补全 | 内置指令词典 + 前缀匹配，Tab 补全，弹出候选 |
| 指令历史 | ↑↓ 翻阅，Ctrl+R 增量搜索，持久化到本地存储 |
| 便捷模式 | 常用流程模板（查询→订座→出票），一键批量执行 |
| 别名 | 自定义快捷码映射到完整指令 |
| 纠错 | 指令解析失败时提示正确格式（如 `AV:城市对/日期`） |
| 功能键 | F1–F12、Ctrl 组合映射表，可自定义 |

### 4.3 输入/输出模型

- **输入**：命令栏独立于画布，回车将指令发给适配器；支持多行与粘贴。
- **输出**：适配器产出「屏幕流」（含光标定位 + 文本 + SGR），渲染层消费。
- **回显**：本地回显走渲染层，主机回显走适配器，合并策略以主机为准。

---

## 5. 协议适配层（离线/在线解耦）

```
                        ┌─────────────────────────────┐
  TerminalCanvas  ─────▶│        SessionService        │◀── 统一会话接口
  (xterm.js)      ◀─────│  connect / send / onData /   │
                        │  close / status / audit     │
                        └──────────┬──────────────────┘
                                   │ dispatch
                 ┌─────────────────┼─────────────────┐
                 ▼                 ▼                 ▼
        ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
        │ OfflineAdapter│  │  TcpAdapter   │  │ GatewayAdapter│
        │ 本地模拟器    │  │ net.connect   │  │ WS/HTTP 代理  │
        └──────────────┘  └──────────────┘  └──────────────┘
```

### 5.1 统一会话接口

```ts
interface EtermAdapter {
  readonly kind: 'offline' | 'tcp' | 'gateway'
  connect(opts: ConnectOptions): Promise<void>
  send(data: string): void
  onData(cb: (chunk: string) => void): void
  close(): Promise<void>
  readonly status: Observable<EtermStatus>
}
```

### 5.2 离线模拟器（OfflineAdapter）

- 响应引擎：指令 → 正则/语法解析 → 剧本命中 → 返回仿真屏幕流。
- 剧本：JSON 定义 `{ match: "AV:*", reply: [...] }`，内置航班查询/订座/出票/退票剧本。
- 语法解析器：解析 ETERM 指令骨架（`动词` + `:参数` + 限定符），生成仿真数据。
- 自定义剧本可导入，覆盖/扩展内置剧本。

### 5.3 在线适配器（TcpAdapter）

- 宿主侧用 Node `net.connect()` 直连远程主机/网关。
- 可选 TLS（`tls.connect`）。
- 连接参数：编码、EOL（CR/LF/CRLF）、握手串、心跳 keepalive。
- 断线重连：指数退避，状态机 `connecting → connected → reconnecting → closed`。

### 5.4 网关适配器（GatewayAdapter）

- 跨域/防火墙场景，经 HTTP/WebSocket 网关代理转发，协议透传。

---

## 6. 安全管控登记

```
登记（配置）          会话（运行时）          审计（留痕）
─────────────────────────────────────────────────────
Server 登记         连接前授权确认          审计日志
  name/addr/port       首次连接弹确认         时间/账号/源/指令
Account 权限          权限校验               可导出(CSV/JSON)
  角色: 只读/操作/管理  危险指令二次确认        会话超时登出
Credential           凭据走 DSH 凭据体系
```

- **凭据**：账号/密码走 DSH 凭据引用（`dsh-credentials`），敏感字段 `role('secret')` 不进入表单响应。
- **登记存储**：配置走 `schemastery` schema + 持久化；审计日志写本地 JSONL（或 DSH storage domain）。
- **危险指令**：内置危险指令名单（退票、取消、强制出票等），匹配后弹二次确认。

---

## 7. 皮肤系统与联动

### 7.1 皮肤模型

```ts
interface SkyTermTheme {
  id: string
  background: string
  foreground: string
  cursor: string
  selection: string
  ansi: string[]   // 16 色
  fontFamily?: string
}
```

### 7.2 联动机制

- 读取 DSH 主题状态：客户端注入 `theme`（`dsh-client-ui-theme` 的 ThemeRuntime），得到 `light | dark | system`。
- 联动策略：`skin = 'follow-dsh' | 'follow-system' | 指定主题`。
- 皮肤切换即时生效：更新 xterm.js theme 对象，不重建会话、不断连。

### 7.3 内置皮肤集

经典绿、琥珀（amber）、白底（paper）、高对比（high-contrast）、深蓝（midnight）。

---

## 8. 数据与持久化

| 数据 | 存储 | 说明 |
|---|---|---|
| 插件配置 | schemastery schema + DSH config | 服务器、默认模式、尺寸、皮肤 |
| 服务器登记 | 配置 schema | 多条目数组 |
| 凭据 | DSH 凭据引用 | 不落明文 |
| 指令历史 | 本地存储（客户端） | 持久化翻阅 |
| 自定义剧本/皮肤 | 本地 JSON 文件 | 可导入导出 |
| 审计日志 | 本地 JSONL | 可导出 |

---

## 9. 目录结构（插件包）

```
skylight-skyterm/                  # npm 包名
├── package.json                   # exports + dsh.client + 依赖
├── tsconfig.json
├── tsdown.config.ts               # 构建（含 client 半侧 bundle）
├── README.md
├── LICENSE
├── docs/
│   ├── prd.md
│   └── design.md
├── locale/
│   ├── zh.json
│   └── en.json
└── src/
    ├── index.ts                   # 宿主 apply
    ├── config.ts                  # Config schema + 默认值
    ├── service.ts                 # ctx.skyterm 服务（会话注册）
    ├── adapters/
    │   ├── offline.ts             # 离线模拟器
    │   ├── tcp.ts                 # TCP 适配器
    │   └── gateway.ts             # 网关适配器
    ├── eterm/
    │   ├── commands.ts            # 指令词典
    │   ├── parser.ts              # 指令解析器
    │   └── charmap.ts             # 字符映射
    ├── security/
    │   ├── registry.ts            # 服务器/账号登记
    │   └── audit.ts               # 审计日志
    └── client/
        ├── index.ts               # 客户端 apply
        ├── SkyTermPanel.tsx       # 主面板
        ├── TerminalCanvas.tsx     # xterm.js 封装
        ├── CommandBar.tsx         # 指令栏
        ├── Toolbar.tsx            # 工具栏
        ├── settings.tsx           # 设置卡
        ├── theme.ts               # 皮肤服务
        └── shortcuts.ts           # 快捷键/便捷模式
```

---

## 10. 关键设计决策记录

| 决策 | 选择 | 理由 |
|---|---|---|
| 终端渲染 | xterm.js | 成熟、可定制、支持 scrollback/SGR/IME |
| 离线优先 | 本地模拟器独立成完整实现 | 培训场景硬需求，无网络依赖 |
| 协议解耦 | 适配器接口 + 三种实现 | 私有主机协议变化不影响渲染层 |
| 左侧入口 | `main` keyed slot + `sidebar.panellist` | DSH 原生机制，与 Files/Terminal 同级 |
| 设置 | schemastery schema + `settings.section` 卡 | 复用 DSH 配置与表单系统 |
| 皮肤联动 | 读 `theme` ThemeRuntime | 与 DSH/系统主题一致 |
| 凭据 | DSH 凭据引用 | 不落明文，合规 |

---

## 11. 兼容性与版本策略

- 声明 `engines.dsh` 版本范围（对齐 DSH 0.4.0-rc.1），不兼容时提示。
- 客户端半侧 `dsh.client.platform = 'web'`，同时兼容 Web 与 Desktop 载体。
- 依赖的客户端服务注入清单（`dsh.client.inject`）：
  - `@deepseek-ai/dsh-client-ui-layout`（`main` / `layout`）
  - `@deepseek-ai/dsh-client-ui-sidebar`（`sidebar.panellist`）
  - `@deepseek-ai/dsh-client-ui-settings`（设置卡）
  - `@deepseek-ai/dsh-client-ui-theme`（皮肤联动）
  - `@deepseek-ai/dsh-client-locale`（多语言）
  - `@deepseek-ai/dsh-client-shortcuts`（快捷键）
  - `@deepseek-ai/dsh-client-ui-slots` / `renderer` / `primitives`（槽位与基础组件）
  - `@deepseek-ai/dsh-api-workspace-controller`（工作区上下文，可选）
