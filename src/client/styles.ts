/**
 * SkyTerm 全局样式（skyterm- 前缀）。
 *
 * 全面采用 DSH design token（--dsw-*），自动跟随 DSH 浅色/深色/系统主题，
 * 不再硬编码颜色。视觉层级参考 DSH 原生外观 + Cloud Code CLI 的克制风格：
 * - 背景分层 bg-base / bg-layer-1 / bg-layer-2
 * - 文字层级 label-primary / label-secondary / label-tertiary
 * - 状态色 state-success/warn/error/idle + color-mix 半透明底
 * - 圆角 7–10px，克制的边框 border-l1/l2
 */

export const SKYTERM_CSS = `
.skyterm-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}

/* —— 工具栏 —— */
.skyterm-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}

.skyterm-spacer { flex: 1; }

/* —— 表单控件 —— */
.skyterm-select,
.skyterm-input,
.skyterm-input-narrow {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 7px;
  padding: 6px 10px;
  font-size: 13px;
  line-height: 20px;
  transition: border-color 0.12s ease;
}
.skyterm-select:hover,
.skyterm-input:hover,
.skyterm-input-narrow:hover { border-color: var(--dsw-alias-border-l3); }
.skyterm-select:focus,
.skyterm-input:focus,
.skyterm-input-narrow:focus {
  border-color: var(--dsw-alias-border-selected);
  outline: none;
}
.skyterm-input { flex: 1; min-width: 120px; }
.skyterm-input-narrow { width: 90px; }
.skyterm-select { cursor: pointer; }

/* —— 按钮 —— */
.skyterm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 14px;
  border-radius: 7px;
  font-size: 13px;
  line-height: 20px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-button-tool-bar-fill);
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  transition: background 0.12s ease, border-color 0.12s ease;
}
.skyterm-btn:hover { background: var(--dsw-alias-button-tool-bar-hover); }
.skyterm-btn:disabled { opacity: 0.45; cursor: not-allowed; }

.skyterm-btn-primary {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-inverted);
  border-color: transparent;
}
.skyterm-btn-primary:hover { background: var(--dsw-alias-button-primary-hover); }

.skyterm-btn-danger {
  color: var(--dsw-alias-state-error-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, transparent);
}
.skyterm-btn-danger:hover {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
}

/* —— 状态徽章 —— */
.skyterm-status {
  font-size: 12px;
  line-height: 18px;
  padding: 2px 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-state-idle-primary) 14%, transparent);
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.skyterm-status[data-status='connected'] {
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 16%, transparent);
  color: var(--dsw-alias-state-success-primary);
}
.skyterm-status[data-status='error'] {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 16%, transparent);
  color: var(--dsw-alias-state-error-primary);
}
.skyterm-status[data-status='reconnecting'],
.skyterm-status[data-status='connecting'] {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 18%, transparent);
  color: var(--dsw-alias-state-warn-primary);
}

/* —— 终端画布（ETERM 黑屏由 xterm theme 控制，容器跟随 DSH） —— */
.skyterm-canvas {
  flex: 1;
  min-height: 0;
  padding: 10px 16px 12px;
  background: var(--dsw-alias-bg-base);
}
.skyterm-canvas .xterm { height: 100%; }

/* —— 命令栏 —— */
.skyterm-commandbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.skyterm-commandinput {
  flex: 1;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 7px;
  padding: 7px 12px;
  font-family: 'JetBrains Mono', 'SFMono-Regular', Menlo, monospace;
  font-size: 13px;
  line-height: 20px;
}
.skyterm-commandinput:focus {
  border-color: var(--dsw-alias-border-selected);
  outline: none;
}
.skyterm-danger { color: var(--dsw-alias-state-error-primary); font-size: 12px; white-space: nowrap; }
.skyterm-hint { padding: 2px 16px 10px; font-size: 12px; color: var(--dsw-alias-label-secondary); }

/* —— 设置卡 —— */
.skyterm-settings {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}
.skyterm-card {
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  padding: 18px 20px;
}
.skyterm-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.skyterm-settings-title {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.skyterm-card-desc {
  margin: 2px 0 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}
.skyterm-serverrow {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 8px;
}
.skyterm-fieldgroup {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.skyterm-field {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}
.skyterm-field > span { color: var(--dsw-alias-label-secondary); white-space: nowrap; }
`
