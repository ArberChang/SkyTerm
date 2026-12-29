# SkyTerm

ETERM 黑屏仿真终端 —— DeepSeek Harness（DSH）插件，eTerm 3 风格工作台。

在 DSH 左侧栏提供独立入口：菜单栏、图标工具栏、插件栏、多会话标签、终端、信息栏、消息栏、状态栏一应俱全；支持订座（RES）+ 离港（DCS）双指令体系、离线练习 / 在线业务双模式、心跳保活与断线重连、安全管控登记与审计、可换肤并跟随 DSH / 系统主题。

![SkyTerm 主面板 · eTerm 白（白框黑屏）](docs/assets/panel-eterm-light.png)

## 特性

- **左侧独立入口**：`main` keyed 槽位 + `sidebar.panellist` 图标行，与任务看板 / 资料库同级。
- **最新 eTerm 3 口令版风格版式**：标题栏 `SkyTerm (口令版) - 主机 (用户名: …) - [SESSION 1]`（可显示技术参数）→ **8 项菜单栏**（文件(F) / 编辑(E) / 网络 / 查看(V) / 设置 / 工具(T) / 窗口(W) / 帮助(H)；无旧版「插件」菜单）→ **23 个工具栏按钮**（建立 / 断开 / 设置系统参数 / 批处理设定 / 当前屏幕字体颜色 / 封口回调 / Set SOE / Set TabStop / XMIT / 剪切 / 复制 / 粘贴 / 打印 / 发送电子邮件 / 记事本 / 计算器 / 日历 / 酒店预订辅助系统 / 新建窗口 / 帮助中心 / 低成本航空公司 / 政府采购 / 3in1 printer；悬停显示中文名称提示；无旧版独立插件栏，3in1 printer 即最后一个按钮）→ 会话标签 → 终端 → 可选信息栏（酒店 / 租车 / 航空公司）→ 可选消息栏 → 快捷指令栏（点击仅填入黑屏输入行）→ 分段状态栏（系统打印机 / 本地打印机 / 键盘 / 行列 / 改写 / 连接状态）。**不提供底部输入框对话框，所有输入都在黑屏终端内完成。**
- **参数设置（与工具栏 / DSH 设置页联动）**：设置 → 参数设置… 打开 eTerm 3 风格树形对话框，共 18 个节点（全局参数、用户/代理、邮件/数据库、本地打印、键盘键值表、批处理、工作日志、城市代码、航空公司代码、Session 参数 → Session1 → 打印设定 / 字体·颜色设定）。工具栏「设置系统参数」直达用户设定、「批处理设定」直达批处理页、「当前屏幕字体颜色」直达 Session1 字体/颜色设定（含字体预览、设置字体、恢复默认字体、设置前景色/背景色，立即应用到当前会话）；DSH 设置页「SkyTerm 终端设置」新增 eTerm 参数设置入口，保存后主面板即时同步。
- **封口回调**：位于字体颜色按钮之后的工具栏按钮，受参数设置「全局参数配置 → 封口回调」控制；启用时向当前会话发送封口指令 `@`。
- **自助培训（帮助中心）**：仿 eTerm 自助培训窗口，支持上一步/前进/主页/隐藏/选项字号，指令以深绿代码块高亮。**部分航空公司地址电话查询表**按 37 家航司 → 117 个办事处/联系方式分块展示，可搜索航司/办事处/电话/邮箱。左侧目录严格保持 eTerm 的 15 项结构（日常工作流程、国内常用城市机场三字代码、世界主要城市机场代码表、部分航空公司代码表、部分航空公司地址电话查询表、月份和星期英文缩写、指令关系结构、积压客票的处理、自动退票功能简明手册、各类打印机安装调试、CBS系统指令英文全称、出错信息索引、机型代码表、各类机型座位图、联系我们）。**日常工作流程**为单页长文：顶部 12 章链接可平滑跳转，下方依次展开 12 章完整指令（登录、查询、信息查询及辅助功能、建立 PNR、特殊服务 SSR、PNR 提取和修改、公布运价查询、BSP 打票、国际运价查询、电子客票常用指令、Q 信箱处理、手工输入 API 信息）；**世界主要城市机场代码表**为六列完整数据表；航司地址电话查询表、积压客票的处理、自动退票功能简明手册、各类打印机安装调试、CBS系统指令英文全称、出错信息索引按所给截图 OCR 整理录入为文字参考页。
- **黑屏内联输入（提交即清行）**：按 Enter 后先擦除当前提示符行，**不回显输入过的指令，直接显示主机返回结果**，结果末尾再出现新的 `❯` 提示符；点击黑屏任意位置即可直接键入指令，像真实终端一样支持 ←→ / Home / End / Backspace / Delete / Ctrl+C / Ctrl+L / Ctrl+U / Insert 插入·改写 / Tab 补全（无候选时跳 TAB STOP）；`↑↓` 快速翻阅历史；「历史 ▾」弹层与快捷指令 chips **只回填到黑屏输入行，需手动按 Enter 才发送**；菜单/弹窗关闭后自动恢复黑屏键盘焦点。
- **真实状态检测**：宿主通过 `lpstat`（macOS/Linux）或 PowerShell `Win32_Printer`（Windows）实际探测系统打印机、可用性、端口与型号，状态栏动态显示；检测失败显示「未知」/「未检测到」，不写死。
- **eTerm 白皮肤（默认）**：软件外壳（标题栏 / 菜单 / 工具栏 / 信息栏 / 状态栏 / 弹窗）固定白色，终端与指令输入行等操作区纯黑，复刻 eTerm 3 的“白框黑屏”。另内置 Claude 全黑、跟随 DSH、跟随系统、经典绿、琥珀、白底、高对比、深蓝皮肤。
- **登录对话框（离线 / 在线）**：点击工具栏「建立」或 网络 → 连接通信服务器 打开「登录」窗口；可选择「离线登录」或「在线登录」。在线登录的服务器地址来自「参数设置 → 用户设定」保存的默认服务器列表（内置 pek3/pek8/pek1.eterm.com.cn 与 10.6.x 默认地址，仅可选择、不可自定义），用户名/密码联动参数设置与已记住的账号密码，记住密码勾选后保存在本机浏览器。配置中启用代理服务器后，在线连接会真实通过 HTTP CONNECT / SOCKS5 代理建立隧道。
- **多会话**：`Ctrl+N` 新建窗口（多开时自动命名 `SESSION 1:1`、`SESSION 1:2`…）；标签切换；窗口 → 层叠 / 平铺 / 排列图标；每个会话独立 SSE 流与输出缓冲。
- **可拖动浮动子窗口**：窗口 → 层叠后每个会话是独立浮动子窗口，按住标题栏可任意拖动并置前（边界限制在工作区内，各窗口位置独立保存），拖动后点击黑屏即可继续输入；平铺保持网格、排列图标回到标签页。
- **ETERM 指令体系**：订座（RES）+ 离港（DCS）190+ 条指令（依据中国航信官方手册），输入动词前缀弹出候选（动词 / 中文名 / 语法），Tab 补全、↑↓ 历史、Insert 插入/改写、危险指令二次确认。
- **离线 / 在线双模式**：默认离线自动就绪（本地模拟器内置订座 / 离港剧本）；在线支持 TCP / TLS 直连、WebSocket 网关、服务器登记与工作号校验。
- **连接可靠性**：应用层心跳保活 + TCP keepalive + 指数退避自动重连（带抖动），输出背压有界。
- **安全与留痕**：危险指令拦截、服务器 / 账号登记、JSONL 审计日志；Log 窗口合并显示宿主审计与客户端事件。
- **eTerm 便捷工具**：打印 / 预览、剪贴板编辑、批量导入姓名 → `NM:`、3in1 Printer（打印 / 邮件）、计算器、记事本、日历、系统参数（导入 / 导出 / 插入到指令）、SOE / TAB STOP 放置、XMIT、批处理（运行 / 停止）、向导、帮助主题（指令搜索）、关于。
- **设置中心**：DSH 设置页「SkyTerm」与面板内「SkyTerm 设置」对话框共用同一份配置（`~/.dsh/skyterm/config.json`）。
- **皮肤联动**：eTerm 白（默认，白框黑屏）、Claude 黑（全黑）、跟随 DSH（读取 design token 真实颜色）、跟随系统、经典绿 / 琥珀 / 白底 / 高对比 / 深蓝。

