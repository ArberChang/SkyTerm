// src/host.ts
import { randomUUID } from "node:crypto";
import { execFile } from "node:child_process";

// src/config.ts
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
var DEFAULT_CONFIG = {
  servers: [],
  defaultMode: "offline",
  cols: 80,
  rows: 24,
  skin: "eterm-light",
  fontSize: 15,
  auditEnabled: true,
  policy: {
    heartbeatIntervalMs: 3e4,
    heartbeatString: "\r",
    heartbeatTimeoutMs: 9e4,
    keepAlive: true,
    keepAliveDelayMs: 3e4,
    reconnect: true,
    maxReconnect: 0,
    backoffBaseMs: 1e3,
    backoffMaxMs: 3e4,
    maxBufferedBytes: 2 * 1024 * 1024
  }
};
function configDir() {
  const home = process.env.DSH_HOME || join(homedir(), ".dsh");
  return join(home, "skyterm");
}
function configPath() {
  return join(configDir(), "config.json");
}
function loadConfig() {
  const file = configPath();
  if (!existsSync(file)) return { ...DEFAULT_CONFIG };
  try {
    const parsed = JSON.parse(readFileSync(file, "utf-8"));
    return mergeConfig(DEFAULT_CONFIG, parsed);
  } catch {
    return { ...DEFAULT_CONFIG };
  }
}
function saveConfig(config) {
  const dir = configDir();
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(configPath(), JSON.stringify(config, null, 2), "utf-8");
  return config;
}
function mergeConfig(base, patch) {
  return {
    ...base,
    ...patch,
    policy: { ...base.policy, ...patch.policy ?? {} }
  };
}

// src/adapters/offline.ts
import { EventEmitter } from "node:events";

// src/eterm/parser.ts
function parseCommand(line) {
  const raw = line.trim();
  const match = /^([$@A-Za-z0-9]+)[:/]?(.*)$/.exec(raw);
  const verb = (match?.[1] ?? raw).toUpperCase();
  const body = (match?.[2] ?? "").trim();
  const args = body.length === 0 ? [] : body.split(/[\s,]+/).filter((token) => token.length > 0);
  return { verb, raw, body, args };
}

// src/eterm/scenarios.ts
var resScenarios = [
  {
    id: "res-av",
    match: (cmd) => cmd.verb === "AV" || cmd.verb === "FV",
    reply: (cmd) => {
      const pair = cmd.args[0] ?? "PEKSHA";
      const date = cmd.args[1] ?? "27DEC";
      return [
        `${cmd.verb}:${pair}/${date}  AVAILABILITY`,
        " FLT  DEP  ARR  DEP    ARR    A/C  CLS  STOPS",
        ` CA123 PEK  SHA  08:00  10:10  738  YBHK  0`,
        ` MU510 PEK  SHA  09:30  11:40  320  YBHK  0`,
        ` HO125 PEK  SHA  12:00  14:00  320  YBMQ  0`,
        ""
      ].join("\r\n");
    }
  },
  {
    id: "res-sk",
    match: (cmd) => cmd.verb === "SK" || cmd.verb === "DS",
    reply: (cmd) => {
      const pair = cmd.args[0] ?? "PEKSHA";
      return [
        `${cmd.verb}:${pair}  TIMETABLE`,
        " FLT  DEP  ARR  DEP    ARR    FREQ",
        " CA123 PEK  SHA  08:00  10:10  DAILY",
        " MU510 PEK  SHA  09:30  11:40  DAILY",
        ""
      ].join("\r\n");
    }
  },
  {
    id: "res-rt",
    match: (cmd) => cmd.verb === "RT" || cmd.verb === "RTC",
    reply: (cmd) => {
      const pnr = cmd.args[0] ?? "H3K2LM";
      return [
        `RT:${pnr}`,
        " **ELECTRONIC TICKET PNR**",
        " 1.WANG/LI 2.ZHANG/SAN",
        " 1. CA123 Y 27DEC PEKSHA HK1 0800 1010",
        " PHONE: 13800000000",
        ""
      ].join("\r\n");
    }
  },
  {
    id: "res-detr",
    match: (cmd) => cmd.verb === "DETR" || cmd.verb === "DETN",
    reply: (cmd) => {
      const tn = cmd.args[1] ?? "999-1234567890";
      return [
        `DETR:TN/${tn}`,
        " ISSUED BY: CAAC",
        " PAX: WANG/LI",
        " FLT: CA123 27DEC PEKSHA HK1",
        " FARE: CNY 1234.00",
        " TAX:  CNY 50.00",
        ""
      ].join("\r\n");
    }
  },
  {
    id: "res-pat",
    match: (cmd) => cmd.verb === "PAT",
    reply: () => [
      "PAT:A*CNY",
      " 01 CNY 1234.00  FARE",
      " 02 CNY  50.00  YQ",
      " TTL CNY 1284.00",
      ""
    ].join("\r\n")
  }
];
var dcsScenarios = [
  {
    id: "dcs-sy",
    match: (cmd) => cmd.verb === "SY",
    reply: (cmd) => {
      const flt = cmd.args[0] ?? "CA123";
      const date = cmd.args[1] ?? "27DEC";
      return [
        `SY:${flt}/${date}`,
        ` FLT ${flt} ${date} PEKSHA  A/C 738`,
        " C/M 150  B/M 150  ID  0  GS  0  SBY  0",
        " ACC  0  NACC 150  INF 0",
        ""
      ].join("\r\n");
    }
  },
  {
    id: "dcs-pd",
    match: (cmd) => cmd.verb === "PD",
    reply: () => [
      "PD: ALL",
      " NO  NAME       SEAT  ST  BAG  C/M",
      " 01  WANG/LI    12A   ACC  0    1",
      " 02  ZHANG/SAN  12B   ACC  0    1",
      " 03  LI/SI      12C   NACC 0    1",
      ""
    ].join("\r\n")
  },
  {
    id: "dcs-pa",
    match: (cmd) => cmd.verb === "PA" || cmd.verb === "AC" || cmd.verb === "JC",
    reply: (cmd) => {
      const pax = cmd.args[0] ?? "WANG/LI";
      const seat = cmd.args[1] ?? "12A";
      return [
        `PA:${pax}/${seat}`,
        ` PAX ${pax} ACCEPTED  SEAT ${seat}`,
        " BOARDING PASS ISSUED",
        ""
      ].join("\r\n");
    }
  },
  {
    id: "dcs-se",
    match: (cmd) => cmd.verb === "SE",
    reply: () => [
      "SEAT MAP",
      "   A B C   D E F",
      " 1 . . .   . . .",
      " 2 . . X   . . .",
      " . = AVAILABLE  X = OCCUPIED",
      ""
    ].join("\r\n")
  },
  {
    id: "dcs-ci",
    match: (cmd) => cmd.verb === "CI" || cmd.verb === "CCL" || cmd.verb === "CC",
    reply: (cmd) => {
      const flt = cmd.args[0] ?? "CA123";
      return [
        `${cmd.verb}:${flt} ${cmd.args[1] ?? "27DEC"}`,
        " FLIGHT CLOSED",
        " MESSAGE SENT",
        ""
      ].join("\r\n");
    }
  },
  {
    id: "dcs-lfsd",
    match: (cmd) => cmd.verb === "LFSD",
    reply: (cmd) => {
      const flt = cmd.args[0] ?? "CA123";
      return [
        `LFSD:${flt}/${cmd.args[1] ?? "27DEC"}`,
        " LOAD CLOSED",
        " LOADSHEET READY TO PRINT",
        ""
      ].join("\r\n");
    }
  },
  {
    id: "dcs-ft",
    match: (cmd) => cmd.verb === "FT",
    reply: (cmd) => {
      const flt = cmd.args[0] ?? "CA123";
      return [
        `FT:${flt}/${cmd.args[1] ?? "27DEC"}`,
        " DEFAULT FLIGHT SET",
        ""
      ].join("\r\n");
    }
  },
  {
    id: "dcs-if",
    match: (cmd) => cmd.verb === "IF",
    reply: (cmd) => {
      const flt = cmd.args[0] ?? "CA123";
      return [
        `IF:${flt}/${cmd.args[1] ?? "27DEC"}`,
        " FLIGHT INITIALIZED",
        ""
      ].join("\r\n");
    }
  }
];
var BUILTIN_SCENARIOS = [
  ...resScenarios,
  ...dcsScenarios,
  {
    id: "fallback",
    match: () => true,
    reply: (cmd) => ` ${cmd.verb.toUpperCase()} \u6307\u4EE4\u5DF2\u6536\u5230 \xB7 \u79BB\u7EBF\u6A21\u62DF\u5668\u6682\u65E0\u8BE5\u6307\u4EE4\u7684\u4EFF\u771F\u5267\u672C\r
`
  }
];
function resolveScenario(cmd, scenarios) {
  return scenarios.find((s) => s.match(cmd));
}

// src/adapters/offline.ts
var OfflineAdapter = class {
  kind = "offline";
  events = new EventEmitter();
  status = "idle";
  scenarios = [...BUILTIN_SCENARIOS];
  /** 追加自定义剧本（后注册先匹配）。 */
  extend(scenarios) {
    this.scenarios.unshift(...scenarios);
  }
  async connect(opts) {
    this.setStatus("connecting");
    this.setStatus("connected");
    this.emit(`\x1B[1mSkyTerm \u79BB\u7EBF\u6A21\u62DF\u5668\x1B[0m  \x1B[2m${opts.cols}\xD7${opts.rows} \xB7 \u4E0D\u8FDE\u63A5\u771F\u5B9E\u4E3B\u673A\x1B[0m\r
`);
    this.emit("\x1B[2m\u8F93\u5165 HELP:\u52A8\u8BCD \u67E5\u770B\u6307\u4EE4\u5E2E\u52A9\uFF1B\u793A\u4F8B\uFF1AAV:PEKSHA/27DEC \u67E5\u822A\u73ED\uFF0CRT:H3K2LM \u53D6 PNR\uFF0CSY:CA123/27DEC \u770B\u822A\u73ED\u72B6\u6001\x1B[0m\r\n\r\n");
    this.emit("\x1B[1m\u276F\x1B[0m ");
  }
  send(data) {
    const cmd = parseCommand(data);
    const scenario = resolveScenario(cmd, this.scenarios);
    const reply = scenario ? scenario.reply(cmd) : "";
    if (reply) this.emit(reply + "\r\n");
    this.emit("\x1B[1m\u276F\x1B[0m ");
  }
  onData(cb) {
    this.events.on("data", cb);
    return () => this.events.off("data", cb);
  }
  onStatus(cb) {
    this.events.on("status", cb);
    return () => this.events.off("status", cb);
  }
  async close() {
    this.setStatus("closed");
  }
  emit(chunk) {
    this.events.emit("data", chunk);
  }
  setStatus(status, error) {
    this.status = status;
    this.events.emit("status", status, error);
  }
};

// src/adapters/tcp.ts
import { EventEmitter as EventEmitter2 } from "node:events";
import net from "node:net";
import tls from "node:tls";

// src/eterm/charmap.ts
var LINE_DRAWING = /* @__PURE__ */ new Map([
  ["\u2500", "\u2500"],
  ["\u2502", "\u2502"],
  ["\u250C", "\u250C"],
  ["\u2510", "\u2510"],
  ["\u2514", "\u2514"],
  ["\u2518", "\u2518"],
  ["\u251C", "\u251C"],
  ["\u2524", "\u2524"],
  ["\u252C", "\u252C"],
  ["\u2534", "\u2534"],
  ["\u253C", "\u253C"]
]);
function normalizeHostChunk(chunk) {
  let out = chunk;
  for (const [from, to] of LINE_DRAWING) out = out.replaceAll(from, to);
  return out;
}

