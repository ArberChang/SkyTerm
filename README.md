# SkyTerm

ETERM 黑屏仿真终端 —— DeepSeek Harness（DSH）插件。

在 DSH 左侧栏提供独立入口，带来一个体验优于原生 ETERM 的黑屏仿真终端：支持全部 ETERM 快捷指令与便捷模式、安全的连接管控登记、离线练习与在线业务双模式、可换肤并与 DSH/系统皮肤联动。

## 特性

- **左侧独立入口**：`main` keyed 槽位 + `sidebar.panellist` 图标行，与 Files/Terminal 同级，一键切换主面板。
- **设置中心**：`settings.section` 设置卡，配置远程服务器地址、默认模式、终端尺寸、皮肤、字号。
- **ETERM 仿真终端**：xterm.js 黑屏画布，80×24 网格，SGR/高亮/反显/光标/滚动回看/选区复制。
- **快捷指令与便捷模式**：内置订座（RES）+ 离港（DCS）双体系指令词典 190+ 条（依据中国航信官方手册），Tab 补全、↑↓ 历史、危险指令二次确认。
- **离线练习**：本地模拟器内置订座/离港剧本（航班查询、PNR、值机、配载、关闭发报），断网可完整演练业务流程。
- **安全管控登记**：服务器登记、账号角色（只读/操作/管理）、凭据走 DSH 凭据体系、审计日志留痕可导出。
- **离线/在线双模式**：离线模拟器（断网可用）+ TCP/TLS 直连 + WebSocket 网关代理。
- **连接可靠性**：应用层心跳保活 + TCP keepalive + 断线自动重连（指数退避 + 抖动），输出背压有界，长时间挂机不泄漏内存、不撑爆缓冲。
- **皮肤联动**：内置经典绿/琥珀/白底/高对比/深蓝皮肤，跟随 DSH 或系统深色模式。

## 架构

```
宿主侧（Node）                   客户端侧（Web）
─────────────                   ─────────────
SkyTermService（Typert 远程）     SkyTermClient（Service）
├─ 会话注册                        ├─ main 槽位（SkyTermPanel）
├─ 适配器分发                      ├─ sidebar.panellist 图标
│  ├─ OfflineAdapter 离线模拟器    ├─ settings.section 设置卡
│  ├─ TcpAdapter      TCP/TLS     └─ TerminalCanvas（xterm.js）
│  └─ GatewayAdapter  WebSocket
├─ 安全管控（ConnectionRegistry）
└─ 审计（AuditLog, JSONL）
```

详见 [`docs/design.md`](docs/design.md) 与 [`docs/prd.md`](docs/prd.md)。

## 目录结构

```
src/
├── index.ts            # 宿主入口
├── config.ts           # Config schema（schemastery）
├── service.ts          # SkyTermService（Typert 远程服务）
├── types.ts            # 共享类型
├── adapters/           # offline / tcp / gateway 适配器
├── eterm/              # commands / parser / charmap / scenarios
├── security/           # registry / audit
└── client/             # 客户端半侧
    ├── index.ts        # main + panellist + settings + shortcut
    ├── service.ts      # SkyTermClient
    ├── SkyTermPanel.tsx / TerminalCanvas.tsx / CommandBar.tsx / Toolbar.tsx
    ├── SkyTermSettings.tsx
    └── theme.ts        # 皮肤系统
```

## 安装与构建

依赖 DSH 0.4.x 与 `@deepseek-ai/dsh-*` 包（peer/devDependencies）。

```bash
pnpm install
pnpm build      # tsdown 产出 lib/index.js 与 lib/client.js
```

将本插件加入 DSH profile 后，重启 DSH 即可在左侧栏看到 SkyTerm 入口。

## 配置

在 DSH 设置 → SkyTerm 中登记远程服务器：

- `name`：服务器名称
- `host` / `port`：主机地址与端口
- `protocol`：`tcp`（直连）/ `tls`（加密直连）/ `gateway`（WebSocket 网关）
- 默认模式：`offline`（离线练习）/ `online`（在线业务）

连接策略（心跳 / 重连 / 保活）可在设置卡的「连接策略」区配置：

- `heartbeatIntervalMs`：心跳发送间隔（默认 30s，0 = 关闭）
- `heartbeatString`：心跳内容（默认 `\r`，视主机而定）
- `heartbeatTimeoutMs`：心跳超时判定（默认 90s，超过无数据即判死重连）
- `reconnect` / `maxReconnect`：自动重连开关与次数上限（0 = 无限）
- `backoffBaseMs` / `backoffMaxMs`：退避基数与上限
- `keepAlive` / `keepAliveDelayMs`：TCP keepalive 开关与初始延迟
- `maxBufferedBytes`：输出缓冲上限，超限丢最旧帧防内存涨

## 许可证

MIT