| 主面板 · 深色 | 设置 · 浅色 |
|---|---|
| ![主面板深色](docs/assets/panel-dark.png) | ![设置](docs/assets/settings-light.png) |

| 设置(T) 菜单 | 平铺 + 信息栏 + 消息栏 |
|---|---|
| ![设置菜单](docs/assets/menu-settings.png) | ![多会话平铺](docs/assets/tile-info.png) |

工具栏悬停中文提示：

![工具栏悬停提示](docs/assets/toolbar-tooltip.png)

Session1 字体/颜色设定（与工具栏字体按钮联动）：

![字体颜色设定](docs/assets/params-font.png)

自助培训（帮助中心）· 日常工作流程：

![日常工作流程总览](docs/assets/selfhelp-workflow.png)

![日常工作流程 · 章节跳转](docs/assets/selfhelp-workflow-pnr.png)

![世界主要城市机场代码表](docs/assets/selfhelp-world-cities.png)

可拖动浮动子窗口（窗口 → 层叠，按住标题栏拖动）：

![可拖动浮动子窗口](docs/assets/floating-windows.png)

完整工具栏与参数设置：

![参数设置 · 全局](docs/assets/params-general.png)

![参数设置 · 用户](docs/assets/params-user.png)

![参数设置 · 键盘](docs/assets/params-keyboard.png)

