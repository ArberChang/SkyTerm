# SkyTerm

ETERM 黑屏仿真终端 —— DeepSeek Harness（DSH）插件。

在 DSH 左侧栏提供独立入口，带来一个体验优于原生 ETERM 的终端工作台：订座 + 离港双指令体系、离线练习 / 在线业务双模式、心跳保活与断线重连、安全管控登记与审计、可换肤并跟随 DSH / 系统主题。

![SkyTerm 主面板 · 浅色](docs/assets/panel-light.png)

## 特性

- **左侧独立入口**：`main` keyed 槽位 + `sidebar.panellist` 图标行，与任务看板 / 资料库同级，一键切换主面板。
- **设置中心**：`settings.section` 独立设置页，卡片分组管理远程服务器、默认模式、终端尺寸、皮肤、字号、心跳 / 重连策略。
- **ETERM 仿真终端**：xterm.js 渲染，80×24 网格，SGR / 光标 / 滚动回看 / 选区复制。
- **指令体系**：内置订座（RES）+ 离港（DCS）双体系 190+ 条指令（依据中国航信官方手册），输入动词前缀弹出候选、Tab 补全、↑↓ 历史、危险指令二次确认。
- **离线练习**：本地模拟器内置订座 / 离港剧本（航班查询、PNR、值机、配载、关闭发报），默认自动就绪、断网可完整演练。
- **在线业务**：TCP / TLS 直连 + WebSocket 网关代理，服务器登记与账号角色校验。
- **连接可靠性**：应用层心跳保活 + TCP keepalive + 指数退避自动重连，输出背压有界。
- **安全管控**：服务器登记、账号角色（只读 / 操作 / 管理）、危险指令拦截、审计日志 JSONL 留痕。
- **皮肤联动**：跟随 DSH（读取 design token 真实颜色）、跟随系统、经典绿 / 琥珀 / 白底 / 高对比 / 深蓝。

| 主面板 · 深色 | 设置页 · 浅色 |
|---|---|
| ![主面板深色](docs/assets/panel-dark.png) | ![设置页](docs/assets/settings-light.png) |

## 架构

```
宿主侧（Node，index.js）                客户端侧（浏览器，client.js）
─────────────────────────              ──────────────────────────────
webServer HTTP API /skyterm/api         SkyTermClient（fetch + EventSource）
webServer SSE      /skyterm/stream      ├─ main 槽位 → SkyTermPanel
├─ 会话管理（ActiveSession）             │   ├─ Toolbar（模式分段 / 服务器 / 皮肤 / 状态）
├─ 适配器分发                             │   ├─ TerminalCanvas（xterm.js）
│  ├─ OfflineAdapter  离线模拟器          │   ├─ CommandBar（补全 / 历史 / 危险确认）
│  ├─ TcpAdapter      TCP/TLS + 心跳重连  │   └─ 快捷指令 chips + 状态行
│  └─ GatewayAdapter  WebSocket 网关      ├─ sidebar.panellist → SkyTerm 图标
├─ 安全管控（ConnectionRegistry）         ├─ settings.section → SkyTermSettings
├─ 审计（AuditLog，JSONL）                └─ theme.ts（皮肤联动，读 DSH token）
└─ 有界 outbox（输出背压）
```

- 桥接不依赖 Typert 远程命名空间或 schemastery，采用与 `dsh-task-board` 相同的 **纯 JS + webServer HTTP/SSE** 模式，`engines.dsh` 声明为 `>=0.1.7-rc.2`，并在运行时特性检测旧版 `connection.requestRejection` 鉴权，兼容全部 DSH 版本。
- 界面全部使用 DSH design token（`--dsw-*` / `--dsh-*`），浅色、深色、系统主题自动适配。

详见 [`docs/design.md`](docs/design.md)、[`docs/prd.md`](docs/prd.md)、[`docs/eterm-reference.md`](docs/eterm-reference.md)。

## 目录结构

```
src/
├── index.ts            # 宿主入口（inject: webServer, connection）
├── host.ts             # HTTP API + SSE + 会话管理 + 适配器分发 + 背压
├── config.ts           # 本地 JSON 配置（~/.dsh/skyterm/config.json）
├── types.ts            # 共享类型（ServerProfile / ConnectionPolicy / SkyTermTheme…）
├── adapters/           # offline / tcp / gateway
├── eterm/              # commands（190+ 指令）/ parser / charmap / scenarios
├── security/           # registry（角色权限）/ audit（JSONL）
└── client/             # 客户端半侧源码（esbuild 打包为 client.js）
    ├── index.ts        # main + sidebar.panellist + settings.section
    ├── service.ts      # SkyTermClient（HTTP + EventSource）
    ├── SkyTermPanel.tsx / Toolbar.tsx / TerminalCanvas.tsx / CommandBar.tsx
    ├── SkyTermSettings.tsx
    ├── theme.ts        # 皮肤系统（DSH token 联动）
    ├── styles.ts       # 全部样式（DSH token）
    └── locale.ts       # 中文 / 英文
index.js                # 构建产物：宿主
client.js               # 构建产物：客户端（window.__ModuleLoader__ factory）
build.mjs               # esbuild 构建脚本
cordis.patch.yml        # bundle patch：insert dsh-skyterm
```

## 构建

```bash
npm install          # 仅构建期依赖：esbuild、@xterm/xterm、addon-fit、typescript
npm run build        # node build.mjs → index.js + client.js
```

## 安装到 DSH（当前为 link 安装，改代码后重新 build 即可生效）

在 DSH profile（桌面版为 `~/.dsh/profiles/desktop`）中：

```jsonc
// package.json
{
  "dependencies": { "dsh-skyterm": "link:/absolute/path/to/SkyTerm" },
  "dsh": { "profile": { "bundles": [ /* … */, "dsh-skyterm" ] } }
}
```

```bash
cd ~/.dsh/profiles/desktop
pnpm install
```

重启 DSH 桌面应用（或刷新 DSH Web）后，左侧栏出现 **SkyTerm** 入口；设置 → SkyTerm 可管理服务器与连接策略。

## 配置

配置文件位于 `~/.dsh/skyterm/config.json`，设置页保存后即时生效：

| 分组 | 字段 | 说明 |
|---|---|---|
| 远程服务器 | `servers[]` | `name / host / port / protocol(tcp·tls·gateway) / encoding / eol / handshake / note` |
| 显示与模式 | `defaultMode` | `offline` 离线练习（默认）· `online` 在线业务 |
| 显示与模式 | `skin` | `follow-dsh`（默认）· `follow-system` · `classic-green` · `amber` · `paper` · `high-contrast` · `midnight` |
| 显示与模式 | `cols` / `rows` / `fontSize` | 默认 80 × 24，字号 15 |
| 连接策略 | `policy.heartbeatIntervalMs` / `heartbeatString` / `heartbeatTimeoutMs` | 默认 30000ms / `\r` / 90000ms |
| 连接策略 | `policy.reconnect` / `maxReconnect` / `backoffBaseMs` / `backoffMaxMs` | 默认开启无限重连，退避 1s → 30s |
| 连接策略 | `policy.keepAlive` / `keepAliveDelayMs` | 默认开启 TCP keepalive，30s |
| 连接策略 | `policy.maxBufferedBytes` | 输出缓冲上限，默认 2MB，超限丢最旧帧 |

## 许可证

MIT
