/**
 * SkyTerm 全局样式（skyterm- 前缀）。
 *
 * 设计基线：
 * - 颜色全部取 DSH design token（--dsw-* / --dsh-*），浅色 / 深色 / 系统主题自动适配；
 * - 版式参考 Claude Code CLI：终端优先、克制的 chrome、等宽指令输入、底部状态行与快捷键提示；
 * - 圆角、字号、间距统一，焦点态与 hover 态明确，保证键盘与鼠标都可用。
 */

export const SKYTERM_CSS = `
.skyterm-panel,
.skyterm-panel *,
.skyterm-settings,
.skyterm-settings * {
  box-sizing: border-box;
}

.skyterm-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
  font-size: 13px;
  line-height: 20px;
}

/* ============ 顶部标题栏 ============ */
.skyterm-toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  flex-wrap: wrap;
}

.skyterm-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.skyterm-brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 7px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: -0.5px;
  flex: none;
}

.skyterm-brand-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
  white-space: nowrap;
}

.skyterm-brand-sub {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}

.skyterm-spacer { flex: 1; }

/* ============ 分段控件（模式切换） ============ */
.skyterm-seg {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  gap: 2px;
  border-radius: 9px;
  background: var(--dsw-alias-bg-module-platform);
  border: 1px solid var(--dsw-alias-border-l1);
}

.skyterm-seg-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  padding: 4px 10px;
  border-radius: 7px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.12s ease, color 0.12s ease;
}
.skyterm-seg-btn:hover { color: var(--dsw-alias-label-primary); }
.skyterm-seg-btn[data-active='true'] {
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.10);
}
.skyterm-seg-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-border-selected);
  outline-offset: 1px;
}

/* ============ 表单控件 ============ */
.skyterm-select,
.skyterm-input,
.skyterm-input-narrow {
  height: 32px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  padding: 0 10px;
  font-family: inherit;
  font-size: 13px;
  line-height: 30px;
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.skyterm-select:hover,
.skyterm-input:hover,
.skyterm-input-narrow:hover { border-color: var(--dsw-alias-border-l3); }
.skyterm-select:focus,
.skyterm-input:focus,
.skyterm-input-narrow:focus {
  outline: none;
  border-color: var(--dsw-alias-border-selected);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-border-selected) 22%, transparent);
}
.skyterm-select:disabled { opacity: 0.5; cursor: not-allowed; }
.skyterm-input { flex: 1; min-width: 120px; }
.skyterm-input-narrow { width: 92px; }
.skyterm-select { cursor: pointer; height: 32px; }
.skyterm-toolbar .skyterm-select { height: 28px; line-height: 26px; font-size: 12px; padding: 0 8px; border-radius: 7px; }

/* ============ 按钮 ============ */
.skyterm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px;
  border-radius: 8px;
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.12s ease, border-color 0.12s ease, opacity 0.12s ease;
}
.skyterm-btn:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-btn:focus-visible { outline: 2px solid var(--dsw-alias-border-selected); outline-offset: 1px; }
.skyterm-btn:disabled { opacity: 0.45; cursor: not-allowed; }

.skyterm-btn-primary {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-inverted);
  border-color: transparent;
}
.skyterm-btn-primary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
.skyterm-btn-primary:disabled { background: var(--dsw-alias-button-primary-fill); }

.skyterm-btn-danger {
  background: transparent;
  color: var(--dsw-alias-state-error-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent);
}
.skyterm-btn-danger:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
}

.skyterm-btn-sm { height: 28px; padding: 0 10px; font-size: 12px; border-radius: 7px; }
.skyterm-btn-ghost { background: transparent; border-color: transparent; color: var(--dsw-alias-label-secondary); }
.skyterm-btn-ghost:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-interactive-bg-hover); }

.skyterm-toolbar .skyterm-btn { height: 28px; padding: 0 12px; font-size: 12px; border-radius: 7px; }

/* ============ 状态 ============ */
.skyterm-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.skyterm-status::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-state-idle-primary);
  flex: none;
}
.skyterm-status[data-status='connected'] { color: var(--dsw-alias-state-success-primary); }
.skyterm-status[data-status='connected']::before { background: var(--dsw-alias-state-success-primary); }
.skyterm-status[data-status='error'] { color: var(--dsw-alias-state-error-primary); }
.skyterm-status[data-status='error']::before { background: var(--dsw-alias-state-error-primary); }
.skyterm-status[data-status='reconnecting'],
.skyterm-status[data-status='connecting'] { color: var(--dsw-alias-state-warn-primary); }
.skyterm-status[data-status='reconnecting']::before,
.skyterm-status[data-status='connecting']::before {
  background: var(--dsw-alias-state-warn-primary);
  animation: skyterm-pulse 1.1s ease-in-out infinite;
}

@keyframes skyterm-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}

/* ============ 终端区 ============ */
.skyterm-terminal-shell {
  flex: 1;
  min-height: 0;
  display: flex;
  padding: 12px 16px 6px;
  background: var(--dsw-alias-bg-base);
}

.skyterm-terminal-card {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 12px);
  overflow: hidden;
  padding: 10px 8px 6px 12px;
  transition: background 0.15s ease;
}

.skyterm-canvas {
  flex: 1;
  min-width: 0;
  min-height: 0;
}
.skyterm-canvas .xterm { height: 100%; }
.skyterm-canvas .xterm-viewport { background: transparent !important; }

/* ============ 指令输入区（Claude Code 风格 composer） ============ */
.skyterm-composer {
  position: relative;
  padding: 6px 16px 8px;
  background: var(--dsw-alias-bg-base);
}

.skyterm-suggest {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: calc(100% - 2px);
  z-index: 30;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
  padding: 4px;
  max-height: 260px;
  overflow-y: auto;
}

.skyterm-suggest-item {
  display: flex;
  align-items: baseline;
  gap: 10px;
  width: 100%;
  text-align: left;
  border: none;
  background: transparent;
  font: inherit;
  padding: 6px 9px;
  border-radius: 7px;
  cursor: pointer;
  color: var(--dsw-alias-label-primary);
}
.skyterm-suggest-item:hover,
.skyterm-suggest-item[data-active='true'] { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-suggest-verb {
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 12px;
  font-weight: 600;
  min-width: 52px;
}
.skyterm-suggest-name { font-size: 12px; color: var(--dsw-alias-label-primary); white-space: nowrap; }
.skyterm-suggest-syntax {
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  margin-left: auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.skyterm-inputrow {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 4px 6px 4px 12px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  transition: border-color 0.12s ease, box-shadow 0.12s ease;
}
.skyterm-inputrow:focus-within {
  border-color: var(--dsw-alias-border-selected);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-border-selected) 20%, transparent);
}
.skyterm-inputrow[data-disabled='true'] { opacity: 0.6; }

.skyterm-prompt {
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 14px;
  font-weight: 700;
  color: var(--dsw-alias-state-business-primary);
  user-select: none;
  flex: none;
}

.skyterm-commandinput {
  flex: 1;
  min-width: 0;
  height: 30px;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 13px;
  line-height: 30px;
  padding: 0;
}
.skyterm-commandinput::placeholder { color: var(--dsw-alias-label-tertiary); }
.skyterm-commandinput:disabled { cursor: not-allowed; }

.skyterm-composer .skyterm-btn { height: 30px; padding: 0 12px; font-size: 12px; border-radius: 8px; }

.skyterm-danger {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px 0;
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px;
  line-height: 18px;
}

.skyterm-quick {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  padding: 4px 16px 8px;
  background: var(--dsw-alias-bg-base);
}
.skyterm-quick-label {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  margin-right: 2px;
  white-space: nowrap;
}
.skyterm-chip {
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 11px;
  line-height: 16px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease, border-color 0.12s ease;
}
.skyterm-chip:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l3);
}
.skyterm-chip:disabled { opacity: 0.45; cursor: not-allowed; }

/* ============ 底部状态行 ============ */
.skyterm-statusline {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 16px;
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  font-size: 11px;
  line-height: 16px;
  color: var(--dsw-alias-label-tertiary);
  flex-wrap: wrap;
}
.skyterm-statusline .skyterm-status { font-size: 11px; }
.skyterm-statusline-item { white-space: nowrap; }
.skyterm-statusline-sep { opacity: 0.4; }
.skyterm-statusline-error { color: var(--dsw-alias-state-error-primary); }

.skyterm-kbd {
  display: inline-block;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 10px;
  line-height: 14px;
  padding: 1px 5px;
  border-radius: 4px;
  border: 1px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-1);
}

/* ============ 设置页 ============ */
.skyterm-settings {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px 24px 32px;
  width: 100%;
  max-width: 920px;
  margin: 0 auto;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
  font-size: 13px;
  line-height: 20px;
}

.skyterm-page-title {
  margin: 0;
  font-size: 18px;
  line-height: 26px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.skyterm-page-desc {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-secondary);
}

.skyterm-card {
  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-1));
  border: 1px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2));
  border-radius: var(--dsw-radius-md, 12px);
  padding: 18px 20px;
}

.skyterm-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.skyterm-card-title {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.skyterm-card-desc {
  margin: 3px 0 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.skyterm-serverrow {
  display: grid;
  grid-template-columns: minmax(110px, 1.1fr) minmax(150px, 1.6fr) 92px 120px auto;
  gap: 8px;
  align-items: center;
  padding: 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: var(--dsw-alias-bg-base);
  margin-bottom: 8px;
}

.skyterm-empty {
  border: 1px dashed var(--dsw-alias-border-l3);
  border-radius: 10px;
  padding: 18px 16px;
  text-align: center;
  font-size: 12.5px;
  line-height: 19px;
  color: var(--dsw-alias-label-secondary);
}

.skyterm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px 16px;
}

.skyterm-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}
.skyterm-field-label {
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}
.skyterm-field .skyterm-input,
.skyterm-field .skyterm-input-narrow,
.skyterm-field .skyterm-select { width: 100%; min-width: 0; }

.skyterm-checkrow {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  margin-top: 14px;
}
.skyterm-check {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
}
.skyterm-check input {
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary);
  cursor: pointer;
}

.skyterm-settings-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}
.skyterm-saved {
  font-size: 12px;
  color: var(--dsw-alias-state-success-primary);
}

.skyterm-settings-seg { align-self: flex-start; }

@media (max-width: 720px) {
  .skyterm-serverrow { grid-template-columns: 1fr 1fr; }
  .skyterm-brand-sub { display: none; }
  .skyterm-settings { padding: 16px; }
}
`
