# SkyTerm

ETERM 黑屏仿真终端 —— DeepSeek Harness（DSH）插件，eTerm 3 风格工作台。

在 DSH 左侧栏提供独立入口：菜单栏、图标工具栏、插件栏、多会话标签、终端、信息栏、消息栏、状态栏一应俱全；支持订座（RES）+ 离港（DCS）双指令体系、离线练习 / 在线业务双模式、心跳保活与断线重连、安全管控登记与审计、可换肤并跟随 DSH / 系统主题。

![SkyTerm 主面板 · eTerm 白（白框黑屏）](docs/assets/panel-eterm-light.png)

## 特性

- **左侧独立入口**：`main` keyed 槽位 + `sidebar.panellist` 图标行，与任务看板 / 资料库同级。
- **eTerm 3 风格版式**：标题栏（主机 / 工作号 / 会话名，可显示技术参数）→ 9 项菜单栏（文件 / 编辑 / 网络 / 查看 / 插件 / 设置 / 工具 / 窗口 / 帮助）→ **完整 22 个工具栏按钮**（建立 / 断开 / 设置系统参数 / 批处理设定 / 当前屏幕字体颜色 / Set SOE / Set TabStop / XMIT / 剪切 / 复制 / 粘贴 / 打印 / 发送电子邮件 / 记事本 / 计算器 / 日历 / 酒店预订辅助系统 / 新建窗口 / 帮助中心 / 低成本航空公司 / 政府采购 / 3in1 printer）→ 3in1 Printer 插件栏 → 会话标签 → 终端 → 可选信息栏（酒店 / 租车 / 航空公司）→ 可选消息栏 → 指令 composer → 分段状态栏（系统打印机 / 键盘 / 行列 / 改写 / 连接状态）。
- **参数设置**：设置 → 参数设置… 打开 eTerm 3 风格树形对话框，含全局参数配置、用户设定、代理服务器、邮件设定、数据库设定、本地打印设定、键盘设定（键值表）、批处理设定、工作日志设定、城市代码设定、航空公司代码设定共 14 个节点，全部中文字段，可保存 / 应用 / 导入导出。
- **终端内联输入**：直接在黑屏终端里键入指令，像真实终端一样支持 ←→ / Home / End / Backspace / Delete / Ctrl+C / Ctrl+L / Tab 补全；`↑↓` 快速翻阅历史；快捷栏「历史 ▾」弹层点击回填到终端输入行。底部 composer 仍保留（同一份历史）。
- **eTerm 白皮肤（默认）**：软件外壳（标题栏 / 菜单 / 工具栏 / 信息栏 / 状态栏 / 弹窗）固定白色，终端与指令输入行等操作区纯黑，复刻 eTerm 3 的“白框黑屏”。另内置 Claude 全黑、跟随 DSH、跟随系统、经典绿、琥珀、白底、高对比、深蓝皮肤。
- **多会话**：`Ctrl+N` 新建窗口；标签切换；窗口 → 层叠 / 平铺 / 排列图标；每个会话独立 SSE 流与输出缓冲。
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
│  ├─ TcpAdapter      TCP/TLS + 心跳重连   │   ├─ 信息栏 / 消息栏 / CommandBar / 状态栏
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

## 许可证

MIT