// src/adapters/tcp.ts
var EOL_BYTES = { CR: "\r", LF: "\n", CRLF: "\r\n" };
function isLegacyEtermHost(host) {
  const normalized = host.trim().toLowerCase();
  if (net.isIP(normalized) !== 0) return true;
  return normalized === "eterm.com.cn" || normalized.endsWith(".eterm.com.cn") || normalized === "travelsky.com" || normalized.endsWith(".travelsky.com");
}
function tlsOptionsFor(profile) {
  const legacy = isLegacyEtermHost(profile.host);
  return {
    host: profile.host,
    port: profile.port,
    ...net.isIP(profile.host.trim()) !== 0 ? {} : { servername: profile.host },
    rejectUnauthorized: !legacy
  };
}
var TcpAdapter = class {
  kind = "tcp";
  events = new EventEmitter2();
  socket;
  status = "idle";
  opts;
  profile;
  policy;
  attempt = 0;
  heartbeatTimer;
  reconnectTimer;
  lastActivity = 0;
  closed = false;
  disposed = false;
  constructor(policy) {
    this.policy = policy;
  }
  async connect(opts, profile) {
    this.opts = opts;
    this.profile = profile;
    this.closed = false;
    this.disposed = false;
    this.attempt = 0;
    this.setStatus("connecting");
    await this.open();
  }
  async open() {
    if (this.disposed || this.closed) return;
    const profile = this.profile;
    const opts = this.opts;
    if (!profile || !opts) return;
    this.teardownSocket();
    let socket;
    try {
      socket = await this.openSocket(profile, opts);
    } catch (error) {
      if (this.disposed || this.closed) return;
      this.setStatus("error", error instanceof Error ? error : new Error(String(error)));
      this.scheduleReconnect();
      return;
    }
    if (this.disposed || this.closed) {
      socket.destroy();
      return;
    }
    this.socket = socket;
    if (this.policy.keepAlive) {
      socket.setKeepAlive(true, this.policy.keepAliveDelayMs);
    }
    socket.setNoDelay(true);
    socket.on("data", (buf) => {
      if (this.socket !== socket) return;
      this.lastActivity = Date.now();
      const text = normalizeHostChunk(buf.toString(profile.encoding ?? "utf-8"));
      this.emit(text);
    });
    socket.on("error", (error) => {
      if (this.socket !== socket) return;
      this.setStatus("error", error);
    });
    socket.on("close", () => {
      if (this.socket !== socket) return;
      this.socket = void 0;
      this.stopHeartbeat();
      if (this.disposed || this.closed) {
        this.setStatus("closed");
        return;
      }
      this.scheduleReconnect();
    });
    this.attempt = 0;
    this.lastActivity = Date.now();
    this.setStatus("connected");
    if (profile.handshake) this.writeRaw(profile.handshake);
    this.startHeartbeat();
  }
  /** 建立到目标主机的连接：直连，或经 HTTP CONNECT / SOCKS5 代理隧道。 */
  async openSocket(profile, opts) {
    const isTls = profile.protocol === "tls";
    const proxy = opts.proxy;
    if (!proxy?.enabled || !proxy.host.trim()) {
      return await new Promise((resolve, reject) => {
        const socket = isTls ? tls.connect(tlsOptionsFor(profile)) : net.connect({ host: profile.host, port: profile.port });
        const readyEvent = isTls ? "secureConnect" : "connect";
        const onReady = () => {
          cleanup();
          resolve(socket);
        };
        const onError = (error) => {
          cleanup();
          socket.destroy();
          reject(error);
        };
        const cleanup = () => {
          socket.off(readyEvent, onReady);
          socket.off("error", onError);
        };
        socket.once(readyEvent, onReady);
        socket.once("error", onError);
      });
    }
    const raw = await this.tunnelThroughProxy(proxy, profile);
    if (!isTls) return raw;
    return await new Promise((resolve, reject) => {
      const secured = tls.connect({
        socket: raw,
        ...net.isIP(profile.host.trim()) !== 0 ? {} : { servername: profile.host },
        rejectUnauthorized: !isLegacyEtermHost(profile.host)
      });
      const onReady = () => {
        cleanup();
        resolve(secured);
      };
      const onError = (error) => {
        cleanup();
        raw.destroy();
        reject(error);
      };
      const cleanup = () => {
        secured.off("secureConnect", onReady);
        secured.off("error", onError);
      };
      secured.once("secureConnect", onReady);
      secured.once("error", onError);
    });
  }
  /** 通过 SOCKS5 或 HTTP CONNECT 代理建立到目标主机端口的 TCP 隧道。 */
  async tunnelThroughProxy(proxy, profile) {
    const raw = net.connect({ host: proxy.host.trim(), port: proxy.port });
    await new Promise((resolve, reject) => {
      const onConnect = () => {
        cleanup();
        resolve();
      };
      const onError = (error) => {
        cleanup();
        reject(error);
      };
      const cleanup = () => {
        raw.off("connect", onConnect);
        raw.off("error", onError);
      };
      raw.once("connect", onConnect);
      raw.once("error", onError);
    }).catch((error) => {
      raw.destroy();
      throw error;
    });
    let inbox = Buffer.alloc(0);
    const readMore = () => new Promise((resolve, reject) => {
      const onData = (chunk) => {
        cleanup();
        resolve(chunk);
      };
      const onError = (error) => {
        cleanup();
        reject(error);
      };
      const onClose = () => {
        cleanup();
        reject(new Error("\u4EE3\u7406\u670D\u52A1\u5668\u5173\u95ED\u4E86\u8FDE\u63A5"));
      };
      const cleanup = () => {
        raw.off("data", onData);
        raw.off("error", onError);
        raw.off("close", onClose);
      };
      raw.once("data", onData);
      raw.once("error", onError);
      raw.once("close", onClose);
    });
    const readAtLeast = async (count) => {
      while (inbox.length < count) inbox = Buffer.concat([inbox, await readMore()]);
      const out = inbox.subarray(0, count);
      inbox = inbox.subarray(count);
      return out;
    };
    try {
      const type = (proxy.type || "Socks5").toLowerCase();
      if (type.includes("http")) {
        const credentials = !proxy.noAuth && (proxy.username || proxy.password) ? `Proxy-Authorization: Basic ${Buffer.from(`${proxy.username ?? ""}:${proxy.password ?? ""}`).toString("base64")}\r
` : "";
        raw.write(`CONNECT ${profile.host}:${profile.port} HTTP/1.1\r
Host: ${profile.host}:${profile.port}\r
${credentials}Proxy-Connection: keep-alive\r
\r
`);
        let header = "";
        while (!header.includes("\r\n\r\n")) {
          const chunk = await readMore();
          header += chunk.toString("latin1");
          inbox = Buffer.concat([inbox, chunk]);
        }
        const headerText = header.slice(0, header.indexOf("\r\n\r\n"));
        const status = /^HTTP\/1\.[01]\s+(\d{3})/.exec(headerText)?.[1];
        if (status !== "200") throw new Error(`HTTP \u4EE3\u7406 CONNECT \u5931\u8D25\uFF08${status ?? "\u65E0\u54CD\u5E94"}\uFF09`);
        return raw;
      }
      const useAuth = !proxy.noAuth && Boolean(proxy.username || proxy.password);
      raw.write(useAuth ? Buffer.from([5, 2, 0, 2]) : Buffer.from([5, 1, 0]));
      const selected = await readAtLeast(2);
      if (selected[0] !== 5) throw new Error("SOCKS5 \u4EE3\u7406\u54CD\u5E94\u65E0\u6548");
      const method = selected[1];
      if (method === 255) throw new Error("SOCKS5 \u4EE3\u7406\u62D2\u7EDD\u4E86\u8BA4\u8BC1\u65B9\u5F0F");
      if (method === 2) {
        const user = Buffer.from(proxy.username ?? "");
        const pass = Buffer.from(proxy.password ?? "");
        if (user.length > 255 || pass.length > 255) throw new Error("SOCKS5 \u4EE3\u7406\u7528\u6237\u540D\u6216\u5BC6\u7801\u8FC7\u957F");
        raw.write(Buffer.concat([Buffer.from([1, user.length]), user, Buffer.from([pass.length]), pass]));
        const auth = await readAtLeast(2);
        if (auth[1] !== 0) throw new Error("SOCKS5 \u4EE3\u7406\u7528\u6237\u540D/\u5BC6\u7801\u8BA4\u8BC1\u5931\u8D25");
      } else if (method !== 0) {
        throw new Error("SOCKS5 \u4EE3\u7406\u8981\u6C42\u4E0D\u652F\u6301\u7684\u8BA4\u8BC1\u65B9\u5F0F");
      }
      const targetHost = Buffer.from(profile.host);
      const port = Buffer.alloc(2);
      port.writeUInt16BE(profile.port, 0);
      raw.write(Buffer.concat([Buffer.from([5, 1, 0, 3, targetHost.length]), targetHost, port]));
      const reply = await readAtLeast(4);
      if (reply[1] !== 0) throw new Error(`SOCKS5 \u4EE3\u7406\u8FDE\u63A5\u76EE\u6807\u5931\u8D25\uFF08\u4EE3\u7801 ${reply[1]}\uFF09`);
      let addressLength = 0;
      if (reply[3] === 1) addressLength = 4;
      else if (reply[3] === 4) addressLength = 16;
      else if (reply[3] === 3) {
        const lengthByte = await readAtLeast(1);
        addressLength = lengthByte[0];
      } else throw new Error("SOCKS5 \u4EE3\u7406\u8FD4\u56DE\u4E86\u672A\u77E5\u5730\u5740\u7C7B\u578B");
      await readAtLeast(addressLength + 2);
      return raw;
    } catch (error) {
      raw.destroy();
      throw error;
    }
  }
  /** 单一定时器：发心跳 + 判超时。 */
  startHeartbeat() {
    this.stopHeartbeat();
    const interval = this.policy.heartbeatIntervalMs;
    if (interval <= 0) return;
    this.lastActivity = Date.now();
    this.heartbeatTimer = setInterval(() => {
      this.tick();
    }, interval);
    this.heartbeatTimer.unref?.();
  }
  stopHeartbeat() {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = void 0;
    }
  }
  tick() {
    const socket = this.socket;
    if (!socket || socket.destroyed) return;
    const now = Date.now();
    if (this.policy.heartbeatTimeoutMs > 0 && now - this.lastActivity > this.policy.heartbeatTimeoutMs) {
      this.emit("\r\n[\u5FC3\u8DF3\u8D85\u65F6\uFF0C\u8FDE\u63A5\u5DF2\u4E2D\u65AD\uFF0C\u5C1D\u8BD5\u91CD\u8FDE\u2026]\r\n");
      socket.destroy();
      return;
    }
    if (this.policy.heartbeatString) this.writeRaw(this.policy.heartbeatString);
  }
  scheduleReconnect() {
    if (this.disposed || this.closed || !this.policy.reconnect) {
      this.setStatus("closed");
      return;
    }
    if (this.policy.maxReconnect > 0 && this.attempt >= this.policy.maxReconnect) {
      this.setStatus("closed");
      return;
    }
    if (this.status === "reconnecting") return;
    this.setStatus("reconnecting");
    const delay = this.backoffDelay(this.attempt);
    this.attempt += 1;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = void 0;
      void this.open();
    }, delay);
    this.reconnectTimer.unref?.();
  }
  /** 指数退避 + 抖动（50%–100%），避免雷鸣群效应。 */
  backoffDelay(attempt) {
    const exp = Math.min(this.policy.backoffBaseMs * 2 ** attempt, this.policy.backoffMaxMs);
    return Math.round(exp * (0.5 + Math.random() * 0.5));
  }
  send(data) {
    this.writeRaw(data);
  }
  writeRaw(data) {
    const profile = this.profile;
    if (!profile) return;
    const eol = EOL_BYTES[profile.eol ?? "CR"];
    this.socket?.write(data + eol, profile.encoding ?? "utf-8");
  }
  onData(cb) {
    this.events.on("data", cb);
    return () => this.events.off("data", cb);
  }
  onStatus(cb) {
    this.events.on("status", cb);
    return () => this.events.off("status", cb);
  }
  /** 主动关闭：不再重连。 */
  async close() {
    this.closed = true;
    this.stopHeartbeat();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = void 0;
    }
    this.teardownSocket();
    this.setStatus("closed");
  }
  /** 彻底销毁：释放全部资源，永不重连。 */
  dispose() {
    this.disposed = true;
    void this.close();
  }
  /** 清空 socket 与心跳定时器，先解绑监听再销毁，防止泄漏。 */
  teardownSocket() {
    this.stopHeartbeat();
    const socket = this.socket;
    this.socket = void 0;
    if (socket) {
      socket.removeAllListeners();
      socket.destroy();
    }
  }
  emit(chunk) {
    this.events.emit("data", chunk);
  }
  setStatus(status, error) {
    this.status = status;
    this.events.emit("status", status, error);
  }
};

// src/adapters/gateway.ts
import { EventEmitter as EventEmitter3 } from "node:events";
var GatewayAdapter = class {
  kind = "gateway";
  events = new EventEmitter3();
  ws;
  status = "idle";
  async connect(opts, profile) {
    if (!profile) throw new Error("gateway adapter requires a server profile");
    if (typeof WebSocket === "undefined") throw new Error("gateway adapter requires Node >= 20.10 (global WebSocket)");
    this.setStatus("connecting");
    const url = `ws://${profile.host}:${profile.port}`;
    this.ws = new WebSocket(url);
    this.ws.addEventListener("open", () => {
      this.setStatus("connected");
      if (profile.handshake) this.ws?.send(profile.handshake);
    });
    this.ws.addEventListener("message", (event) => {
      this.emit(String(event.data));
    });
    this.ws.addEventListener("error", (event) => {
      this.setStatus("error", new Error("gateway error"));
      void event;
    });
    this.ws.addEventListener("close", () => {
      this.setStatus("closed");
    });
  }
  send(data) {
    if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(data);
  }
  onData(cb) {
    this.events.on("data", cb);
    return () => this.events.off("data", cb);
  }
  onStatus(cb) {
    this.events.on("status", cb);
    return () => this.events.off("status", cb);
  }
  async close() {
    this.setStatus("closed");
    this.ws?.close();
    this.ws = void 0;
  }
  emit(chunk) {
    this.events.emit("data", chunk);
  }
  setStatus(status, error) {
    this.status = status;
    this.events.emit("status", status, error);
  }
};