终端内联输入与历史回填：

![终端内联输入](docs/assets/inline-input.png)

详细功能对照见 [`docs/eterm-parity.md`](docs/eterm-parity.md)。

## 架构

```
宿主侧（Node，index.js）                 客户端侧（浏览器，client.js）
─────────────────────────               ──────────────────────────────────────
webServer HTTP API /skyterm/api          SkyTermClient（多会话 + 日志，fetch + SSE）
webServer SSE      /skyterm/stream       ├─ main → SkyTermPanel
├─ 会话管理（ActiveSession）              │   ├─ 标题栏 / MenuBar（9 菜单）/ Toolbar / 插件栏
├─ 适配器分发                              │   ├─ 会话标签 + 工作区（tabs / tile / cascade）
│  ├─ OfflineAdapter  离线模拟器           │   ├─ TerminalCanvas（xterm.js，光标行列 / 选区 / 网格点击）
│  ├─ TcpAdapter      TCP/TLS + 心跳重连   │   ├─ 信息栏 / 消息栏 / 快捷指令栏 / 状态栏
│  └─ GatewayAdapter  WebSocket 网关       │   └─ dialogs.tsx（连接、打印预览、计算器、日历、批处理、
├─ 安全管控（ConnectionRegistry）          │       帮助、Log、向导、关于、系统参数、3in1 Printer）
├─ 审计（AuditLog，JSONL）                 ├─ sidebar.panellist → SkyTerm 图标
└─ 有界 outbox（输出背压）                 ├─ settings.section → SkyTermSettings
                                          └─ theme.ts（皮肤联动，读 DSH token）
```