// src/security/registry.ts
var ConnectionRegistry = class {
  authorized = /* @__PURE__ */ new Map();
  firstConnects = /* @__PURE__ */ new Set();
  /** 已登记的授权数量（为 0 时表示尚未启用权限名单）。 */
  get size() {
    return this.authorized.size;
  }
  /** 登记账号授权。 */
  register(grant) {
    this.authorized.set(grant.account, grant);
  }
  /** 查询账号角色；未登记返回 undefined。 */
  roleOf(account) {
    return this.authorized.get(account)?.role;
  }
  /** 是否允许该账号连接指定服务器。 */
  canConnect(account, serverId) {
    const grant = this.authorized.get(account);
    if (!grant) return false;
    return grant.serverIds.length === 0 || grant.serverIds.includes(serverId);
  }
  /** 首次连接标记：返回 true 表示这是首次（需客户端弹确认）。 */
  markFirstConnect(key) {
    if (this.firstConnects.has(key)) return false;
    this.firstConnects.add(key);
    return true;
  }
  /** 是否允许执行危险指令（仅 admin 角色）。 */
  canRunDangerous(account) {
    return this.roleOf(account) === "admin";
  }
};
function resolveServer(servers, serverId) {
  return servers.find((s) => s.id === serverId);
}

// src/security/audit.ts
import { appendFileSync, existsSync as existsSync2, mkdirSync as mkdirSync2, readFileSync as readFileSync2 } from "node:fs";
import { homedir as homedir2 } from "node:os";
import { join as join2 } from "node:path";
var AuditLog = class {
  file;
  enabled = true;
  constructor(dir = join2(homedir2(), ".dsh", "skyterm-audit")) {
    if (!existsSync2(dir)) mkdirSync2(dir, { recursive: true });
    this.file = join2(dir, "audit.jsonl");
  }
  setEnabled(enabled) {
    this.enabled = enabled;
  }
  record(entry) {
    if (!this.enabled) return;
    const line = JSON.stringify({ ...entry, ts: Date.now() }) + "\n";
    appendFileSync(this.file, line, "utf-8");
  }
  /** 读取全部记录（供诊断/导出）。 */
  read() {
    if (!existsSync2(this.file)) return [];
    return readFileSync2(this.file, "utf-8").split("\n").filter((line) => line.trim().length > 0).map((line) => JSON.parse(line));
  }
  get path() {
    return this.file;
  }
};