- 桥接采用与 `dsh-task-board` 相同的 **纯 JS + webServer HTTP/SSE** 模式，不依赖 Typert 远程命名空间或 schemastery；`engines.dsh` 为 `>=0.1.7-rc.2`，运行时特性检测旧版 `connection.requestRejection` 鉴权。
- 界面全部使用 DSH design token（`--dsw-*` / `--dsh-*`），浅色、深色、系统主题自动适配。

## 目录结构

```
src/
├── index.ts            # 宿主入口（inject: webServer, connection）
├── host.ts             # HTTP API + SSE + 会话管理 + 适配器分发 + 背压 + audit 查询
├── config.ts           # 本地 JSON 配置（~/.dsh/skyterm/config.json）
├── types.ts            # 共享类型（ServerProfile / ConnectionPolicy / SkyTermTheme…）
├── adapters/           # offline / tcp / gateway
├── eterm/              # commands（190+ 指令）/ parser / charmap / scenarios
├── security/           # registry（角色权限）/ audit（JSONL）
└── client/
    ├── index.ts        # main + sidebar.panellist + settings.section
    ├── service.ts      # SkyTermClient（多会话、日志、audit）
    ├── SkyTermPanel.tsx / MenuBar.tsx / Toolbar.tsx / TerminalCanvas.tsx / CommandBar.tsx
    ├── dialogs.tsx / icons.tsx / utils.ts / SkyTermSettings.tsx
    ├── theme.ts / styles.ts / locale.ts
index.js                # 构建产物：宿主
client.js               # 构建产物：客户端（window.__ModuleLoader__ factory）
build.mjs               # esbuild 构建脚本
cordis.patch.yml        # bundle patch：insert dsh-skyterm
```

## 构建

```bash
# 使用与本机架构匹配的 Node（Apple Silicon 用 arm64 Node，如 DSH 运行时 Node）
npm run build        # node build.mjs → index.js + client.js
```

## 安装到 DSH（link 安装，改代码重新 build 后重启 DSH 生效）

在 DSH profile（桌面版 `~/.dsh/profiles/desktop`）：

```jsonc
// package.json
{
  "dependencies": { "dsh-skyterm": "link:/Users/changjiabo/Documents/workspace/SkyTerm" },
  "dsh": { "profile": { "bundles": [ /* … */, "dsh-skyterm" ] } }
}
```

```bash
cd ~/.dsh/profiles/desktop && pnpm install
```

重启 DSH 桌面应用后，左侧栏出现 **SkyTerm** 入口。

## 配置（`~/.dsh/skyterm/config.json`）

| 分组 | 字段 | 说明 |
|---|---|---|
| 远程服务器 | `servers[]` | `name / host / port / protocol(tcp·tls·gateway) / encoding / eol / handshake / note` |
| 显示与模式 | `defaultMode` / `skin` / `cols` / `rows` / `fontSize` | 默认 offline / eterm-light / 80×24 / 15px |
| 连接策略 | `policy.heartbeatIntervalMs` / `heartbeatString` / `heartbeatTimeoutMs` | 默认 30000ms / `\r` / 90000ms |
| 连接策略 | `policy.reconnect` / `maxReconnect` / `backoffBaseMs` / `backoffMaxMs` | 默认开启、无限重连，退避 1s → 30s |
| 连接策略 | `policy.keepAlive` / `keepAliveDelayMs` / `maxBufferedBytes` | keepalive 开启 30s；输出缓冲上限 2MB |

系统参数（工作号 / 终端号 / 部门号 / 城市 / 打印机）保存在浏览器 localStorage，可 JSON 导入导出；不包含密码等凭据。

## 版本与发布

- 已发布基线：`v0.1.0`（GitHub Release 与标签固定，不再移动、不再更新附件）。
- 之后**每修改一次只递增子版本号**：`0.1.1`、`0.1.2`、`0.1.3`…… 这些是开发子版本，**不创建新的 GitHub Release，也不移动 `v0.1.0` 标签**。
- 当前开发子版本：`0.1.8`。

## 许可证

MIT