// src/eterm/commands.ts
var RES_COMMANDS = [
  // —— 系统 / 工作区 ——
  { verb: "$$OPEN", domain: "res", category: "system", name: "\u8FDB\u5165\u7CFB\u7EDF", desc: "\u8FDB\u5165\u8BA2\u5EA7\u7CFB\u7EDF", syntax: "$$OPEN TIPC3", example: "$$OPEN TIPC3" },
  { verb: "DA", domain: "res", category: "system", name: "\u5DE5\u4F5C\u533A\u663E\u793A", desc: "\u663E\u793A\u8425\u4E1A\u5458\u5DE5\u4F5C\u533A\u4FE1\u606F", syntax: "DA", example: "DA" },
  { verb: "SI", domain: "res", category: "system", name: "\u8F93\u5165\u5DE5\u4F5C\u53F7", desc: "\u8F93\u5165\u8425\u4E1A\u5458\u5DE5\u4F5C\u53F7", syntax: "SI:\u5DE5\u4F5C\u53F7/\u5BC6\u7801", example: "SI:12345/ABC" },
  { verb: "AN", domain: "res", category: "system", name: "\u4FEE\u6539\u5BC6\u7801", desc: "\u4FEE\u6539\u8425\u4E1A\u5458\u5BC6\u7801", syntax: "AN:\u65E7\u5BC6\u7801/\u65B0\u5BC6\u7801", example: "AN:ABC/XYZ" },
  { verb: "AO", domain: "res", category: "system", name: "\u4E34\u65F6\u9000\u51FA", desc: "\u4E34\u65F6\u9000\u51FA\u7CFB\u7EDF", syntax: "AO", example: "AO" },
  { verb: "AI", domain: "res", category: "system", name: "\u6062\u590D\u9000\u51FA", desc: "\u6062\u590D\u4E34\u65F6\u9000\u51FA", syntax: "AI:\u5DE5\u4F5C\u533A", example: "AI:12345" },
  { verb: "SO", domain: "res", category: "system", name: "\u9000\u51FA\u5DE5\u4F5C\u53F7", desc: "\u9000\u51FA\u5DE5\u4F5C\u53F7", syntax: "SO", example: "SO" },
  // —— 航班信息查询 ——
  { verb: "SK", domain: "res", category: "flight-query", name: "\u822A\u73ED\u65F6\u523B\u663E\u793A", desc: "\u663E\u793A\u822A\u73ED\u65F6\u523B\u8868", syntax: "SK:\u57CE\u5E02\u5BF9/\u65E5\u671F/\u822A\u53F8", example: "SK:PEKSHA/27DEC/CA" },
  { verb: "DS", domain: "res", category: "flight-query", name: "\u73ED\u673A\u65F6\u523B\u8868", desc: "\u6307\u5B9A\u65E5\u671F\u7684\u73ED\u673A\u65F6\u523B\u8868", syntax: "DS:\u57CE\u5E02\u5BF9/\u65E5\u671F", example: "DS:PEKSHA/27DEC" },
  { verb: "AV", domain: "res", category: "flight-query", name: "\u5269\u4F59\u5EA7\u4F4D", desc: "\u53EF\u9884\u8BA2\u7684\u5269\u4F59\u5EA7\u4F4D\u72B6\u6001\u663E\u793A", syntax: "AV:\u57CE\u5E02\u5BF9/\u65E5\u671F", example: "AV:PEKSHA/27DEC" },
  { verb: "FV", domain: "res", category: "flight-query", name: "\u6700\u65E9\u53EF\u5229\u7528\u822A\u73ED", desc: "\u6700\u65E9\u53EF\u5229\u7528\u822A\u73ED\u663E\u793A", syntax: "FV:\u57CE\u5E02\u5BF9/\u65E5\u671F", example: "FV:PEKSHA/27DEC" },
  { verb: "IT", domain: "res", category: "flight-query", name: "\u822A\u7A0B\u60C5\u51B5", desc: "\u822A\u7A0B\u60C5\u51B5\u663E\u793A", syntax: "IT:\u57CE\u5E02\u5BF9", example: "IT:PEKSHA" },
  { verb: "FF", domain: "res", category: "flight-query", name: "\u822A\u73ED\u60C5\u51B5", desc: "\u822A\u73ED\u60C5\u51B5\u663E\u793A", syntax: "FF:\u822A\u73ED\u53F7/\u65E5\u671F", example: "FF:CA123/27DEC" },
  { verb: "DSG", domain: "res", category: "flight-query", name: "\u822A\u6BB5\u60C5\u51B5", desc: "\u822A\u6BB5\u60C5\u51B5\u663E\u793A", syntax: "DSG:\u822A\u73ED\u53F7/\u65E5\u671F", example: "DSG:CA123/27DEC" },
  { verb: "FD", domain: "res", category: "flight-query", name: "\u7968\u4EF7\u663E\u793A", desc: "\u7968\u4EF7\u663E\u793A", syntax: "FD:\u57CE\u5E02\u5BF9/\u8231\u4F4D/\u65E5\u671F", example: "FD:PEKSHA/Y/27DEC" },
  // —— 旅客订座记录（PNR）——
  { verb: "NM", domain: "res", category: "pnr", name: "\u59D3\u540D\u7EC4", desc: "\u8F93\u5165\u65C5\u5BA2\u59D3\u540D", syntax: "NM:1\u59D3\u6C0F/\u540D 2\u59D3\u6C0F/\u540D", example: "NM:1WANG/LI 2ZHANG/SAN" },
  { verb: "SS", domain: "res", category: "pnr", name: "\u5EFA\u7ACB\u822A\u6BB5\u7EC4", desc: "\u76F4\u63A5\u5EFA\u7ACB\u822A\u6BB5\u7EC4", syntax: "SS:\u822A\u73ED\u53F7 \u8231\u4F4D \u65E5\u671F \u57CE\u5E02\u5BF9 \u4EBA\u6570", example: "SS:CA123 Y 27DEC PEKSHA NN1" },
  { verb: "SD", domain: "res", category: "pnr", name: "\u822A\u6BB5\u663E\u793A", desc: "\u663E\u793A\u822A\u6BB5\u53EF\u7528\u72B6\u6001/\u5EFA\u7ACB\u822A\u6BB5", syntax: "SD:\u822A\u73ED\u53F7/\u8231\u4F4D/\u65E5\u671F", example: "SD:CA123/Y/27DEC" },
  { verb: "SA", domain: "res", category: "pnr", name: "\u9700\u6C42\u822A\u6BB5", desc: "\u5EFA\u7ACB\u9700\u6C42\u822A\u6BB5", syntax: "SA:\u822A\u73ED\u53F7 \u8231\u4F4D \u65E5\u671F \u57CE\u5E02\u5BF9 \u4EBA\u6570", example: "SA:CA123 Y 27DEC PEKSHA NN1" },
  { verb: "SN", domain: "res", category: "pnr", name: "\u822A\u73ED\u8854\u63A5", desc: "\u5EFA\u7ACB\u822A\u73ED\u8854\u63A5", syntax: "SN:\u822A\u73ED\u53F7/\u65E5\u671F \u57CE\u5E02\u5BF9", example: "SN:CA123/27DEC PEKSHA" },
  { verb: "CT", domain: "res", category: "pnr", name: "\u8054\u7CFB\u7EC4", desc: "\u8F93\u5165\u8054\u7CFB\u4FE1\u606F", syntax: "CT:\u57CE\u5E02 \u7535\u8BDD", example: "CT:PEK 13800000000" },
  { verb: "TK", domain: "res", category: "pnr", name: "\u51FA\u7968\u7EC4", desc: "\u8F93\u5165\u51FA\u7968\u65F6\u9650", syntax: "TK:TL/\u65E5\u671F", example: "TK:TL/28DEC" },
  { verb: "SSR", domain: "res", category: "pnr", name: "\u7279\u6B8A\u670D\u52A1\u7EC4", desc: "\u8F93\u5165\u7279\u6B8A\u670D\u52A1\u7533\u8BF7", syntax: "SSR:\u7C7B\u578B \u822A\u53F8 \u6570\u91CF/\u6587\u672C", example: "SSR:WCHR CA NN1" },
  { verb: "OSI", domain: "res", category: "pnr", name: "\u5176\u4ED6\u670D\u52A1", desc: "\u8F93\u5165\u5176\u4ED6\u670D\u52A1\u60C5\u51B5", syntax: "OSI:\u822A\u53F8 \u6587\u672C", example: "OSI:CA PLS CONTACT PAX" },
  { verb: "RMK", domain: "res", category: "pnr", name: "\u5907\u6CE8\u7EC4", desc: "\u8F93\u5165\u5907\u6CE8", syntax: "RMK:\u6587\u672C", example: "RMK:VIP PAX" },
  { verb: "MA", domain: "res", category: "pnr", name: "\u90AE\u5BC4\u5730\u5740", desc: "\u8F93\u5165\u90AE\u5BC4\u5730\u5740\u7EC4", syntax: "MA:\u5730\u5740", example: "MA:BEIJING/CHINA" },
  { verb: "OP", domain: "res", category: "pnr", name: "\u9009\u62E9\u5904\u7406\u7EC4", desc: "\u8F93\u5165\u9009\u62E9\u5904\u7406\u7EC4", syntax: "OP:\u5185\u5BB9", example: "OP:XXX" },
  { verb: "BA", domain: "res", category: "pnr", name: "\u5F00\u5E10\u5730\u5740\u7EC4", desc: "\u8F93\u5165\u5F00\u5E10\u5730\u5740", syntax: "BA:\u5730\u5740", example: "BA:BEIJING/CHINA" },
  { verb: "RT", domain: "res", category: "pnr", name: "\u63D0\u53D6\u8BB0\u5F55", desc: "\u6309\u8BB0\u5F55\u7F16\u53F7\u63D0\u53D6 PNR", syntax: "RT:\u8BB0\u5F55\u7F16\u53F7", example: "RT:H3K2LM" },
  { verb: "RTC", domain: "res", category: "pnr", name: "\u63D0\u53D6\u5B8C\u6574\u8BB0\u5F55", desc: "\u63D0\u53D6\u5B8C\u6574 PNR", syntax: "RTC:\u8BB0\u5F55\u7F16\u53F7", example: "RTC:H3K2LM" },
  { verb: "RTN", domain: "res", category: "pnr", name: "\u6309\u59D3\u540D\u63D0\u53D6", desc: "\u6309\u65C5\u5BA2\u59D3\u540D\u63D0\u53D6 PNR", syntax: "RTN:\u59D3\u540D/\u822A\u73ED/\u65E5\u671F", example: "RTN:WANG/CA123/27DEC" },
  { verb: "CS", domain: "res", category: "pnr", name: "\u8C03\u6574\u822A\u6BB5\u987A\u5E8F", desc: "\u8C03\u6574\u822A\u6BB5\u987A\u5E8F", syntax: "CS:\u5E8F\u53F7/\u5E8F\u53F7", example: "CS:2/1" },
  { verb: "ES", domain: "res", category: "pnr", name: "\u5E76\u5165\u822A\u6BB5", desc: "\u5C06\u5EFA\u7ACB\u7684\u822A\u6BB5\u5E76\u5165 PNR", syntax: "ES:\u5185\u5BB9", example: "ES:CA123" },
  { verb: "SP", domain: "res", category: "pnr", name: "\u5206\u79BB PNR", desc: "\u5206\u79BB\u65C5\u5BA2\u8BA2\u5EA7\u8BB0\u5F55", syntax: "SP:\u5E8F\u53F7", example: "SP:2" },
  { verb: "GN", domain: "res", category: "pnr", name: "\u56E2\u4F53\u59D3\u540D\u7EC4", desc: "\u5EFA\u7ACB\u56E2\u4F53\u59D3\u540D\u7EC4", syntax: "GN:\u4EBA\u6570 \u56E2\u4F53\u540D", example: "GN:10 TOUR/BEIJING" },
  { verb: "ML", domain: "res", category: "pnr", name: "\u540D\u5355\u63D0\u53D6", desc: "\u6839\u636E\u65C5\u5BA2\u540D\u5355\u63D0\u53D6 PNR", syntax: "ML:\u9009\u9879/\u822A\u73ED\u53F7/\u65E5\u671F", example: "ML:C/CA123/27DEC" },
  { verb: "IG", domain: "res", category: "pnr", name: "\u5FFD\u7565/\u8FD8\u539F", desc: "\u8FD8\u539F PNR \u5F53\u524D\u4FEE\u6539", syntax: "IG", example: "IG" },
  { verb: "@", domain: "res", category: "pnr", name: "\u5C01\u53E3", desc: "PNR \u751F\u6548\u5C01\u53E3\uFF08\u6216 \\\uFF09", syntax: "@", example: "@" },
  { verb: "XE", domain: "res", category: "pnr", name: "\u53D6\u6D88", desc: "\u53D6\u6D88\u822A\u6BB5/\u5143\u7D20", syntax: "XE:\u5E8F\u53F7", example: "XE:2", dangerous: true },
  // —— 机上座位 ——
  { verb: "ASR", domain: "res", category: "seat", name: "\u673A\u4E0A\u5EA7\u4F4D\u9884\u5B9A", desc: "\u663E\u793A ASR \u822A\u73ED\u5E76\u9884\u5B9A\u5EA7\u4F4D", syntax: "ASR:\u822A\u73ED/\u65E5\u671F/\u5EA7\u4F4D", example: "ASR:CA123/27DEC/12A" },
  { verb: "ADM", domain: "res", category: "seat", name: "\u5EA7\u4F4D\u56FE", desc: "\u663E\u793A\u822A\u73ED\u5EA7\u4F4D\u56FE", syntax: "ADM:\u822A\u73ED/\u65E5\u671F", example: "ADM:CA123/27DEC" },
  // —— 出票 / 运价 ——
  { verb: "DETR", domain: "res", category: "ticket", name: "\u63D0\u53D6\u5BA2\u7968", desc: "\u63D0\u53D6\u5BA2\u7968\u4FE1\u606F", syntax: "DETR:TN/\u7968\u53F7", example: "DETR:TN/999-1234567890" },
  { verb: "DETN", domain: "res", category: "ticket", name: "\u7968\u9762\u663E\u793A", desc: "\u663E\u793A\u5BA2\u7968\u7968\u9762", syntax: "DETN:TN/\u7968\u53F7", example: "DETN:TN/999-1234567890" },
  { verb: "PAT", domain: "res", category: "ticket", name: "\u8FD0\u4EF7\u8BA1\u7B97", desc: "\u81EA\u52A8\u8FD0\u4EF7\u8BA1\u7B97", syntax: "PAT:A*\u7A0E\u8D39\u9009\u9879", example: "PAT:A*CNY" },
  { verb: "FC", domain: "res", category: "ticket", name: "\u7968\u4EF7\u8BA1\u7B97", desc: "\u8BA1\u7B97\u7968\u4EF7", syntax: "FC:\u57CE\u5E02\u5BF9 \u8231\u4F4D/\u65E5\u671F", example: "FC:PEKSHA Y/27DEC" },
  { verb: "FN", domain: "res", category: "ticket", name: "\u7968\u4EF7\u6784\u6210", desc: "\u7968\u4EF7\u6784\u6210\u663E\u793A", syntax: "FN:FCNY...", example: "FN:FCNY1234.00" },
  { verb: "FP", domain: "res", category: "ticket", name: "\u4ED8\u6B3E\u65B9\u5F0F", desc: "\u8F93\u5165\u4ED8\u6B3E\u65B9\u5F0F", syntax: "FP:CASH/\u8D27\u5E01", example: "FP:CASH/CNY" },
  { verb: "ET", domain: "res", category: "ticket", name: "\u51FA\u7968\u65F6\u9650", desc: "\u8BBE\u7F6E\u51FA\u7968\u65F6\u9650", syntax: "ET:\u8BB0\u5F55/\u65F6\u9650", example: "ET:H3K2LM/28DEC" },
  { verb: "TKTL", domain: "res", category: "ticket", name: "\u51FA\u7968\u65F6\u9650\u663E\u793A", desc: "\u663E\u793A\u51FA\u7968\u65F6\u9650", syntax: "TKTL:\u8BB0\u5F55/\u65E5\u671F", example: "TKTL:H3K2LM/28DEC" },
  { verb: "ETDZ", domain: "res", category: "ticket", name: "\u5C01\u53E3\u5E76\u6253\u7968", desc: "\u5C01\u53E3\u5E76\u6253\u7535\u5B50\u5BA2\u7968", syntax: "ETDZ", example: "ETDZ" },
  { verb: "DZ", domain: "res", category: "ticket", name: "\u5C01\u53E3\u5E76\u6253\u7968", desc: "\u5C01\u53E3\u5E76\u6253\u7968", syntax: "DZ", example: "DZ" },
  { verb: "TRFD", domain: "res", category: "ticket", name: "\u9000\u7968", desc: "\u9000\u7968\u5904\u7406", syntax: "TRFD:\u7968\u53F7/\u539F\u56E0", example: "TRFD:999-1234567890/REFUND", dangerous: true },
  { verb: "RFND", domain: "res", category: "ticket", name: "\u9000\u6B3E", desc: "\u9000\u6B3E\u5904\u7406", syntax: "RFND:\u8BB0\u5F55/\u91D1\u989D", example: "RFND:H3K2LM/CNY1000", dangerous: true },
  // —— 里程兑换 ——
  { verb: "FAM", domain: "res", category: "mileage", name: "\u91CC\u7A0B\u67E5\u8BE2", desc: "\u67E5\u8BE2\u4F1A\u5458\u91CC\u7A0B", syntax: "FAM:\u5361\u53F7", example: "FAM:CA123456" },
  { verb: "FGS", domain: "res", category: "mileage", name: "\u91CC\u7A0B\u5238\u6CE8\u518C", desc: "\u91CC\u7A0B\u5238\u6CE8\u518C", syntax: "FGS:\u5361\u53F7/\u91CC\u7A0B", example: "FGS:CA123456/10000" },
  { verb: "FRP", domain: "res", category: "mileage", name: "\u4EA4\u6613\u67E5\u8BE2", desc: "\u91CC\u7A0B\u4EA4\u6613\u67E5\u8BE2", syntax: "FRP:\u5361\u53F7/\u65E5\u671F", example: "FRP:CA123456/27DEC" },
  { verb: "FXE", domain: "res", category: "mileage", name: "\u4EA4\u6613\u53D6\u6D88", desc: "\u53D6\u6D88\u91CC\u7A0B\u4EA4\u6613", syntax: "FXE:\u4EA4\u6613\u53F7", example: "FXE:123456", dangerous: true },
  { verb: "FRB", domain: "res", category: "mileage", name: "\u53D6\u6D88\u6307\u5B9A\u4EA4\u6613", desc: "\u53D6\u6D88\u6307\u5B9A\u7684\u91CC\u7A0B\u4EA4\u6613", syntax: "FRB:\u4EA4\u6613\u53F7", example: "FRB:123456", dangerous: true },
  { verb: "FPS", domain: "res", category: "mileage", name: "\u4FEE\u6539\u4F1A\u5458\u5361\u5BC6\u7801", desc: "\u4FEE\u6539\u4F1A\u5458\u5361\u5BC6\u7801", syntax: "FPS:\u5361\u53F7/\u5BC6\u7801", example: "FPS:CA123456/1234" },
  { verb: "FPW", domain: "res", category: "mileage", name: "\u9690\u853D\u8F93\u5165\u5BC6\u7801", desc: "\u9690\u853D\u8F93\u5165\u4F1A\u5458\u5361\u5BC6\u7801", syntax: "FPW:\u5361\u53F7", example: "FPW:CA123456" },
  // —— 信箱 ——
  { verb: "QT", domain: "res", category: "queue", name: "\u663E\u793A\u4FE1\u7BB1", desc: "\u663E\u793A\u4FE1\u7BB1\u79CD\u7C7B\u53CA\u4FE1\u4EF6\u6570\u91CF", syntax: "QT:\u4FE1\u7BB1/\u65E5\u671F", example: "QT:KK/27DEC" },
  { verb: "QS", domain: "res", category: "queue", name: "\u5F00\u59CB\u5904\u7406", desc: "\u4FE1\u7BB1\u5F00\u59CB\u5904\u7406", syntax: "QS:\u4FE1\u7BB1", example: "QS:KK" },
  { verb: "QD", domain: "res", category: "queue", name: "\u5EF6\u8FDF\u5904\u7406", desc: "\u4FE1\u4EF6\u5EF6\u8FDF\u5904\u7406", syntax: "QD:\u4FE1\u7BB1/\u65E5\u671F", example: "QD:KK/28DEC" },
  { verb: "QN", domain: "res", category: "queue", name: "\u91CA\u653E", desc: "\u4FE1\u7BB1\u91CA\u653E", syntax: "QN:\u4FE1\u7BB1", example: "QN:KK" },
  { verb: "QR", domain: "res", category: "queue", name: "\u91CD\u65B0\u663E\u793A", desc: "\u91CD\u65B0\u663E\u793A\u5F53\u524D\u4FE1\u7BB1", syntax: "QR", example: "QR" },
  { verb: "QC", domain: "res", category: "queue", name: "\u8F6C\u79FB", desc: "\u4FE1\u7BB1\u8F6C\u79FB", syntax: "QC:\u4FE1\u7BB1/\u76EE\u6807", example: "QC:KK/TL" },
  { verb: "QE", domain: "res", category: "queue", name: "\u53D1\u9001", desc: "\u4FE1\u7BB1\u53D1\u9001", syntax: "QE:\u4FE1\u7BB1", example: "QE:KK" },
  // —— 公用信息 ——
  { verb: "GI", domain: "res", category: "misc", name: "\u9759\u6001\u6570\u636E", desc: "\u67E5\u8BE2\u516C\u7528\u9759\u6001\u6570\u636E", syntax: "GI:\u4EE3\u7801", example: "GI:PEK" },
  { verb: "HELP", domain: "res", category: "misc", name: "\u5E2E\u52A9", desc: "\u6307\u4EE4\u5E2E\u52A9", syntax: "HELP:\u52A8\u8BCD", example: "HELP:AV" }
];
var DCS_COMMANDS = [
  // —— 基本指令 / 工作区 ——
  { verb: "DA", domain: "dcs", category: "system", name: "\u5DE5\u4F5C\u533A\u663E\u793A", desc: "\u663E\u793A\u79BB\u6E2F\u5DE5\u4F5C\u533A", syntax: "DA", example: "DA" },
  { verb: "SI", domain: "dcs", category: "system", name: "\u8F93\u5165\u5DE5\u4F5C\u53F7", desc: "\u8F93\u5165\u5DE5\u4F5C\u53F7/\u7EC8\u7AEF\u53F7", syntax: "SI:\u5DE5\u4F5C\u53F7/\u5BC6\u7801", example: "SI:12345/ABC" },
  { verb: "AN", domain: "dcs", category: "system", name: "\u4FEE\u6539\u5BC6\u7801", desc: "\u4FEE\u6539\u5BC6\u7801", syntax: "AN:\u65E7/\u65B0", example: "AN:ABC/XYZ" },
  { verb: "AO", domain: "dcs", category: "system", name: "\u4E34\u65F6\u9000\u51FA", desc: "\u4E34\u65F6\u9000\u51FA", syntax: "AO", example: "AO" },
  { verb: "AI", domain: "dcs", category: "system", name: "\u6062\u590D\u9000\u51FA", desc: "\u6062\u590D\u4E34\u65F6\u9000\u51FA", syntax: "AI:\u5DE5\u4F5C\u533A", example: "AI:12345" },
  { verb: "SO", domain: "dcs", category: "system", name: "\u9000\u51FA\u5DE5\u4F5C\u53F7", desc: "\u9000\u51FA\u5DE5\u4F5C\u53F7", syntax: "SO", example: "SO" },
  { verb: "PG", domain: "dcs", category: "system", name: "\u9875\u9762\u663E\u793A", desc: "\u663E\u793A\u9875\u9762", syntax: "PG", example: "PG" },
  { verb: "PF", domain: "dcs", category: "system", name: "\u4E0A\u9875", desc: "\u663E\u793A\u4E0A\u4E00\u9875", syntax: "PF", example: "PF" },
  { verb: "PN", domain: "dcs", category: "system", name: "\u4E0B\u9875", desc: "\u663E\u793A\u4E0B\u4E00\u9875", syntax: "PN", example: "PN" },
  { verb: "PB", domain: "dcs", category: "system", name: "\u9996\u9875", desc: "\u663E\u793A\u9996\u9875", syntax: "PB", example: "PB" },
  { verb: "PL", domain: "dcs", category: "system", name: "\u672B\u9875", desc: "\u663E\u793A\u672B\u9875", syntax: "PL", example: "PL" },
  { verb: "MW", domain: "dcs", category: "system", name: "\u62A5\u6587\u91CA\u653E", desc: "\u91CA\u653E\u62A5\u6587", syntax: "MW", example: "MW" },
  { verb: "CD", domain: "dcs", category: "system", name: "\u57CE\u5E02\u4EE3\u7801", desc: "\u663E\u793A\u57CE\u5E02/\u673A\u573A\u4E09\u5B57\u7801", syntax: "CD:\u4EE3\u7801", example: "CD:PEK" },
  { verb: "CNTD", domain: "dcs", category: "system", name: "\u56FD\u5BB6\u4EE3\u7801", desc: "\u663E\u793A\u56FD\u5BB6\u4EE3\u7801", syntax: "CNTD:\u4EE3\u7801", example: "CNTD:CN" },
  { verb: "CO", domain: "dcs", category: "system", name: "\u822A\u53F8\u4EE3\u7801", desc: "\u663E\u793A\u822A\u7A7A\u516C\u53F8\u4EE3\u7801", syntax: "CO:\u4EE3\u7801", example: "CO:CA" },
  { verb: "TIME", domain: "dcs", category: "system", name: "\u65F6\u95F4\u663E\u793A", desc: "\u663E\u793A\u7CFB\u7EDF\u65F6\u95F4", syntax: "TIME", example: "TIME" },
  { verb: "ACRT", domain: "dcs", category: "system", name: "\u673A\u573A\u4EE3\u7801", desc: "\u663E\u793A\u673A\u573A\u4EE3\u7801", syntax: "ACRT:\u4EE3\u7801", example: "ACRT:PEK" },
  { verb: "HELP", domain: "dcs", category: "system", name: "\u5E2E\u52A9", desc: "\u6307\u4EE4\u5E2E\u52A9", syntax: "HELP:\u52A8\u8BCD", example: "HELP:PD" },
  // —— 建立计划航班信息 ——
  { verb: "EX", domain: "dcs", category: "flight-build", name: "\u67E5\u770B\u673A\u578B", desc: "\u67E5\u770B\u673A\u578B", syntax: "EX:\u673A\u578B", example: "EX:738" },
  { verb: "CND", domain: "dcs", category: "flight-build", name: "\u5E03\u5C40\u8868\u53F7", desc: "\u663E\u793A\u5E03\u5C40\u8868\u53F7", syntax: "CND:\u673A\u578B", example: "CND:738" },
  { verb: "SEI", domain: "dcs", category: "flight-build", name: "\u5EA7\u4F4D\u6E90\u56FE", desc: "\u663E\u793A\u5EA7\u4F4D\u6E90\u56FE", syntax: "SEI:\u673A\u578B/\u5E03\u5C40", example: "SEI:738/1" },
  { verb: "SEM", domain: "dcs", category: "flight-build", name: "\u4FEE\u6539\u5EA7\u4F4D\u56FE", desc: "\u4FEE\u6539\u5EA7\u4F4D\u6E90\u56FE", syntax: "SEM:\u673A\u578B/\u5E03\u5C40", example: "SEM:738/1" },
  { verb: "BF", domain: "dcs", category: "flight-build", name: "\u5B63\u8282\u6027\u822A\u73ED", desc: "\u663E\u793A/\u5EFA\u7ACB/\u4FEE\u6539\u5B63\u8282\u6027\u822A\u73ED", syntax: "BF:T/\u822A\u73ED", example: "BF:T/CA123" },
  { verb: "SFL", domain: "dcs", category: "flight-build", name: "\u8FC7\u6E21\u533A\u822A\u73ED", desc: "\u67E5\u770B\u8FC7\u6E21\u533A\u822A\u73ED", syntax: "SFL:\u822A\u73ED", example: "SFL:CA123" },
  { verb: "BP", domain: "dcs", category: "flight-build", name: "\u751F\u6548\u8FC7\u6E21\u533A", desc: "\u751F\u6548\u8FC7\u6E21\u533A\u4E2D\u7684\u822A\u73ED", syntax: "BP:R/ACT \u822A\u73ED", example: "BP:R/CA123" },
  { verb: "AFL", domain: "dcs", category: "flight-build", name: "\u751F\u6548\u822A\u73ED", desc: "\u67E5\u770B\u751F\u6548\u822A\u73ED", syntax: "AFL:\u822A\u73ED", example: "AFL:CA123" },
  { verb: "FI", domain: "dcs", category: "flight-build", name: "\u67E5\u770B\u822A\u73ED\u4FE1\u606F", desc: "\u67E5\u770B\u822A\u73ED\u4FE1\u606F", syntax: "FI:\u822A\u73ED/\u65E5\u671F", example: "FI:CA123/27DEC" },
  { verb: "FU", domain: "dcs", category: "flight-build", name: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F", desc: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F", syntax: "FU:\u822A\u73ED/\u65E5\u671F", example: "FU:CA123/27DEC" },
  { verb: "FDC", domain: "dcs", category: "flight-build", name: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F", desc: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F\uFF08\u663E\u793A\uFF09", syntax: "FDC:\u822A\u73ED/\u65E5\u671F", example: "FDC:CA123/27DEC" },
  { verb: "FDU", domain: "dcs", category: "flight-build", name: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F", desc: "\u4FEE\u6539\u822A\u73ED\u4FE1\u606F\uFF08\u66F4\u65B0\uFF09", syntax: "FDU:\u822A\u73ED/\u65E5\u671F", example: "FDU:CA123/27DEC" },
  { verb: "CSD", domain: "dcs", category: "flight-build", name: "\u7F16\u76EE\u822A\u73ED\u663E\u793A", desc: "\u663E\u793A\u7F16\u76EE\u822A\u73ED\u4FE1\u606F", syntax: "CSD:\u822A\u73ED/\u65E5\u671F", example: "CSD:CA123/27DEC" },
  { verb: "CSM", domain: "dcs", category: "flight-build", name: "\u7F16\u76EE\u822A\u73ED\u4FEE\u6539", desc: "\u4FEE\u6539\u7F16\u76EE\u822A\u73ED\u4FE1\u606F", syntax: "CSM:\u822A\u73ED/\u65E5\u671F", example: "CSM:CA123/27DEC" },
  // —— 准备值机航班 ——
  { verb: "IF", domain: "dcs", category: "checkin-prep", name: "\u521D\u59CB\u5316\u822A\u73ED", desc: "\u521D\u59CB\u5316\u503C\u673A\u822A\u73ED", syntax: "IF:\u822A\u73ED/\u65E5\u671F", example: "IF:CA123/27DEC" },
  { verb: "MB", domain: "dcs", category: "checkin-prep", name: "\u540D\u5355\u62A5\u72B6\u6001", desc: "\u65C5\u5BA2\u540D\u5355\u62A5\u72B6\u6001\u663E\u793A", syntax: "MB:\u822A\u73ED/\u65E5\u671F", example: "MB:CA123/27DEC" },
  { verb: "MD", domain: "dcs", category: "checkin-prep", name: "\u540D\u5355\u62A5\u8BE6\u60C5", desc: "\u663E\u793A\u540D\u5355\u62A5\u8BE6\u7EC6\u5185\u5BB9", syntax: "MD:\u822A\u73ED/\u65E5\u671F", example: "MD:CA123/27DEC" },
  { verb: "FT", domain: "dcs", category: "checkin-prep", name: "\u8BBE\u7F6E\u7F3A\u7701\u822A\u73ED", desc: "\u8BBE\u7F6E\u7F3A\u7701\u822A\u73ED", syntax: "FT:\u822A\u73ED/\u65E5\u671F", example: "FT:CA123/27DEC" },
  { verb: "SY", domain: "dcs", category: "checkin-prep", name: "\u822A\u73ED\u72B6\u6001\u663E\u793A", desc: "\u822A\u73ED\u72B6\u6001\u663E\u793A", syntax: "SY:\u822A\u73ED/\u65E5\u671F", example: "SY:CA123/27DEC" },
  { verb: "DFL", domain: "dcs", category: "checkin-prep", name: "\u5220\u9664\u521D\u59CB\u5316", desc: "\u5220\u9664\u822A\u73ED\u521D\u59CB\u5316", syntax: "DFL:\u822A\u73ED/\u65E5\u671F", example: "DFL:CA123/27DEC", dangerous: true },
  { verb: "SE", domain: "dcs", category: "checkin-prep", name: "\u5EA7\u4F4D\u56FE\u663E\u793A", desc: "\u822A\u73ED\u5EA7\u4F4D\u56FE\u663E\u793A", syntax: "SE:\u822A\u73ED/\u65E5\u671F", example: "SE:CA123/27DEC" },
  { verb: "BS", domain: "dcs", category: "checkin-prep", name: "\u9501\u5B9A\u5EA7\u4F4D", desc: "\u9501\u5B9A\u5EA7\u4F4D", syntax: "BS:\u5EA7\u4F4D/\u822A\u73ED", example: "BS:12A/CA123" },
  { verb: "SU", domain: "dcs", category: "checkin-prep", name: "\u6539\u53D8\u5EA7\u4F4D\u6027\u8D28", desc: "\u6539\u53D8\u5EA7\u4F4D\u6027\u8D28", syntax: "SU:\u5EA7\u4F4D/\u6027\u8D28", example: "SU:12A/B" },
  { verb: "RS", domain: "dcs", category: "checkin-prep", name: "\u4FDD\u7559\u5EA7\u4F4D", desc: "\u4FDD\u7559\u5EA7\u4F4D", syntax: "RS:\u5EA7\u4F4D", example: "RS:12A" },
  { verb: "BT", domain: "dcs", category: "checkin-prep", name: "\u9501\u8FC7\u7AD9\u5EA7\u4F4D", desc: "\u9501\u5B9A\u8FC7\u7AD9\u5EA7\u4F4D", syntax: "BT:\u5EA7\u4F4D", example: "BT:12A" },
  { verb: "AL", domain: "dcs", category: "checkin-prep", name: "\u5206\u914D\u5EA7\u4F4D", desc: "\u5206\u914D\u5EA7\u4F4D", syntax: "AL:\u5EA7\u4F4D", example: "AL:12A" },
  { verb: "JCS", domain: "dcs", category: "checkin-prep", name: "\u9884\u7559\u5EA7\u4F4D", desc: "\u9884\u7559\u5EA7\u4F4D", syntax: "JCS:\u5EA7\u4F4D#\u6570\u91CF", example: "JCS:12A#2" },
  { verb: "JCR", domain: "dcs", category: "checkin-prep", name: "\u9884\u7559\u5EA7\u4F4D", desc: "\u9884\u7559\u5EA7\u4F4D", syntax: "JCR:\u5EA7\u4F4D#\u6570\u91CF", example: "JCR:12A#2" },
  { verb: "RA", domain: "dcs", category: "checkin-prep", name: "\u91CA\u653E\u4FDD\u7559\u5EA7\u4F4D", desc: "\u91CA\u653E\u4FDD\u7559\u5EA7\u4F4D", syntax: "RA:\u5EA7\u4F4D", example: "RA:12A" },
  { verb: "GS", domain: "dcs", category: "checkin-prep", name: "GO-SHOW \u9650\u989D", desc: "\u8BBE\u5B9A/\u4FEE\u6539 GO-SHOW \u9650\u989D", syntax: "GS:\u6570\u91CF", example: "GS:5" },
  { verb: "HL", domain: "dcs", category: "checkin-prep", name: "\u767B\u673A\u4EBA\u6570\u9650\u5236", desc: "\u767B\u673A\u4EBA\u6570\u9650\u5236", syntax: "HL:\u6570\u91CF", example: "HL:150" },
  { verb: "SL", domain: "dcs", category: "checkin-prep", name: "\u5019\u8865\u9650\u5236", desc: "\u5019\u8865\u72B6\u6001\u65C5\u5BA2\u9650\u5236", syntax: "SL:\u6570\u91CF", example: "SL:5" },
  { verb: "ID", domain: "dcs", category: "checkin-prep", name: "\u6298\u6263\u7968\u9650\u989D", desc: "\u8BBE\u5B9A/\u8C03\u6574\u6301\u6298\u6263\u7968\u65C5\u5BA2\u9650\u989D", syntax: "ID:\u6570\u91CF", example: "ID:10" },
  { verb: "HO", domain: "dcs", category: "checkin-prep", name: "\u4FDD\u6301/\u62D2\u7EDD\u63A5\u6536", desc: "\u8BBE\u5B9A\u822A\u73ED\u4FDD\u6301/\u62D2\u7EDD\u63A5\u6536", syntax: "HO:\u9009\u9879", example: "HO:1" },
  { verb: "PO", domain: "dcs", category: "checkin-prep", name: "\u822A\u73ED\u4FDD\u62A4", desc: "\u822A\u73ED\u4FDD\u62A4", syntax: "PO:\u9009\u9879", example: "PO:1" },
  { verb: "POC", domain: "dcs", category: "checkin-prep", name: "\u822A\u73ED\u4FDD\u62A4\u663E\u793A", desc: "\u822A\u73ED\u4FDD\u62A4\u663E\u793A", syntax: "POC", example: "POC" },
  { verb: "RK", domain: "dcs", category: "checkin-prep", name: "\u822A\u73ED\u5907\u6CE8", desc: "\u822A\u73ED\u5907\u6CE8\u4FE1\u606F\u663E\u793A\u4E0E\u4FEE\u6539", syntax: "RK:\u6587\u672C", example: "RK:NOTE" },
  { verb: "CFL", domain: "dcs", category: "checkin-prep", name: "\u503C\u673A\u822A\u73ED\u5217\u8868", desc: "\u503C\u673A\u822A\u73ED\u5217\u8868", syntax: "CFL", example: "CFL" },
  // —— 办理值机手续 ——
  { verb: "PD", domain: "dcs", category: "checkin", name: "\u65C5\u5BA2\u540D\u5355", desc: "\u663E\u793A\u65C5\u5BA2\u540D\u5355", syntax: "PD:\u9009\u9879", example: "PD:ALL" },
  { verb: "RL", domain: "dcs", category: "checkin", name: "\u6309\u540D\u5355\u63D0\u53D6", desc: "\u6309\u65C5\u5BA2\u540D\u5355\u63D0\u53D6\u8BB0\u5F55", syntax: "RL:\u59D3\u540D", example: "RL:WANG" },
  { verb: "RN", domain: "dcs", category: "checkin", name: "\u6309\u59D3\u540D\u63D0\u53D6", desc: "\u6309\u59D3\u540D\u63D0\u53D6\u8BB0\u5F55", syntax: "RN:\u59D3\u540D", example: "RN:WANG/LI" },
  { verb: "FB", domain: "dcs", category: "checkin", name: "\u6309\u767B\u673A\u53F7\u63D0\u53D6", desc: "\u6309\u767B\u673A\u53F7\u63D0\u53D6\u8BB0\u5F55", syntax: "FB:\u767B\u673A\u53F7", example: "FB:10" },
  { verb: "FSN", domain: "dcs", category: "checkin", name: "\u6309\u5EA7\u4F4D\u63D0\u53D6", desc: "\u6309\u5EA7\u4F4D\u53F7\u63D0\u53D6\u8BB0\u5F55", syntax: "FSN:\u5EA7\u4F4D", example: "FSN:12A" },
  { verb: "PR", domain: "dcs", category: "checkin", name: "\u65C5\u5BA2\u8BE6\u7EC6\u8BB0\u5F55", desc: "\u63D0\u53D6\u65C5\u5BA2\u8BE6\u7EC6\u8BB0\u5F55", syntax: "PR:\u59D3\u540D", example: "PR:WANG/LI" },
  { verb: "ETKD", domain: "dcs", category: "checkin", name: "\u63D0\u53D6\u7535\u5B50\u5BA2\u7968", desc: "\u4ECE\u8BA2\u5EA7\u7CFB\u7EDF\u63D0\u53D6\u7535\u5B50\u5BA2\u7968\u65C5\u5BA2\u8BB0\u5F55", syntax: "ETKD:\u7968\u53F7", example: "ETKD:999-1234567890" },
  { verb: "PA", domain: "dcs", category: "checkin", name: "\u63A5\u6536\u65C5\u5BA2", desc: "\u63A5\u6536\u65C5\u5BA2\u529E\u7406\u503C\u673A", syntax: "PA:\u65C5\u5BA2/\u5EA7\u4F4D", example: "PA:WANG/LI/12A" },
  { verb: "PU", domain: "dcs", category: "checkin", name: "\u4FEE\u6539\u65C5\u5BA2\u8BB0\u5F55", desc: "\u4FEE\u6539\u65C5\u5BA2\u8BB0\u5F55", syntax: "PU:\u65C5\u5BA2/\u9879", example: "PU:WANG/LI/1" },
  { verb: "PW", domain: "dcs", category: "checkin", name: "\u5220\u9664\u65C5\u5BA2\u8BB0\u5F55", desc: "\u5220\u9664\u65C5\u5BA2\u8BB0\u5F55\u6216\u6570\u636E\u9879", syntax: "PW:\u65C5\u5BA2/\u9879", example: "PW:WANG/LI/1", dangerous: true },
  { verb: "SBY", domain: "dcs", category: "checkin", name: "\u4EA7\u751F\u5019\u8865", desc: "\u4EA7\u751F\u5019\u8865\u539F\u56E0\u4EE3\u7801", syntax: "SBY:\u539F\u56E0", example: "SBY:V" },
  { verb: "SB", domain: "dcs", category: "checkin", name: "\u663E\u793A\u5019\u8865", desc: "\u663E\u793A\u5019\u8865\u65C5\u5BA2", syntax: "SB:\u9009\u9879", example: "SB:ALL" },
  { verb: "JC", domain: "dcs", category: "checkin", name: "\u63A5\u6536\u5019\u8865", desc: "\u63A5\u6536\u5019\u8865\u65C5\u5BA2", syntax: "JC:\u65C5\u5BA2/\u5EA7\u4F4D", example: "JC:WANG/LI/12A" },
  { verb: "AC", domain: "dcs", category: "checkin", name: "\u63A5\u6536\u65C5\u5BA2", desc: "\u63A5\u6536\u5019\u8865\u65C5\u5BA2", syntax: "AC:\u65C5\u5BA2/\u5EA7\u4F4D", example: "AC:WANG/LI/12A" },
  // —— 关闭航班及发报 ——
  { verb: "CI", domain: "dcs", category: "close", name: "\u521D\u59CB\u5173\u95ED", desc: "\u822A\u73ED\u521D\u59CB\u5173\u95ED", syntax: "CI:\u822A\u73ED/\u65E5\u671F", example: "CI:CA123/27DEC" },
  { verb: "CCL", domain: "dcs", category: "close", name: "\u4E2D\u95F4\u5173\u95ED", desc: "\u822A\u73ED\u4E2D\u95F4\u5173\u95ED", syntax: "CCL:\u822A\u73ED/\u65E5\u671F", example: "CCL:CA123/27DEC" },
  { verb: "CC", domain: "dcs", category: "close", name: "\u6700\u540E\u5173\u95ED", desc: "\u822A\u73ED\u6700\u540E\u5173\u95ED", syntax: "CC:\u822A\u73ED/\u65E5\u671F", example: "CC:CA123/27DEC", dangerous: true },
  { verb: "LR", domain: "dcs", category: "close", name: "\u624B\u5DE5\u53D1\u62A5", desc: "\u624B\u5DE5\u53D1\u62A5", syntax: "LR:\u62A5\u6587", example: "LR:XXX" },
  { verb: "JL", domain: "dcs", category: "close", name: "\u767B\u673A\u540D\u5355", desc: "\u65C5\u5BA2\u767B\u673A\u540D\u5355\u7684\u4EA7\u751F", syntax: "JL:\u822A\u73ED/\u65E5\u671F", example: "JL:CA123/27DEC" },
  { verb: "MSG", domain: "dcs", category: "close", name: "\u7CFB\u7EDF\u53D1\u62A5", desc: "\u7CFB\u7EDF\u5185\u90E8\u53D1\u62A5", syntax: "MSG:\u5185\u5BB9", example: "MSG:XXX" },
  // —— 特殊情况处理及统计 ——
  { verb: "MBP", domain: "dcs", category: "stats", name: "\u624B\u5DE5\u52A0 PNL", desc: "\u624B\u5DE5\u52A0\u5165 PNL \u540D\u5355\u62A5", syntax: "MBP:\u822A\u73ED/\u65E5\u671F", example: "MBP:CA123/27DEC" },
  { verb: "MBA", domain: "dcs", category: "stats", name: "\u624B\u5DE5\u540D\u5355\u589E\u51CF", desc: "\u624B\u5DE5\u8F93\u5165\u540D\u5355\u589E\u51CF\u62A5", syntax: "MBA:\u822A\u73ED/\u65E5\u671F", example: "MBA:CA123/27DEC" },
  { verb: "AEC", domain: "dcs", category: "stats", name: "\u81EA\u52A8\u6362\u98DE\u673A", desc: "\u5DF2\u6709\u503C\u673A\u65C5\u5BA2\u65F6\u6362\u98DE\u673A", syntax: "AEC:\u822A\u73ED/\u65E5\u671F", example: "AEC:CA123/27DEC" },
  { verb: "REA", domain: "dcs", category: "stats", name: "\u6362\u98DE\u673A", desc: "\u5DF2\u6709\u503C\u673A\u65C5\u5BA2\u65F6\u6362\u98DE\u673A", syntax: "REA:\u822A\u73ED/\u65E5\u671F", example: "REA:CA123/27DEC" },
  { verb: "BR", domain: "dcs", category: "stats", name: "\u822A\u73ED\u8F6C\u6362", desc: "\u822A\u73ED\u8F6C\u6362", syntax: "BR:\u822A\u73ED/\u65E5\u671F", example: "BR:CA123/27DEC" },
  { verb: "BRC", domain: "dcs", category: "stats", name: "\u822A\u73ED\u8F6C\u6362\u663E\u793A", desc: "\u822A\u73ED\u8F6C\u6362\u663E\u793A", syntax: "BRC:\u822A\u73ED/\u65E5\u671F", example: "BRC:CA123/27DEC" },
  { verb: "BRN", domain: "dcs", category: "stats", name: "\u822A\u73ED\u8F6C\u6362", desc: "\u822A\u73ED\u8F6C\u6362", syntax: "BRN:\u822A\u73ED/\u65E5\u671F", example: "BRN:CA123/27DEC" },
  { verb: "JFL", domain: "dcs", category: "stats", name: "\u7EDF\u8BA1", desc: "\u822A\u73ED\u7EDF\u8BA1", syntax: "JFL:\u822A\u73ED/\u65E5\u671F", example: "JFL:CA123/27DEC" },
  { verb: "ACPT", domain: "dcs", category: "stats", name: "\u63A5\u6536\u7EDF\u8BA1", desc: "\u63A5\u6536\u65C5\u5BA2\u7EDF\u8BA1", syntax: "ACPT:\u822A\u73ED/\u65E5\u671F", example: "ACPT:CA123/27DEC" },
  { verb: "ACL", domain: "dcs", category: "stats", name: "\u540D\u5355\u7EDF\u8BA1", desc: "\u65C5\u5BA2\u540D\u5355\u7EDF\u8BA1", syntax: "ACL:\u822A\u73ED/\u65E5\u671F", example: "ACL:CA123/27DEC" },
  { verb: "JB", domain: "dcs", category: "stats", name: "\u767B\u673A\u7EDF\u8BA1", desc: "\u767B\u673A\u65C5\u5BA2\u7EDF\u8BA1", syntax: "JB:\u822A\u73ED/\u65E5\u671F", example: "JB:CA123/27DEC" },
  { verb: "FSD", domain: "dcs", category: "stats", name: "\u5EA7\u4F4D\u7EDF\u8BA1", desc: "\u5EA7\u4F4D\u7EDF\u8BA1", syntax: "FSD:\u822A\u73ED/\u65E5\u671F", example: "FSD:CA123/27DEC" },
  { verb: "DIL", domain: "dcs", category: "stats", name: "\u822A\u6BB5\u7EDF\u8BA1", desc: "\u822A\u6BB5\u7EDF\u8BA1", syntax: "DIL:\u822A\u73ED/\u65E5\u671F", example: "DIL:CA123/27DEC" },
  { verb: "AIL", domain: "dcs", category: "stats", name: "\u822A\u6BB5\u7EDF\u8BA1", desc: "\u822A\u6BB5\u7EDF\u8BA1", syntax: "AIL:\u822A\u73ED/\u65E5\u671F", example: "AIL:CA123/27DEC" },
  { verb: "CSTD", domain: "dcs", category: "stats", name: "\u8231\u4F4D\u7EDF\u8BA1", desc: "\u8231\u4F4D\u7EDF\u8BA1", syntax: "CSTD:\u822A\u73ED/\u65E5\u671F", example: "CSTD:CA123/27DEC" },
  { verb: "CSBD", domain: "dcs", category: "stats", name: "\u8231\u4F4D\u7EDF\u8BA1", desc: "\u8231\u4F4D\u7EDF\u8BA1", syntax: "CSBD:\u822A\u73ED/\u65E5\u671F", example: "CSBD:CA123/27DEC" },
  { verb: "CSFD", domain: "dcs", category: "stats", name: "\u8231\u4F4D\u7EDF\u8BA1", desc: "\u8231\u4F4D\u7EDF\u8BA1", syntax: "CSFD:\u822A\u73ED/\u65E5\u671F", example: "CSFD:CA123/27DEC" },
  // —— 配载平衡（LDP）——
  { verb: "LCFD", domain: "dcs", category: "load", name: "\u914D\u8F7D\u822A\u73ED\u663E\u793A", desc: "\u663E\u793A\u914D\u8F7D\u822A\u73ED", syntax: "LCFD:\u822A\u73ED/\u65E5\u671F", example: "LCFD:CA123/27DEC" },
  { verb: "LCFU", domain: "dcs", category: "load", name: "\u914D\u8F7D\u822A\u73ED\u4FEE\u6539", desc: "\u4FEE\u6539\u914D\u8F7D\u822A\u73ED", syntax: "LCFU:\u822A\u73ED/\u65E5\u671F", example: "LCFU:CA123/27DEC" },
  { verb: "LFFD", domain: "dcs", category: "load", name: "\u6CB9\u91CF\u663E\u793A", desc: "\u822A\u73ED\u6CB9\u91CF\u6570\u636E\u663E\u793A", syntax: "LFFD:\u822A\u73ED/\u65E5\u671F", example: "LFFD:CA123/27DEC" },
  { verb: "LFFU", domain: "dcs", category: "load", name: "\u6CB9\u91CF\u4FEE\u6539", desc: "\u822A\u73ED\u6CB9\u91CF\u6570\u636E\u4FEE\u6539", syntax: "LFFU:\u822A\u73ED/\u65E5\u671F", example: "LFFU:CA123/27DEC" },
  { verb: "LODD", domain: "dcs", category: "load", name: "\u64CD\u4F5C\u6570\u636E\u663E\u793A", desc: "\u822A\u73ED\u64CD\u4F5C\u6570\u636E\u663E\u793A", syntax: "LODD:\u822A\u73ED/\u65E5\u671F", example: "LODD:CA123/27DEC" },
  { verb: "LODU", domain: "dcs", category: "load", name: "\u64CD\u4F5C\u6570\u636E\u4FEE\u6539", desc: "\u822A\u73ED\u64CD\u4F5C\u6570\u636E\u4FEE\u6539", syntax: "LODU:\u822A\u73ED/\u65E5\u671F", example: "LODU:CA123/27DEC" },
  { verb: "LPAD", domain: "dcs", category: "load", name: "\u4E1A\u8F7D\u8F93\u5165", desc: "\u4E1A\u8F7D\u6570\u636E\u663E\u793A\u548C\u8F93\u5165", syntax: "LPAD:\u822A\u73ED/\u65E5\u671F", example: "LPAD:CA123/27DEC" },
  { verb: "LPAU", domain: "dcs", category: "load", name: "\u4E1A\u8F7D\u4FEE\u6539", desc: "\u4E1A\u8F7D\u6570\u636E\u4FEE\u6539", syntax: "LPAU:\u822A\u73ED/\u65E5\u671F", example: "LPAU:CA123/27DEC", dangerous: true },
  { verb: "LPDD", domain: "dcs", category: "load", name: "\u4E1A\u8F7D\u5206\u5E03", desc: "\u4E1A\u8F7D\u7684\u5206\u5E03\u663E\u793A", syntax: "LPDD:\u822A\u73ED/\u65E5\u671F", example: "LPDD:CA123/27DEC" },
  { verb: "LFSD", domain: "dcs", category: "load", name: "\u822A\u73ED\u72B6\u6001/\u5173\u95ED", desc: "\u822A\u73ED\u72B6\u6001\u663E\u793A\u548C\u822A\u73ED\u5173\u95ED", syntax: "LFSD:\u822A\u73ED/\u65E5\u671F", example: "LFSD:CA123/27DEC", dangerous: true },
  { verb: "LLSP", domain: "dcs", category: "load", name: "\u6253\u5370\u8231\u5355", desc: "\u6253\u5370\u8231\u5355", syntax: "LLSP:\u822A\u73ED/\u65E5\u671F", example: "LLSP:CA123/27DEC" },
  { verb: "LAID", domain: "dcs", category: "load", name: "\u822A\u7AD9\u4FE1\u606F\u663E\u793A", desc: "\u822A\u7AD9\u4FE1\u606F\u663E\u793A", syntax: "LAID:\u822A\u7AD9", example: "LAID:PEK" },
  { verb: "LAIU", domain: "dcs", category: "load", name: "\u822A\u7AD9\u4FE1\u606F\u4FEE\u6539", desc: "\u822A\u7AD9\u4FE1\u606F\u4FEE\u6539", syntax: "LAIU:\u822A\u7AD9", example: "LAIU:PEK" },
  { verb: "LLPM", domain: "dcs", category: "load", name: "\u62A5\u6587\u53D1\u9001", desc: "\u62A5\u6587\u53D1\u9001", syntax: "LLPM:\u62A5\u6587", example: "LLPM:XXX" },
  { verb: "LLDM", domain: "dcs", category: "load", name: "\u62A5\u6587\u53D1\u9001", desc: "\u62A5\u6587\u53D1\u9001", syntax: "LLDM:\u62A5\u6587", example: "LLDM:XXX" },
  { verb: "LCPM", domain: "dcs", category: "load", name: "\u62A5\u6587\u53D1\u9001", desc: "\u62A5\u6587\u53D1\u9001", syntax: "LCPM:\u62A5\u6587", example: "LCPM:XXX" },
  { verb: "LUCM", domain: "dcs", category: "load", name: "\u62A5\u6587\u53D1\u9001", desc: "\u62A5\u6587\u53D1\u9001", syntax: "LUCM:\u62A5\u6587", example: "LUCM:XXX" },
  { verb: "LDSP", domain: "dcs", category: "load", name: "\u6253\u5370\u88C5\u673A\u5355", desc: "\u6253\u5370\u88C5\u673A\u5355", syntax: "LDSP:\u822A\u73ED/\u65E5\u671F", example: "LDSP:CA123/27DEC" },
  { verb: "LLAF", domain: "dcs", category: "load", name: "\u673A\u961F\u6570\u636E", desc: "\u822A\u7A7A\u516C\u53F8\u914D\u8F7D\u673A\u961F\u6570\u636E\u663E\u793A", syntax: "LLAF:\u822A\u53F8", example: "LLAF:CA" },
  { verb: "LADD", domain: "dcs", category: "load", name: "\u9759\u6001\u6570\u636E", desc: "\u98DE\u673A\u9759\u6001\u6570\u636E\u7684\u663E\u793A", syntax: "LADD:\u673A\u578B", example: "LADD:738" },
  { verb: "LDPD", domain: "dcs", category: "load", name: "\u6253\u5370\u5386\u53F2", desc: "\u98DE\u673A\u6253\u5370\u5386\u53F2\u6570\u636E\u663E\u793A", syntax: "LDPD:\u822A\u73ED/\u65E5\u671F", example: "LDPD:CA123/27DEC" },
  { verb: "LLOG", domain: "dcs", category: "load", name: "\u5386\u53F2\u64CD\u4F5C", desc: "\u914D\u8F7D\u822A\u73ED\u7684\u5386\u53F2\u64CD\u4F5C", syntax: "LLOG:\u822A\u73ED/\u65E5\u671F", example: "LLOG:CA123/27DEC" },
  // —— 护照校验 APP / AQQ-ESTA ——
  { verb: "JAPP", domain: "dcs", category: "checkin", name: "\u65C5\u5BA2 APP", desc: "\u65C5\u5BA2\u62A4\u7167\u4FE1\u606F\u6821\u9A8C", syntax: "JAPP:\u65C5\u5BA2", example: "JAPP:WANG/LI" },
  { verb: "CWD", domain: "dcs", category: "checkin", name: "\u673A\u7EC4\u663E\u793A", desc: "\u673A\u7EC4\u5904\u7406\uFF08\u663E\u793A\uFF09", syntax: "CWD:\u822A\u73ED/\u65E5\u671F", example: "CWD:CA123/27DEC" },
  { verb: "CWI", domain: "dcs", category: "checkin", name: "\u673A\u7EC4\u8F93\u5165", desc: "\u673A\u7EC4\u5904\u7406\uFF08\u8F93\u5165\uFF09", syntax: "CWI:\u822A\u73ED/\u65E5\u671F", example: "CWI:CA123/27DEC" },
  { verb: "CWW", domain: "dcs", category: "checkin", name: "\u673A\u7EC4", desc: "\u673A\u7EC4\u5904\u7406", syntax: "CWW:\u822A\u73ED/\u65E5\u671F", example: "CWW:CA123/27DEC" },
  { verb: "BAB", domain: "dcs", category: "checkin", name: "\u65C5\u5BA2\u767B\u673A", desc: "AQQ/ESTA \u65C5\u5BA2\u767B\u673A", syntax: "BAB:\u65C5\u5BA2", example: "BAB:WANG/LI" },
  { verb: "BAS", domain: "dcs", category: "checkin", name: "\u65C5\u5BA2\u767B\u673A", desc: "AQQ/ESTA \u65C5\u5BA2\u767B\u673A", syntax: "BAS:\u65C5\u5BA2", example: "BAS:WANG/LI" }
];
var ETERM_COMMANDS = [...RES_COMMANDS, ...DCS_COMMANDS];
var RES_INDEX = new Map(RES_COMMANDS.map((d) => [d.verb, d]));
var DCS_INDEX = new Map(DCS_COMMANDS.map((d) => [d.verb, d]));
var DANGEROUS_VERBS = new Set(
  ETERM_COMMANDS.filter((d) => d.dangerous).map((d) => d.verb)
);
function isDangerous(line) {
  const verb = line.trim().split(/[:/ ]/, 1)[0]?.toUpperCase() ?? "";
  return DANGEROUS_VERBS.has(verb);
}

// src/host.ts
var API_ROUTE = "/skyterm/api";
var STREAM_ROUTE = "/skyterm/stream";
var MAX_BODY_BYTES = 1024 * 1024;
function runCommand(file, args, timeout = 2500) {
  return new Promise((resolve) => {
    execFile(file, [...args], { timeout, maxBuffer: 256 * 1024, windowsHide: true }, (error, stdout, stderr) => {
      const err = error;
      resolve({
        ok: error === null,
        stdout: String(stdout ?? ""),
        stderr: String(stderr ?? ""),
        code: err?.code ?? 0
      });
    });
  });
}
function lastColonValue(text) {
  const line = text.trim().split(/\r?\n/)[0] ?? "";
  const match = /[:：]/.exec(line);
  return match ? line.slice(match.index + 1).trim() : "";
}
async function detectPrinters() {
  const checkedAt = Date.now();
  if (process.platform === "win32") {
    const script = "Get-CimInstance Win32_Printer | Select-Object Name,Default,WorkOffline,PrinterStatus | ConvertTo-Json -Compress";
    const res = await runCommand("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], 4e3);
    if (!res.ok) {
      return { detected: false, systemPrinter: null, localStatus: "\u672A\u77E5", port: "\u672A\u77E5", type: "\u672A\u77E5", detail: res.stderr.trim() || "\u6253\u5370\u673A\u68C0\u6D4B\u5931\u8D25", checkedAt };
    }
    try {
      const parsed = JSON.parse(res.stdout.trim() || "null");
      const list2 = Array.isArray(parsed) ? parsed : parsed ? [parsed] : [];
      if (list2.length === 0) {
        return { detected: true, systemPrinter: null, localStatus: "\u4E0D\u53EF\u7528", port: "\u672A\u68C0\u6D4B\u5230", type: "\u672A\u68C0\u6D4B\u5230", detail: "\u7CFB\u7EDF\u672A\u5B89\u88C5\u6253\u5370\u673A", checkedAt };
      }
      const chosen = list2.find((p) => p.Default === true) ?? list2[0];
      const offline = chosen.WorkOffline === true;
      return {
        detected: true,
        systemPrinter: typeof chosen.Name === "string" ? chosen.Name : null,
        localStatus: offline ? "\u4E0D\u53EF\u7528" : "\u53EF\u7528",
        port: "\u7CFB\u7EDF\u6253\u5370\u961F\u5217",
        type: typeof chosen.Name === "string" ? chosen.Name : "\u7CFB\u7EDF\u6253\u5370\u673A",
        detail: `PrinterStatus=${String(chosen.PrinterStatus ?? "")}`,
        checkedAt
      };
    } catch {
      return { detected: false, systemPrinter: null, localStatus: "\u672A\u77E5", port: "\u672A\u77E5", type: "\u672A\u77E5", detail: "\u65E0\u6CD5\u89E3\u6790\u6253\u5370\u673A\u68C0\u6D4B\u7ED3\u679C", checkedAt };
    }
  }
  if (process.platform !== "darwin" && process.platform !== "linux") {
    return { detected: false, systemPrinter: null, localStatus: "\u672A\u77E5", port: "\u672A\u77E5", type: "\u672A\u77E5", detail: "\u5F53\u524D\u5E73\u53F0\u6682\u4E0D\u652F\u6301\u6253\u5370\u673A\u68C0\u6D4B", checkedAt };
  }
  const list = await runCommand("lpstat", ["-e"]);
  if (!list.ok) {
    const missing = String(list.code).includes("ENOENT") || /not found|No such file/i.test(list.stderr);
    return {
      detected: false,
      systemPrinter: null,
      localStatus: "\u672A\u77E5",
      port: "\u672A\u77E5",
      type: "\u672A\u77E5",
      detail: missing ? "\u672A\u627E\u5230 lpstat \u547D\u4EE4\uFF0C\u65E0\u6CD5\u68C0\u6D4B\u6253\u5370\u673A" : list.stderr.trim() || "\u6253\u5370\u673A\u68C0\u6D4B\u5931\u8D25",
      checkedAt
    };
  }
  const printers = list.stdout.split(/\r?\n/).map((line) => line.trim()).filter((line) => line.length > 0);
  if (printers.length === 0) {
    return { detected: true, systemPrinter: null, localStatus: "\u4E0D\u53EF\u7528", port: "\u672A\u68C0\u6D4B\u5230", type: "\u672A\u68C0\u6D4B\u5230", detail: "\u7CFB\u7EDF\u672A\u5B89\u88C5\u6253\u5370\u673A", checkedAt };
  }
  const def = await runCommand("lpstat", ["-d"]);
  const defName = lastColonValue(def.stdout);
  const systemPrinter = defName.length > 0 ? defName : printers[0];
  const st = await runCommand("lpstat", ["-p", systemPrinter]);
  const statusText = `${st.stdout}
${st.stderr}`.trim();
  const enabled = st.ok ? !/disabled|已停用|禁用/i.test(statusText) : /idle|now printing|闲置|正在打印/i.test(statusText);
  let port = "\u7CFB\u7EDF\u6253\u5370\u961F\u5217";
  const v = await runCommand("lpstat", ["-v", systemPrinter]);
  const uri = lastColonValue(v.stdout);
  if (/^usb:/i.test(uri)) port = "USB";
  else if (/^(ipp|ipps|https?|dnssd):/i.test(uri)) port = "\u7F51\u7EDC(IPP)";
  else if (/^(lpd|socket):/i.test(uri)) port = `\u7F51\u7EDC(${uri.split(":")[0].toUpperCase()})`;
  else if (/^parallel:/i.test(uri)) port = "\u5E76\u53E3";
  else if (/^serial:/i.test(uri)) port = "\u4E32\u53E3";
  let type = "\u7CFB\u7EDF\u6253\u5370\u673A";
  const detailRes = await runCommand("lpstat", ["-l", "-p", systemPrinter]);
  const desc = /(?:Description|描述)\s*[:：]\s*(.+)/i.exec(detailRes.stdout)?.[1]?.trim();
  if (desc) type = desc;
  return {
    detected: true,
    systemPrinter,
    localStatus: enabled ? "\u53EF\u7528" : "\u4E0D\u53EF\u7528",
    port,
    type,
    detail: statusText.split(/\r?\n/)[0] ?? "",
    checkedAt
  };
}
function frameSize(frame) {
  return frame.type === "output" ? frame.data.length : 64;
}
function sendJson(res, status, payload) {
  if (res.writableEnded) return;
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(body);
}
async function readJson(req) {
  const declared = Number(req.headers["content-length"]);
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
    req.resume();
    return void 0;
  }
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buf.length;
    if (size > MAX_BODY_BYTES) return void 0;
    chunks.push(buf);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf-8"));
  } catch {
    return void 0;
  }
}
var SkyTermHost = class {
  config = loadConfig();
  registry = new ConnectionRegistry();
  audit = new AuditLog();
  sessions = /* @__PURE__ */ new Map();
  /** 版本兼容：旧版（<0.2.3）用 connection.requestRejection 鉴权。 */
  legacyRejection;
  apply(ctx) {
    this.legacyRejection = (req) => {
      const connection = ctx.get("connection");
      if (typeof connection?.requestRejection !== "function") return void 0;
      return connection.requestRejection({ headers: req.headers });
    };
    ctx.effect(() => ctx.webServer.register({
      kind: "prefix",
      path: API_ROUTE,
      handler: (req, res) => this.handleApi(req, res)
    }), "dsh-skyterm: HTTP API");
    ctx.effect(() => ctx.webServer.register({
      kind: "prefix",
      path: STREAM_ROUTE,
      handler: (req, res) => this.handleStream(req, res)
    }), "dsh-skyterm: SSE stream");
    ctx.effect(() => () => {
      for (const session of this.sessions.values()) {
        session.closed = true;
        void session.adapter.close();
      }
      this.sessions.clear();
    }, "dsh-skyterm: cleanup");
  }
  reject(req, res) {
    const status = this.legacyRejection?.(req);
    if (status === void 0) return false;
    res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
    res.end(status === 401 ? "unauthorized" : "forbidden");
    return true;
  }
  async handleApi(req, res) {
    if (this.reject(req, res)) return;
    if (req.method === "OPTIONS") {
      res.writeHead(204, { Allow: "POST, OPTIONS" });
      res.end();
      return;
    }
    if (req.method !== "POST") {
      sendJson(res, 405, { ok: false, error: "method_not_allowed" });
      return;
    }
    const body = await readJson(req);
    if (body === void 0 || typeof body.action !== "string") {
      sendJson(res, 400, { ok: false, error: "invalid_request" });
      return;
    }
    try {
      const result = await this.dispatch(body);
      sendJson(res, 200, { ok: true, ...result });
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : String(error) });
    }
  }
  async dispatch(body) {
    switch (body.action) {
      case "connect":
        return { snapshot: await this.connect(body) };
      case "send":
        this.send(String(body.sessionId), String(body.data));
        return {};
      case "close":
        await this.close(String(body.sessionId));
        return {};
      case "list":
        return { sessions: [...this.sessions.values()].map((s) => s.snapshot) };
      case "config":
        return { config: this.config };
      case "saveConfig":
        this.config = saveConfig(mergeConfig(this.config, body.config));
        return { config: this.config };
      case "audit":
        return { entries: this.audit.read().slice(-300) };
      case "printers":
        return { printers: await detectPrinters() };
      default:
        throw new Error(`\u672A\u77E5\u64CD\u4F5C: ${String(body.action)}`);
    }
  }
  async connect(opts) {
    const sessionId = randomUUID();
    let serverName;
    let serverProfile;
    let effectiveOpts = opts;
    if (opts.mode === "online") {
      let server;
      if (opts.serverId) {
        server = resolveServer(this.config.servers, opts.serverId);
        if (!server) throw new Error(`\u672A\u767B\u8BB0\u7684\u670D\u52A1\u5668: ${opts.serverId}`);
      } else if (opts.loginServer?.host) {
        const login = opts.loginServer;
        server = this.config.servers.find((s) => s.host === login.host && s.port === login.port) ?? {
          id: `login:${login.host}:${login.port}`,
          name: login.host,
          host: login.host,
          port: login.port,
          protocol: login.secureTransport ? "tls" : "tcp"
        };
      }
      if (!server) throw new Error("\u5728\u7EBF\u6A21\u5F0F\u9700\u6307\u5B9A\u5DF2\u767B\u8BB0\u670D\u52A1\u5668\u6216\u9ED8\u8BA4\u670D\u52A1\u5668\u5730\u5740");
      if (opts.account && this.registry.size > 0 && !this.registry.canConnect(opts.account, server.id)) {
        this.audit.record({ event: "deny", mode: "online", serverId: server.id, account: opts.account, detail: "\u6743\u9650\u6821\u9A8C\u5931\u8D25" });
        throw new Error("\u8D26\u53F7\u65E0\u6743\u9650\u8FDE\u63A5\u8BE5\u670D\u52A1\u5668");
      }
      serverName = server.name;
      serverProfile = server;
      effectiveOpts = { ...opts, serverId: server.id };
    }
    const adapter = this.createAdapter(effectiveOpts, serverProfile);
    const snapshot = {
      sessionId,
      status: "connecting",
      mode: opts.mode,
      serverId: effectiveOpts.serverId,
      serverName,
      system: effectiveOpts.loginServer?.system
    };
    const session = {
      sessionId,
      adapter,
      snapshot,
      opts: effectiveOpts,
      outbox: [],
      outboxBytes: 0,
      maxBufferedBytes: this.config.policy.maxBufferedBytes,
      subscribers: /* @__PURE__ */ new Set(),
      closed: false
    };
    this.sessions.set(sessionId, session);
    adapter.onData((data) => this.push(session, { type: "output", data }));
    adapter.onStatus((status, error) => {
      session.snapshot = { ...session.snapshot, status };
      this.push(session, { type: "status", status, error: error?.message });
    });
    this.audit.record({ event: "connect", mode: opts.mode, serverId: effectiveOpts.serverId, account: opts.account, detail: `${sessionId}${effectiveOpts.loginServer?.system ? ` [${effectiveOpts.loginServer.system}]` : ""}` });
    await adapter.connect(effectiveOpts, serverProfile);
    return session.snapshot;
  }
  send(sessionId, data) {
    const session = this.sessions.get(sessionId);
    if (!session) throw new Error(`\u4F1A\u8BDD\u4E0D\u5B58\u5728: ${sessionId}`);
    if (session.snapshot.mode === "online" && isDangerous(data) && !this.registry.canRunDangerous(session.opts.account ?? "")) {
      this.audit.record({ event: "deny", mode: "online", serverId: session.opts.serverId, account: session.opts.account, detail: `\u5371\u9669\u6307\u4EE4\u88AB\u62D2: ${data}` });
      throw new Error("\u5371\u9669\u6307\u4EE4\u9700\u7BA1\u7406\u5458\u6743\u9650\u786E\u8BA4");
    }
    this.audit.record({ event: "command", mode: session.snapshot.mode, serverId: session.opts.serverId, account: session.opts.account, detail: data });
    session.adapter.send(data);
  }
  async close(sessionId) {
    const session = this.sessions.get(sessionId);
    if (!session) return;
    this.sessions.delete(sessionId);
    session.closed = true;
    this.audit.record({ event: "disconnect", mode: session.snapshot.mode, serverId: session.opts.serverId, account: session.opts.account, detail: sessionId });
    await session.adapter.close();
  }
  /** SSE 流式输出。 */
  handleStream(req, res) {
    if (this.reject(req, res)) return;
    const url = new URL(req.url ?? "/", "http://skyterm.invalid");
    const sessionId = url.searchParams.get("sessionId");
    const session = sessionId ? this.sessions.get(sessionId) : void 0;
    if (!session) {
      sendJson(res, 404, { ok: false, error: "\u4F1A\u8BDD\u4E0D\u5B58\u5728" });
      return;
    }
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
      "X-Accel-Buffering": "no"
    });
    res.write(": connected\n\n");
    const send = (frame) => {
      if (res.writableEnded) return;
      res.write(`data: ${JSON.stringify(frame)}

`);
    };
    while (session.outbox.length > 0) {
      const frame = session.outbox.shift();
      session.outboxBytes -= frameSize(frame);
      send(frame);
    }
    session.subscribers.add(send);
    const heartbeat = setInterval(() => {
      if (res.writableEnded) return;
      res.write(": keepalive\n\n");
    }, 25e3);
    heartbeat.unref?.();
    req.on("close", () => {
      clearInterval(heartbeat);
      session.subscribers.delete(send);
    });
  }
  createAdapter(opts, resolvedProfile) {
    if (opts.mode === "offline") return new OfflineAdapter();
    const server = resolvedProfile ?? (opts.serverId ? resolveServer(this.config.servers, opts.serverId) : void 0);
    if (server?.protocol === "gateway") return new GatewayAdapter();
    return new TcpAdapter(this.config.policy);
  }
  push(session, frame) {
    const size = frameSize(frame);
    while (session.outboxBytes + size > session.maxBufferedBytes && session.outbox.length > 0) {
      const dropped = session.outbox.shift();
      session.outboxBytes -= frameSize(dropped);
    }
    session.outbox.push(frame);
    session.outboxBytes += size;
    for (const sub of session.subscribers) sub(frame);
  }
};

// src/index.ts
var name = "skyterm";
var inject = ["webServer", "connection"];
function apply(ctx) {
  new SkyTermHost().apply(ctx);
}
export {
  SkyTermHost,
  apply,
  inject,
  name
};
