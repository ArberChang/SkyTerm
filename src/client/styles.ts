/**
 * SkyTerm 全局样式（skyterm- 前缀）。
 *
 * 版式模仿 eTerm 3（菜单栏 / 工具栏 / 插件栏 / 会话标签 / 信息栏 / 消息栏 /
 * 状态栏），颜色、边框、圆角全部使用 DSH design token（--dsw-* / --dsh-*），
 * 浅色 / 深色 / 系统主题自动适配。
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
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
  font-size: 13px;
  line-height: 20px;
}

/* ============ 标题栏 ============ */
.skyterm-titlebar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  min-height: 34px;
  background: var(--dsw-alias-bg-base);
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}

/* ============ Claude 黑皮肤（暖黑 + 橙色强调，覆盖 DSH token） ============ */
.skyterm-panel[data-skin='claude-dark'] {
  --dsw-alias-bg-base: #1f1e1b;
  --dsw-alias-bg-layer-1: #24231f;
  --dsw-alias-bg-layer-2: #2b2925;
  --dsw-alias-bg-layer-3: #33312c;
  --dsw-alias-bg-module-platform: #2a2824;
  --dsw-alias-label-primary: #ece8df;
  --dsw-alias-label-secondary: #b9b3a7;
  --dsw-alias-label-tertiary: #8b8578;
  --dsw-alias-label-primary-inverted: #1f1e1b;
  --dsw-alias-label-on-color: #ffffff;
  --dsw-alias-border-l1: rgba(255, 255, 255, 0.05);
  --dsw-alias-border-l2: rgba(255, 255, 255, 0.10);
  --dsw-alias-border-l3: rgba(255, 255, 255, 0.17);
  --dsw-alias-border-selected: #d97757;
  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.07);
  --dsw-alias-button-primary-fill: #d97757;
  --dsw-alias-button-primary-hover: #e58965;
  --dsw-alias-button-tool-bar-fill: rgba(255, 255, 255, 0.05);
  --dsw-alias-button-tool-bar-hover: rgba(255, 255, 255, 0.10);
  --dsw-alias-state-business-primary: #e08b5f;
  --dsw-alias-state-success-primary: #8fbf8a;
  --dsw-alias-state-error-primary: #e58a7d;
  --dsw-alias-state-warn-primary: #e0b15a;
  --dsw-alias-state-idle-primary: #6c675e;
  --dsw-alias-markdown-code-block: #181715;
  --dsw-alias-settings-card-fill: #24231f;
  --dsw-alias-settings-card-stroke: rgba(255, 255, 255, 0.09);
  --dsw-alias-bg-mask-1: rgba(0, 0, 0, 0.5);
  color-scheme: dark;
  background: #1f1e1b;
  color: #ece8df;
}
.skyterm-panel[data-skin='claude-dark'] .skyterm-titlebar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-menubar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-toolbar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-pluginbar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-tabs,
.skyterm-panel[data-skin='claude-dark'] .skyterm-workspace-row,
.skyterm-panel[data-skin='claude-dark'] .skyterm-workspace,
.skyterm-panel[data-skin='claude-dark'] .skyterm-quick,
.skyterm-panel[data-skin='claude-dark'] .skyterm-composer,
.skyterm-panel[data-skin='claude-dark'] .skyterm-statusbar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-messagebar,
.skyterm-panel[data-skin='claude-dark'] .skyterm-infobar {
  background: #1f1e1b;
}
.skyterm-panel[data-skin='claude-dark'] .skyterm-inputrow {
  background: #141312;
  border-color: rgba(255, 255, 255, 0.12);
}
.skyterm-panel[data-skin='claude-dark'] .skyterm-inputrow:focus-within {
  border-color: #d97757;
  box-shadow: 0 0 0 3px rgba(217, 119, 87, 0.22);
}
.skyterm-panel[data-skin='claude-dark'] .skyterm-tab[data-active='true'] {
  background: #24231f;
  border-color: rgba(255, 255, 255, 0.10);
  border-top-color: #d97757;
}
.skyterm-panel[data-skin='claude-dark'] .skyterm-pane-head { background: #24231f; }
.skyterm-panel[data-skin='claude-dark'] .skyterm-suggest { background: #24231f; }

/* ============ eTerm 白皮肤：软件界面白色（固定浅色，不随 DSH 明暗变化），操作区（终端 + 指令输入）黑色 ============ */
.skyterm-panel[data-skin='eterm-light'] {
  --dsw-alias-bg-base: #ffffff;
  --dsw-alias-bg-layer-1: #ffffff;
  --dsw-alias-bg-layer-2: #f7f8fa;
  --dsw-alias-bg-layer-3: #eef1f5;
  --dsw-alias-bg-module-platform: #eef1f5;
  --dsw-alias-label-primary: #0f1115;
  --dsw-alias-label-secondary: #5b6472;
  --dsw-alias-label-tertiary: #8791a0;
  --dsw-alias-label-primary-inverted: #ffffff;
  --dsw-alias-label-on-color: #ffffff;
  --dsw-alias-border-l1: rgba(0, 0, 0, 0.04);
  --dsw-alias-border-l2: rgba(0, 0, 0, 0.10);
  --dsw-alias-border-l3: rgba(0, 0, 0, 0.14);
  --dsw-alias-border-selected: #6b7a90;
  --dsw-alias-interactive-bg-hover: rgba(38, 49, 72, 0.06);
  --dsw-alias-button-primary-fill: #111827;
  --dsw-alias-button-primary-hover: #1f2937;
  --dsw-alias-state-business-primary: #2563eb;
  --dsw-alias-state-success-primary: #16a34a;
  --dsw-alias-state-error-primary: #dc2626;
  --dsw-alias-state-warn-primary: #d97706;
  --dsw-alias-state-idle-primary: #9ca3af;
  --dsw-alias-settings-card-fill: #ffffff;
  --dsw-alias-settings-card-stroke: rgba(0, 0, 0, 0.10);
  color-scheme: light;
  background: #ffffff;
  color: #0f1115;
}
.skyterm-panel[data-skin='eterm-light'] .skyterm-titlebar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-menubar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-toolbar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-pluginbar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-tabs,
.skyterm-panel[data-skin='eterm-light'] .skyterm-workspace-row,
.skyterm-panel[data-skin='eterm-light'] .skyterm-workspace,
.skyterm-panel[data-skin='eterm-light'] .skyterm-quick,
.skyterm-panel[data-skin='eterm-light'] .skyterm-statusbar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-messagebar,
.skyterm-panel[data-skin='eterm-light'] .skyterm-infobar { background: #ffffff; }
.skyterm-panel[data-skin='eterm-light'] .skyterm-inputrow {
  background: #0a0a0a;
  border-color: rgba(255, 255, 255, 0.18);
}
.skyterm-panel[data-skin='eterm-light'] .skyterm-inputrow:focus-within {
  border-color: #5b9bff;
  box-shadow: 0 0 0 3px rgba(91, 155, 255, 0.22);
}
.skyterm-panel[data-skin='eterm-light'] .skyterm-commandinput { color: #f0f0f0; }
.skyterm-panel[data-skin='eterm-light'] .skyterm-commandinput::placeholder { color: #9a9a9a; }
.skyterm-panel[data-skin='eterm-light'] .skyterm-prompt { color: #7ee787; }
.skyterm-panel[data-skin='eterm-light'] .skyterm-inputrow .skyterm-btn-primary {
  background: #238636;
  color: #ffffff;
  border-color: transparent;
}
.skyterm-panel[data-skin='eterm-light'] .skyterm-inputrow .skyterm-btn-primary:hover:not(:disabled) { background: #2ea043; }
.skyterm-panel[data-skin='eterm-light'] .skyterm-inputrow .skyterm-btn-primary:disabled { background: #238636; }

.skyterm-brand { display: flex; align-items: center; gap: 8px; min-width: 0; flex: none; }

.skyterm-brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 7px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: -0.5px;
  flex: none;
}

.skyterm-brand-name { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); white-space: nowrap; }

.skyterm-titletext {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.skyterm-spacer { flex: 1; }

/* ============ 菜单栏 ============ */
.skyterm-menubar {
  position: relative;
  z-index: 70;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  padding: 1px 6px;
  background: var(--dsw-alias-bg-base);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

.skyterm-menu { position: relative; }

.skyterm-menubtn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 12.5px;
  line-height: 18px;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
}
.skyterm-menubtn:hover,
.skyterm-menubtn[data-open='true'] { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-menubtn:focus-visible { outline: 2px solid var(--dsw-alias-border-selected); outline-offset: -1px; }

.skyterm-dropdown {
  position: absolute;
  top: calc(100% + 1px);
  left: 0;
  min-width: 236px;
  padding: 5px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.2);
  z-index: 90;
}

.skyterm-menuitem {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 12.5px;
  line-height: 18px;
  padding: 6px 8px;
  border-radius: 6px;
  cursor: pointer;
  text-align: left;
  white-space: nowrap;
}
.skyterm-menuitem:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-menuitem:disabled { opacity: 0.4; cursor: default; }
.skyterm-menuitem[data-separator='true'] { margin-top: 8px; position: relative; }
.skyterm-menuitem[data-separator='true']::before {
  content: '';
  position: absolute;
  left: 6px; right: 6px; top: -5px;
  height: 1px;
  background: var(--dsw-alias-border-l2);
}
.skyterm-menu-sep { height: 1px; margin: 4px 6px; background: var(--dsw-alias-border-l2); }
.skyterm-menuitem-check { width: 14px; flex: none; font-size: 11px; color: var(--dsw-alias-label-primary); text-align: center; }
.skyterm-menuitem-label { flex: 1; }
.skyterm-menuitem-shortcut { margin-left: 20px; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 11px; color: var(--dsw-alias-label-tertiary); }

/* ============ 工具栏 ============ */
.skyterm-toolbar {
  position: relative;
  z-index: 60;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px;
  padding: 4px 8px;
  background: var(--dsw-alias-bg-base);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  overflow: visible;
}

.skyterm-toolbar-cell { position: relative; display: inline-flex; align-items: center; flex: none; }
.skyterm-toolbar-sep { width: 1px; height: 18px; margin: 0 5px; background: var(--dsw-alias-border-l2); }

.skyterm-iconbtn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  flex: none;
  transition: background 0.12s ease, color 0.12s ease;
}
.skyterm-iconbtn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.skyterm-iconbtn:disabled { opacity: 0.36; cursor: not-allowed; }
.skyterm-iconbtn:focus-visible { outline: 2px solid var(--dsw-alias-border-selected); outline-offset: -1px; }
.skyterm-icon { display: block; flex: none; }
/* 工具栏自定义悬停提示（不依赖系统 title） */
.skyterm-toolbar-cell .skyterm-iconbtn.skyterm-has-tip::after {
  content: attr(data-tip);
  position: absolute;
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(-2px);
  z-index: 300;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  white-space: nowrap;
  padding: 4px 9px;
  border-radius: 6px;
  background: #1f1e1b;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.26);
  font-family: var(--dsw-font-family, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 16px;
  transition: opacity 0.1s ease, transform 0.1s ease;
}
.skyterm-toolbar-cell .skyterm-iconbtn.skyterm-has-tip:hover::after,
.skyterm-toolbar-cell .skyterm-iconbtn.skyterm-has-tip:focus-visible::after {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
}
.skyterm-toolbar-cell:last-child .skyterm-iconbtn.skyterm-has-tip::after { left: auto; right: 0; transform: translateY(-2px); }
.skyterm-toolbar-cell:last-child .skyterm-iconbtn.skyterm-has-tip:hover::after { transform: translateY(0); }

/* ============ 插件栏 ============ */
.skyterm-pluginbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 12px;
  min-height: 28px;
  background: var(--dsw-alias-bg-base);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}
.skyterm-pluginbar-label { font-size: 11px; color: var(--dsw-alias-label-tertiary); }
.skyterm-pluginbtn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 11.5px;
  line-height: 18px;
  cursor: pointer;
}
.skyterm-pluginbtn:hover { background: var(--dsw-alias-interactive-bg-hover); }

/* ============ 会话标签 ============ */
.skyterm-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px 10px 0;
  background: var(--dsw-alias-bg-base);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  overflow-x: auto;
}

.skyterm-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px 5px 10px;
  border: 1px solid transparent;
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  position: relative;
  top: 1px;
}
.skyterm-tab:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.skyterm-tab[data-active='true'] {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l2);
  border-top: 2px solid var(--dsw-alias-state-business-primary);
  font-weight: 500;
}
.skyterm-tab-dot, .skyterm-pane-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-state-idle-primary); flex: none; display: inline-block; }
.skyterm-tab-dot[data-status='connected'], .skyterm-pane-dot[data-status='connected'] { background: var(--dsw-alias-state-success-primary); }
.skyterm-tab-dot[data-status='error'], .skyterm-pane-dot[data-status='error'] { background: var(--dsw-alias-state-error-primary); }
.skyterm-tab-dot[data-status='connecting'], .skyterm-tab-dot[data-status='reconnecting'], .skyterm-pane-dot[data-status='connecting'], .skyterm-pane-dot[data-status='reconnecting'] { background: var(--dsw-alias-state-warn-primary); }
.skyterm-tab-close {
  border: none; background: transparent; color: var(--dsw-alias-label-tertiary);
  font-size: 14px; line-height: 14px; padding: 0 2px; border-radius: 4px; cursor: pointer;
}
.skyterm-tab-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.skyterm-tab-add {
  border: none; background: transparent; color: var(--dsw-alias-label-secondary);
  font-size: 15px; line-height: 18px; padding: 3px 8px; border-radius: 6px; cursor: pointer; flex: none;
}
.skyterm-tab-add:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }

/* ============ 工作区 ============ */
.skyterm-workspace-row { flex: 1; min-height: 0; display: flex; background: var(--dsw-alias-bg-base); }

.skyterm-workspace {
  position: relative;
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 8px 12px 6px;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}

.skyterm-workspace[data-layout='tile'] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  grid-auto-rows: 1fr;
  gap: 8px;
}

.skyterm-workspace[data-layout='cascade'] { display: block; padding: 0; }
.skyterm-workspace[data-layout='cascade'] .skyterm-pane {
  position: absolute;
  flex: none;
  border-radius: 8px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
  background: var(--dsw-alias-bg-base);
}
.skyterm-workspace[data-layout='cascade'] .skyterm-pane-floating .skyterm-pane-head {
  cursor: grab;
  user-select: none;
  background: var(--dsw-alias-bg-layer-1);
}
.skyterm-workspace[data-layout='cascade'] .skyterm-pane-floating .skyterm-pane-head:active { cursor: grabbing; }

.skyterm-pane {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}
.skyterm-workspace[data-layout='tile'] .skyterm-pane-active,
.skyterm-workspace[data-layout='cascade'] .skyterm-pane-active {
  border-color: var(--dsw-alias-state-business-primary);
}

.skyterm-pane-head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  font-size: 11.5px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  flex: none;
}
.skyterm-pane-title { font-weight: 500; color: var(--dsw-alias-label-primary); }
.skyterm-pane-status { flex: 1; text-align: right; color: var(--dsw-alias-label-tertiary); }
.skyterm-pane-close {
  border: none; background: transparent; color: var(--dsw-alias-label-tertiary);
  font-size: 14px; line-height: 14px; padding: 0 3px; border-radius: 4px; cursor: pointer;
}
.skyterm-pane-close:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }

.skyterm-canvas-wrap {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  padding: 8px 6px 6px 10px;
  background: var(--skyterm-term-bg, #f6f8fa);
}
.skyterm-canvas { flex: 1; min-width: 0; min-height: 0; }
.skyterm-canvas .xterm { height: 100%; }
.skyterm-canvas .xterm-viewport { background: transparent !important; }

.skyterm-place-banner {
  position: absolute;
  left: 50%;
  top: 14px;
  transform: translateX(-50%);
  z-index: 50;
  padding: 4px 12px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-state-warn-primary);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-state-warn-primary);
  font-size: 12px;
  line-height: 18px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.16);
  pointer-events: none;
  white-space: nowrap;
}

/* 空状态 */
.skyterm-emptystate {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-align: center;
  padding: 32px;
}
.skyterm-emptystate-mark {
  width: 46px; height: 46px;
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: 12px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 17px; font-weight: 700;
}
.skyterm-emptystate-title { margin: 4px 0 0; font-size: 17px; line-height: 24px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-emptystate-desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); max-width: 420px; }
.skyterm-emptystate-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 6px; }

/* ============ 信息栏 ============ */
.skyterm-infobar {
  width: 256px;
  min-width: 220px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-left: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.skyterm-infobar-head {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px 4px 0 6px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}
.skyterm-infobar-tabs { display: flex; flex: 1; gap: 2px; }
.skyterm-infobar-tab {
  border: none; background: transparent;
  padding: 6px 8px;
  font: inherit; font-size: 12px; line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  border-bottom: 2px solid transparent;
  cursor: pointer;
  white-space: nowrap;
}
.skyterm-infobar-tab:hover { color: var(--dsw-alias-label-primary); }
.skyterm-infobar-tab[data-active='true'] {
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  border-bottom-color: var(--dsw-alias-state-business-primary);
}
.skyterm-infobar-body { flex: 1; min-height: 0; overflow-y: auto; padding: 8px 6px; }
.skyterm-infobar-hint { padding: 2px 6px 8px; font-size: 11px; line-height: 16px; color: var(--dsw-alias-label-tertiary); }
.skyterm-infobar-hint code { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 10.5px; }
.skyterm-airline {
  display: flex; align-items: center; gap: 8px; width: 100%;
  padding: 5px 8px; border: none; border-radius: 6px;
  background: transparent; color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12px; line-height: 18px; text-align: left; cursor: pointer;
}
.skyterm-airline:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-airline-code { width: 28px; flex: none; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-weight: 600; font-size: 11.5px; color: var(--dsw-alias-state-business-primary); }
.skyterm-infobar-empty { margin: 4px; padding: 16px 12px; line-height: 19px; }

/* ============ 消息栏 ============ */
.skyterm-messagebar {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 4px 14px;
  max-height: 64px;
  overflow-y: auto;
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  font-size: 11.5px;
  line-height: 17px;
}
.skyterm-messagebar-line { display: flex; gap: 8px; color: var(--dsw-alias-label-secondary); }
.skyterm-messagebar-line[data-level='warn'] { color: var(--dsw-alias-state-warn-primary); }
.skyterm-messagebar-line[data-level='error'] { color: var(--dsw-alias-state-error-primary); }
.skyterm-messagebar-time { flex: none; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 10.5px; color: var(--dsw-alias-label-tertiary); }
.skyterm-messagebar-empty { color: var(--dsw-alias-label-tertiary); }

/* ============ composer ============ */
.skyterm-composer { position: relative; padding: 4px 12px 6px; background: var(--dsw-alias-bg-base); }

.skyterm-suggest {
  position: absolute;
  left: 12px; right: 12px;
  bottom: calc(100% - 2px);
  z-index: 30;
  padding: 4px;
  max-height: 260px;
  overflow-y: auto;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
}

.skyterm-suggest-item {
  display: flex; align-items: baseline; gap: 10px; width: 100%;
  text-align: left; border: none; background: transparent; font: inherit;
  padding: 6px 9px; border-radius: 7px; cursor: pointer; color: var(--dsw-alias-label-primary);
}
.skyterm-suggest-item:hover,
.skyterm-suggest-item[data-active='true'] { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-suggest-verb { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 12px; font-weight: 600; min-width: 52px; }
.skyterm-suggest-name { font-size: 12px; color: var(--dsw-alias-label-primary); white-space: nowrap; }
.skyterm-suggest-syntax {
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 11px; color: var(--dsw-alias-label-tertiary);
  margin-left: auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}

.skyterm-inputrow {
  display: flex; align-items: center; gap: 8px;
  min-height: 38px;
  padding: 3px 6px 3px 12px;
  border-radius: 10px;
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
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 14px; font-weight: 700;
  color: var(--dsw-alias-state-business-primary);
  user-select: none; flex: none;
}

.skyterm-commandinput {
  flex: 1; min-width: 0; height: 28px;
  border: none; outline: none; background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 13px; line-height: 28px; padding: 0;
}
.skyterm-commandinput::placeholder { color: var(--dsw-alias-label-tertiary); }
.skyterm-commandinput:disabled { cursor: not-allowed; }
.skyterm-composer .skyterm-btn { height: 28px; padding: 0 12px; font-size: 12px; border-radius: 8px; }

.skyterm-danger {
  display: flex; align-items: center; gap: 6px;
  padding: 4px 6px 0;
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px; line-height: 18px;
}

/* quick chips */
.skyterm-quick {
  position: relative;
  display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
  padding: 2px 12px 6px;
  background: var(--dsw-alias-bg-base);
}
.skyterm-quick-label { font-size: 11px; color: var(--dsw-alias-label-tertiary); margin-right: 2px; white-space: nowrap; }
.skyterm-chip {
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 11px; line-height: 16px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease, border-color 0.12s ease;
}
.skyterm-chip:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l3); }
.skyterm-chip:disabled { opacity: 0.45; cursor: not-allowed; }
.skyterm-chip-ghost { border-color: transparent; }

/* 历史指令弹层（快速回填终端输入行） */
.skyterm-history {
  position: absolute;
  right: 12px;
  bottom: calc(100% + 4px);
  z-index: 60;
  width: min(480px, calc(100% - 24px));
  max-height: 300px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 4px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
}
.skyterm-history-head {
  padding: 6px 8px;
  margin-bottom: 2px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
}
.skyterm-history-empty { padding: 12px 8px; font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.skyterm-history-item {
  display: block;
  width: 100%;
  text-align: left;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 12px;
  line-height: 18px;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.skyterm-history-item:hover { background: var(--dsw-alias-interactive-bg-hover); }

/* ============ 状态栏 ============ */
.skyterm-statusbar {
  display: flex;
  align-items: stretch;
  flex-wrap: nowrap;
  overflow-x: auto;
  min-height: 24px;
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  font-size: 11px;
  line-height: 16px;
  color: var(--dsw-alias-label-tertiary);
}
.skyterm-status-seg {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-right: 1px solid var(--dsw-alias-border-l2);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  flex: none;
}
.skyterm-status-conn { color: var(--dsw-alias-label-secondary); border-right: none; border-left: 1px solid var(--dsw-alias-border-l2); }
.skyterm-status-conn[data-connected='true'] { color: var(--dsw-alias-state-success-primary); }

/* ============ 通用按钮 / 表单（设置页与对话框共用） ============ */
.skyterm-select,
.skyterm-input,
.skyterm-input-narrow {
  height: 32px;
  background: var(--dsw-alias-bg-base);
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
.skyterm-select { cursor: pointer; }
.skyterm-titlebar-select { height: 24px; line-height: 22px; font-size: 11.5px; padding: 0 6px; border-radius: 6px; flex: none; }

.skyterm-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  height: 32px; padding: 0 14px;
  border-radius: 8px;
  font-family: inherit; font-size: 13px; line-height: 20px; font-weight: 500;
  border: 1px solid var(--dsw-alias-border-l2, #d0d7de);
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2328);
  cursor: pointer; white-space: nowrap;
  transition: background 0.12s ease, border-color 0.12s ease, opacity 0.12s ease;
}
.skyterm-btn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-btn:focus-visible { outline: 2px solid var(--dsw-alias-border-selected); outline-offset: 1px; }
.skyterm-btn:disabled { opacity: 0.45; cursor: not-allowed; }
.skyterm-btn-primary { background: var(--dsw-alias-button-primary-fill, #1f6feb); color: var(--dsw-alias-label-primary-inverted, #ffffff); border-color: transparent; }
.skyterm-btn-primary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover, #1a5fd0); }
.skyterm-btn-danger { background: transparent; color: var(--dsw-alias-state-error-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent); }
.skyterm-btn-danger:hover:not(:disabled) { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }
.skyterm-btn-sm { height: 28px; padding: 0 10px; font-size: 12px; border-radius: 7px; }
.skyterm-btn-ghost { background: transparent; border-color: transparent; color: var(--dsw-alias-label-secondary); }

.skyterm-seg {
  display: inline-flex; align-items: center; padding: 2px; gap: 2px;
  border-radius: 9px;
  background: var(--dsw-alias-bg-module-platform);
  border: 1px solid var(--dsw-alias-border-l1);
}
.skyterm-seg-btn {
  appearance: none; border: none; background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit; font-size: 12px; line-height: 18px;
  padding: 4px 10px; border-radius: 7px; cursor: pointer; white-space: nowrap;
  transition: background 0.12s ease, color 0.12s ease;
}
.skyterm-seg-btn:hover { color: var(--dsw-alias-label-primary); }
.skyterm-seg-btn[data-active='true'] {
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2328);
  font-weight: 500;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.10);
}

.skyterm-kbd {
  display: inline-block;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 10px; line-height: 14px;
  padding: 1px 5px; border-radius: 4px;
  border: 1px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-1);
}

/* ============ 设置页 ============ */
.skyterm-settings {
  display: flex; flex-direction: column; gap: 16px;
  padding: 20px 24px 32px;
  width: 100%; max-width: 920px; min-width: 0; margin: 0 auto;
  overflow-x: clip;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
  font-size: 13px; line-height: 20px;
}
.skyterm-page-title { margin: 0; font-size: 18px; line-height: 26px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-page-desc { margin: 4px 0 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.skyterm-card {
  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-1));
  border: 1px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2));
  border-radius: var(--dsw-radius-md, 12px);
  padding: 18px 20px;
  min-width: 0;
  max-width: 100%;
}
.skyterm-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.skyterm-card-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-card-desc { margin: 3px 0 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.skyterm-serverrow {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 10px;
  align-items: flex-end;
  min-width: 0;
  padding: 10px 12px;
  margin-bottom: 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: var(--dsw-alias-bg-base);
}
.skyterm-serverfield { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.skyterm-serverfield .skyterm-input,
.skyterm-serverfield .skyterm-select { width: 100%; min-width: 0; flex: none; }
.skyterm-serverfield-name { flex: 1 1 150px; }
.skyterm-serverfield-host { flex: 2 1 190px; }
.skyterm-serverfield-port { flex: 0 1 92px; width: 92px; }
.skyterm-serverfield-proto { flex: 0 1 124px; width: 124px; }
.skyterm-server-delete { flex: none; height: 32px; }
.skyterm-empty {
  border: 1px dashed var(--dsw-alias-border-l3);
  border-radius: 10px;
  padding: 18px 16px;
  text-align: center;
  font-size: 12.5px; line-height: 19px;
  color: var(--dsw-alias-label-secondary);
}
.skyterm-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px 16px; }
.skyterm-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-primary); }
.skyterm-field-label { font-size: 12px; line-height: 18px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.skyterm-field .skyterm-input,
.skyterm-field .skyterm-input-narrow,
.skyterm-field .skyterm-select { width: 100%; min-width: 0; }
.skyterm-checkrow { display: flex; flex-wrap: wrap; gap: 10px 20px; margin-top: 14px; }
.skyterm-check { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; color: var(--dsw-alias-label-primary); cursor: pointer; }
.skyterm-check input { width: 15px; height: 15px; margin: 0; accent-color: var(--dsw-alias-state-business-primary); cursor: pointer; }
.skyterm-settings-footer { display: flex; align-items: center; justify-content: flex-end; gap: 10px; }
.skyterm-saved { font-size: 12px; color: var(--dsw-alias-state-success-primary); }
.skyterm-settings-seg { align-self: flex-start; }

/* ============ 对话框 ============ */
.skyterm-modal-backdrop {
  position: fixed; inset: 0; z-index: 200;
  display: flex; align-items: center; justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, 0.36);
  backdrop-filter: blur(2px);
}
.skyterm-modal {
  width: 100%; max-width: 520px; max-height: 86vh;
  display: flex; flex-direction: column;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.28);
  overflow: hidden;
}
.skyterm-modal-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 12px 10px 16px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  flex: none;
}
.skyterm-modal-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-modal-body { padding: 14px 16px; overflow-y: auto; font-size: 13px; line-height: 20px; }
.skyterm-modal-foot {
  display: flex; align-items: center; justify-content: flex-end; gap: 8px;
  padding: 10px 16px;
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  flex: none; flex-wrap: wrap;
}
.skyterm-dialog-meta { margin-right: auto; font-size: 11.5px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.skyterm-form-stack { display: flex; flex-direction: column; gap: 12px; }
.skyterm-form-error { color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
.skyterm-textarea {
  width: 100%;
  padding: 8px 10px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 12.5px; line-height: 19px;
  resize: vertical;
}
.skyterm-textarea:focus {
  outline: none;
  border-color: var(--dsw-alias-border-selected);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-border-selected) 20%, transparent);
}
.skyterm-printpreview {
  margin: 0; padding: 12px;
  max-height: 52vh; overflow: auto;
  background: var(--dsw-alias-markdown-code-block);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace);
  font-size: 12px; line-height: 18px;
  white-space: pre-wrap; word-break: break-all;
  color: var(--dsw-alias-label-primary);
}
.skyterm-notepad { min-height: 280px; }

.skyterm-calc-display {
  padding: 8px 10px; margin-bottom: 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
}
.skyterm-calc-input {
  width: 100%; border: none; outline: none; background: transparent;
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 18px; text-align: right;
}
.skyterm-calc-result {
  min-height: 18px; text-align: right;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 12px; color: var(--dsw-alias-label-secondary);
}
.skyterm-calc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.skyterm-calc-key {
  height: 38px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 14px; cursor: pointer;
}
.skyterm-calc-key:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-calc-key:active { transform: scale(0.97); }
.skyterm-calc-eq { background: var(--dsw-alias-button-primary-fill); color: var(--dsw-alias-label-primary-inverted); border-color: transparent; }

.skyterm-calendar-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; font-size: 13px; }
.skyterm-calendar-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; text-align: center; }
.skyterm-calendar-weekday { font-size: 11px; color: var(--dsw-alias-label-tertiary); padding: 4px 0; }
.skyterm-calendar-day { height: 32px; line-height: 32px; border-radius: 8px; font-size: 12px; color: var(--dsw-alias-label-primary); }
.skyterm-calendar-today { background: var(--dsw-alias-state-business-primary); color: var(--dsw-alias-label-on-color, #fff); font-weight: 600; }

.skyterm-wizard-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 600; }
.skyterm-wizard-list { margin: 0; padding-left: 18px; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 20px; display: flex; flex-direction: column; gap: 4px; }
.skyterm-wizard-choices { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; }
.skyterm-wizard-card {
  display: flex; flex-direction: column; gap: 2px;
  text-align: left; padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit; cursor: pointer;
}
.skyterm-wizard-card:hover { border-color: var(--dsw-alias-border-selected); }
.skyterm-wizard-card strong { font-size: 13px; font-weight: 600; }
.skyterm-wizard-card span { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.skyterm-wizard-actions { display: flex; gap: 8px; }

.skyterm-about { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
.skyterm-about-mark {
  width: 40px; height: 40px; flex: none;
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: 10px;
  background: var(--dsw-alias-bg-module-platform);
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace);
  font-size: 15px; font-weight: 700;
}
.skyterm-about-name { font-size: 15px; font-weight: 600; }
.skyterm-about-ver { font-size: 12px; font-weight: 400; color: var(--dsw-alias-label-tertiary); margin-left: 4px; }

.skyterm-loglist { max-height: 48vh; overflow-y: auto; display: flex; flex-direction: column; gap: 1px; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, Consolas, monospace); font-size: 11.5px; line-height: 17px; }
.skyterm-logline { display: grid; grid-template-columns: 130px 48px 1fr; gap: 8px; padding: 2px 4px; border-bottom: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); }
.skyterm-logline[data-level='error'] .skyterm-logtext { color: var(--dsw-alias-state-error-primary); }
.skyterm-logline[data-level='warn'] .skyterm-logtext { color: var(--dsw-alias-state-warn-primary); }
.skyterm-logtime { color: var(--dsw-alias-label-tertiary); white-space: nowrap; }
.skyterm-logsrc { color: var(--dsw-alias-state-business-primary); font-size: 10px; }
.skyterm-logtext { color: var(--dsw-alias-label-primary); white-space: pre-wrap; word-break: break-all; }

.skyterm-helptabs { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; flex-wrap: wrap; }
.skyterm-helpsearch { flex: 1; min-width: 180px; max-width: 300px; }
.skyterm-help-list { max-height: 46vh; overflow-y: auto; display: flex; flex-direction: column; gap: 1px; }
.skyterm-help-row {
  display: grid;
  grid-template-columns: 72px 40px minmax(0, 1fr) minmax(0, 200px);
  gap: 8px; align-items: start;
  padding: 6px 4px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.skyterm-help-verb { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-help-badge { font-size: 10px; line-height: 16px; padding: 0 4px; border-radius: 4px; text-align: center; background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-secondary); width: fit-content; }
.skyterm-help-main { min-width: 0; }
.skyterm-help-name { font-size: 12.5px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.skyterm-help-desc { font-size: 11.5px; line-height: 17px; color: var(--dsw-alias-label-secondary); word-break: break-word; }
.skyterm-help-desc code { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 10.5px; }
.skyterm-help-syntax { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 10.5px; line-height: 16px; color: var(--dsw-alias-label-tertiary); justify-self: end; text-align: right; word-break: break-all; }
.skyterm-help-danger { margin-left: 6px; font-size: 10px; color: var(--dsw-alias-state-error-primary); border: 1px solid currentColor; border-radius: 4px; padding: 0 4px; }
.skyterm-shortcut-row { display: flex; align-items: center; gap: 10px; padding: 6px 4px; font-size: 12.5px; border-bottom: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-primary); }

.skyterm-param-row { display: flex; align-items: flex-end; gap: 8px; }
.skyterm-commandpreview {
  display: flex; align-items: flex-start; gap: 8px;
  padding: 8px 10px;
  background: var(--dsw-alias-bg-layer-1);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  font-size: 11.5px;
}
.skyterm-commandpreview code { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); word-break: break-all; color: var(--dsw-alias-label-primary); }

.skyterm-settings-modal .skyterm-modal-body { padding: 0; }
.skyterm-settings-dialog .skyterm-settings { padding: 16px 20px 22px; max-width: none; background: transparent; }

@media (max-width: 720px) {
  .skyterm-titletext { display: none; }
  .skyterm-settings { padding: 16px; }
  .skyterm-infobar { width: 220px; min-width: 200px; }
}

/* ============ 工具栏附加对话框 ============ */
.skyterm-colorpresets { display: grid; grid-template-columns: repeat(auto-fill, minmax(98px, 1fr)); gap: 8px; margin: 12px 0; }
.skyterm-colorbtn {
  display: flex; align-items: center; gap: 8px; padding: 6px 8px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12.5px; cursor: pointer;
}
.skyterm-colorbtn:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-colorbtn[data-active='true'] { border-color: var(--dsw-alias-border-selected); background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent); }
.skyterm-colorswatch { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 13px; font-weight: 700; }
.skyterm-colorcustom { margin: 10px 0; }
.skyterm-colorpreview {
  margin-top: 10px; padding: 12px 14px; border-radius: 8px; background: #000000;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 12.5px; line-height: 1.65;
}
.skyterm-colorpreview-title { font-weight: 700; margin-bottom: 4px; }
.skyterm-lcclist { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 4px 8px; margin-top: 10px; max-height: 50vh; overflow-y: auto; }
.skyterm-gp-row { display: flex; gap: 8px; align-items: center; flex: 1; min-width: 0; width: 100%; max-width: 100%; overflow: hidden; }
.skyterm-gp-row .skyterm-input { flex: 1; min-width: 0; }

/* ============ 参数设置（eTerm 3 风格树形设置） ============ */
.skyterm-paramsettings .skyterm-modal-body { padding: 0; }
.skyterm-ps-layout { display: flex; height: 560px; max-height: calc(86vh - 118px); min-height: 0; }
.skyterm-ps-tree {
  width: 208px; flex: none; display: flex; flex-direction: column; gap: 1px;
  padding: 8px 6px; overflow-y: auto; border-right: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.skyterm-ps-treeitem {
  border: none; background: transparent; text-align: left; font-family: inherit; font-size: 12.5px; line-height: 18px;
  padding: 4px 8px; border-radius: 5px; color: var(--dsw-alias-label-primary); cursor: pointer;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.skyterm-ps-treeitem[data-depth='1'] { padding-left: 16px; }
.skyterm-ps-treeitem[data-depth='2'] { padding-left: 30px; color: var(--dsw-alias-label-secondary); }
.skyterm-ps-treeitem[data-group='true'] { font-weight: 600; }
.skyterm-ps-treeitem:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-ps-treeitem[data-active='true'] {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent);
  color: var(--dsw-alias-label-primary); font-weight: 600;
}
.skyterm-ps-content { flex: 1; min-width: 0; overflow-y: auto; padding: 18px 22px 22px; background: var(--dsw-alias-bg-base); }
.skyterm-ps-page { display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-primary); }
.skyterm-ps-heading { margin: 0 0 2px; font-size: 13.5px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-ps-note {
  margin: 0; padding: 8px 10px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1); font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary);
}
.skyterm-ps-checks { display: flex; flex-direction: column; gap: 11px; align-items: flex-start; padding: 14px max(18px, 15%); }
.skyterm-ps-numrow { display: flex; align-items: center; gap: 10px; font-size: 12.5px; color: var(--dsw-alias-label-primary); margin-top: 2px; }
.skyterm-ps-logo {
  margin-top: 10px; padding: 6px 10px 5px; background: #c8281e; color: #ffffff; text-align: center;
  line-height: 1.05; font-weight: 800; letter-spacing: 1px; border-radius: 2px; min-width: 124px;
}
.skyterm-ps-logo-cn { font-size: 21px; }
.skyterm-ps-logo-en { font-size: 15px; font-family: Arial, sans-serif; letter-spacing: 0.4px; }
.skyterm-ps-descpage { display: flex; justify-content: center; padding: 22px 6px; }
.skyterm-ps-desc-card {
  width: 100%; max-width: 500px; min-height: 300px; display: flex; flex-direction: column; gap: 18px;
  padding: 26px 22px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 6px;
}
.skyterm-ps-desc-title { font-size: 12.5px; font-weight: 500; text-align: center; color: var(--dsw-alias-label-primary); margin-bottom: 4px; }
.skyterm-ps-desc-item { display: flex; gap: 14px; align-items: flex-start; }
.skyterm-ps-desc-icon { flex: none; width: 38px; display: flex; justify-content: center; color: var(--dsw-alias-label-secondary); padding-top: 2px; }
.skyterm-ps-desc-item strong { font-size: 12.5px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-ps-desc-item p { margin: 4px 0 0; font-size: 12.5px; line-height: 19px; color: var(--dsw-alias-label-secondary); }
.skyterm-ps-fieldset { margin: 0; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; padding: 12px 14px 14px; min-width: 0; }
.skyterm-ps-fieldset legend { padding: 0 6px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.skyterm-ps-fieldset:disabled { opacity: 0.6; }
.skyterm-ps-form { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.skyterm-ps-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; flex: 1; }
.skyterm-ps-field .skyterm-input, .skyterm-ps-field .skyterm-select { width: 100%; min-width: 0; flex: none; }
.skyterm-ps-field-wide { width: 100%; }
.skyterm-ps-row2 { display: flex; gap: 12px 16px; align-items: flex-end; flex-wrap: wrap; }
.skyterm-ps-row2 > .skyterm-ps-field { flex: 1 1 150px; }
.skyterm-ps-inlinecheck { display: flex; align-items: center; align-self: flex-end; padding-bottom: 6px; }
.skyterm-ps-inlinechecks { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; margin: 2px 0; }
.skyterm-ps-actions { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.skyterm-ps-btnrow-mobile { display: none; }
.skyterm-ps-hint { font-size: 12px; color: var(--dsw-alias-state-success-primary); }
.skyterm-ps-tablewrap { border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; overflow: auto; max-height: 210px; background: var(--dsw-alias-bg-base); }
.skyterm-ps-table { width: 100%; border-collapse: collapse; font-size: 12px; line-height: 17px; color: var(--dsw-alias-label-primary); }
.skyterm-ps-table th {
  position: sticky; top: 0; z-index: 1; padding: 5px 8px; text-align: left; font-weight: 500;
  background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-secondary); border-bottom: 1px solid var(--dsw-alias-border-l2);
}
.skyterm-ps-table td { padding: 4px 8px; border-bottom: 1px solid var(--dsw-alias-border-l1); white-space: nowrap; }
.skyterm-ps-table tbody tr { cursor: pointer; }
.skyterm-ps-table tbody tr:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-ps-table tbody tr[data-selected='true'] { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent); }
.skyterm-ps-keyform { display: flex; gap: 12px; align-items: flex-end; }
.skyterm-ps-keyinputs { flex: 1; min-width: 0; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
.skyterm-ps-btncol { display: flex; flex-direction: column; gap: 6px; flex: none; }
.skyterm-ps-batchgrid { display: flex; gap: 10px; align-items: flex-start; }
.skyterm-ps-batchtable { flex: 1; max-height: 210px; }
.skyterm-ps-batchform { display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; }
.skyterm-ps-daycheck { display: inline-flex; align-items: center; gap: 5px; font-size: 12px; color: var(--dsw-alias-label-primary); cursor: pointer; }
.skyterm-ps-coltable { max-height: 330px; }
.skyterm-ps-coltable td { padding: 2px 4px; }
.skyterm-ps-cellinput {
  width: 100%; min-width: 70px; border: 1px solid transparent; background: transparent; color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 12px; line-height: 18px; padding: 2px 4px; border-radius: 4px; outline: none;
}
.skyterm-ps-cellinput:focus { border-color: var(--dsw-alias-border-selected); background: var(--dsw-alias-bg-base); }
.skyterm-ps-searchrow { display: flex; gap: 8px; align-items: center; max-width: 360px; }
@media (max-width: 720px) {
  .skyterm-ps-tree { width: 150px; }
  .skyterm-ps-keyinputs { grid-template-columns: 1fr; }
  .skyterm-ps-keyform { flex-direction: column; align-items: stretch; }
  .skyterm-ps-btncol { flex-direction: row; flex-wrap: wrap; }
}

/* 参数设置：字体/颜色页与 Session 层级 */
.skyterm-ps-treeitem[data-depth='3'] { padding-left: 46px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.skyterm-ps-fontlabel { font-size: 12px; color: var(--dsw-alias-label-secondary); margin-bottom: 6px; }
.skyterm-ps-fontpreview {
  max-width: 480px; padding: 10px 12px; border-radius: 4px; overflow-x: auto; white-space: pre;
  font-family: 'SF Mono', Menlo, Consolas, monospace; line-height: 1.5; border: 1px solid rgba(255, 255, 255, 0.12);
}
.skyterm-ps-fonteditor {
  display: flex; align-items: flex-end; gap: 8px; flex-wrap: wrap; margin: 10px 0 0; padding: 10px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-layer-1);
}
.skyterm-ps-fontbuttons { margin-top: 10px; position: relative; }
.skyterm-ps-fontmeta { margin-top: 8px; font-size: 11.5px; line-height: 17px; color: var(--dsw-alias-label-tertiary); }
.skyterm-hidden-colorinput { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; border: 0; padding: 0; }

/* ============ 自助培训（帮助中心） ============ */
.skyterm-selfhelp-modal .skyterm-modal-body { padding: 0; }
.skyterm-sh { display: flex; flex-direction: column; height: 560px; max-height: calc(86vh - 100px); min-height: 0; }
.skyterm-sh-toolbar {
  display: flex; align-items: center; gap: 6px; padding: 6px 10px; flex-wrap: wrap;
  border-bottom: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1);
}
.skyterm-sh-tool {
  display: inline-flex; flex-direction: column; align-items: center; gap: 2px;
  border: none; background: transparent; color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 11px; line-height: 16px; padding: 4px 8px; border-radius: 6px; cursor: pointer; min-width: 46px;
}
.skyterm-sh-tool:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-sh-tool:disabled { opacity: 0.38; cursor: not-allowed; }
.skyterm-sh-toolbar-note { margin-left: auto; font-size: 11px; color: var(--dsw-alias-label-tertiary); }
.skyterm-sh-body { display: flex; flex: 1; min-height: 0; }
.skyterm-sh-side {
  width: 212px; flex: none; display: flex; flex-direction: column; min-height: 0;
  border-right: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1);
}
.skyterm-sh-tabs { display: flex; gap: 2px; padding: 6px 6px 0; border-bottom: 1px solid var(--dsw-alias-border-l2); }
.skyterm-sh-tabs button {
  border: 1px solid transparent; border-bottom: none; background: transparent; padding: 4px 10px;
  font: inherit; font-size: 12px; color: var(--dsw-alias-label-secondary); border-radius: 5px 5px 0 0; cursor: pointer;
}
.skyterm-sh-tabs button[data-active='true'] {
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l2); font-weight: 600;
}
.skyterm-sh-list { flex: 1; overflow-y: auto; padding: 6px 4px; display: flex; flex-direction: column; gap: 1px; }
.skyterm-sh-topic {
  display: flex; align-items: center; gap: 6px; text-align: left; border: none; background: transparent;
  padding: 4px 6px; border-radius: 5px; color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer;
}
.skyterm-sh-topic:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-sh-topic[data-active='true'] { background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent); }
.skyterm-sh-q {
  display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; flex: none;
  border-radius: 3px; background: var(--dsw-alias-state-business-primary); color: #ffffff; font-size: 10px; font-weight: 700;
}
.skyterm-sh-main { flex: 1; min-width: 0; overflow-y: auto; padding: 16px 24px 22px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); line-height: 1.65; }
.skyterm-sh-title { margin: 0 0 10px; font-size: 1.15em; font-weight: 700; color: var(--dsw-alias-label-primary); }
.skyterm-sh-para { margin: 0 0 10px; color: var(--dsw-alias-label-primary); }
.skyterm-sh-rows { margin: 0; padding-left: 24px; display: flex; flex-direction: column; gap: 6px; }
.skyterm-sh-rows li { padding-left: 2px; }
.skyterm-sh-rowlabel { margin-right: 8px; }
.skyterm-sh-code {
  display: inline-block; padding: 1px 6px; border-radius: 2px; background: #0f3d1f; color: #7ee787;
  font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 0.92em; font-weight: 600; line-height: 1.45;
}
.skyterm-sh-pairs { display: flex; flex-direction: column; gap: 5px; margin-top: 4px; }
.skyterm-sh-pair { display: flex; align-items: baseline; gap: 12px; font-size: 0.95em; }
.skyterm-sh-pairleft { min-width: 150px; }
.skyterm-sh-return { display: flex; justify-content: flex-end; margin-top: 18px; }
.skyterm-sh-link {
  border: none; background: transparent; color: var(--dsw-alias-state-business-primary);
  font: inherit; font-size: 0.95em; cursor: pointer; padding: 4px 6px; border-radius: 4px;
}
.skyterm-sh-link:hover { text-decoration: underline; }
.skyterm-sh-toc { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 6px; }
.skyterm-sh-tocitem {
  display: flex; align-items: center; gap: 6px; text-align: left; border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 0.92em; padding: 6px 8px; cursor: pointer;
}
.skyterm-sh-tocitem:hover { background: var(--dsw-alias-interactive-bg-hover); }

.skyterm-ps-fontpage { gap: 8px; }
.skyterm-ps-fontpage .skyterm-ps-form { gap: 6px; }
.skyterm-ps-fontpage .skyterm-ps-field { gap: 3px; }
.skyterm-ps-fontpage .skyterm-input, .skyterm-ps-fontpage .skyterm-select { height: 28px; line-height: 26px; font-size: 12px; }
.skyterm-ps-fontpage .skyterm-ps-fieldset { padding: 6px 12px 10px; }
.skyterm-ps-fontpage .skyterm-ps-inlinechecks { gap: 4px 16px; margin: 0; }
.skyterm-ps-fontpage .skyterm-check { font-size: 12px; }
.skyterm-ps-fontpage .skyterm-ps-heading { font-size: 12.5px; }
.skyterm-ps-fontpage .skyterm-ps-fontpreview { padding: 7px 10px; line-height: 1.35; font-size: 12px !important; }
.skyterm-ps-fontpage .skyterm-ps-fontbuttons { margin-top: 8px; }
.skyterm-ps-fontpage .skyterm-ps-fontmeta { margin-top: 6px; }
.skyterm-ps-fontpage .skyterm-btn { height: 28px; font-size: 12px; padding: 0 10px; }

/* 自助培训：日常工作流程 */
.skyterm-sh-group {
  padding: 8px 8px 3px; font-size: 11px; font-weight: 600; letter-spacing: 0.4px;
  color: var(--dsw-alias-label-tertiary); user-select: none;
}
.skyterm-sh-workflow-overview { display: flex; flex-direction: column; gap: 3px; max-width: 560px; }
.skyterm-sh-ovitem {
  display: flex; align-items: center; gap: 10px; text-align: left; border: none; background: transparent;
  padding: 6px 8px; border-radius: 7px; font: inherit; font-size: 1em; line-height: 1.5;
  color: var(--dsw-alias-label-primary); cursor: pointer;
}
.skyterm-sh-ovitem:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-sh-ovnum { width: 24px; flex: none; text-align: right; color: var(--dsw-alias-label-tertiary); font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 0.85em; }
.skyterm-sh-workflow { display: flex; flex-direction: column; gap: 1px; }
.skyterm-sh-line { white-space: pre-wrap; word-break: break-word; line-height: 1.75; color: var(--dsw-alias-label-primary); }
.skyterm-sh-line-heading { font-weight: 600; margin-top: 10px; color: var(--dsw-alias-label-primary); }
.skyterm-sh-workflow .skyterm-sh-code {
  display: inline; white-space: pre-wrap; word-break: break-word; padding: 1px 6px; margin: 1px 2px;
  font-weight: 600; line-height: 1.6;
}

/* 自助培训：严格目录 / 日常工作流程单页 / 世界城市表 */
.skyterm-sh-title-center { text-align: center; margin-bottom: 16px; font-size: 1.25em; }
.skyterm-sh-workflow-toc { margin: 10px 0 18px 36px; padding-left: 20px; display: flex; flex-direction: column; gap: 5px; }
.skyterm-sh-workflow-toc li::marker { color: var(--dsw-alias-state-business-primary); }
.skyterm-sh-chapter-link {
  border: none; background: transparent; padding: 0; margin: 0; text-align: left; cursor: pointer;
  font: inherit; font-size: 1em; line-height: 1.6; color: var(--dsw-alias-state-business-primary);
}
.skyterm-sh-chapter-link:hover { text-decoration: underline; }
.skyterm-sh-hr { height: 1px; background: var(--dsw-alias-border-l3); margin: 18px 0 12px; }
.skyterm-sh-chapter { scroll-margin-top: 10px; }
.skyterm-sh-chapter-title { margin: 0 0 8px; font-size: 1.08em; font-weight: 700; color: var(--dsw-alias-label-primary); }
.skyterm-sh-tablewrap {
  overflow: auto; max-height: calc(86vh - 180px); margin-top: 10px;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 6px; background: var(--dsw-alias-bg-base);
}
.skyterm-sh-worldtable { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 11.5px; line-height: 1.5; color: var(--dsw-alias-label-primary); }
.skyterm-sh-worldtable th:nth-child(1) { width: 20%; } .skyterm-sh-worldtable th:nth-child(2) { width: 9%; } .skyterm-sh-worldtable th:nth-child(3) { width: 22%; } .skyterm-sh-worldtable th:nth-child(4) { width: 9%; } .skyterm-sh-worldtable th:nth-child(5) { width: 27%; } .skyterm-sh-worldtable th:nth-child(6) { width: 13%; }
.skyterm-sh-worldtable th {
  position: sticky; top: 0; z-index: 1; padding: 6px 10px; text-align: left; font-weight: 600;
  background: var(--dsw-alias-bg-layer-1); border-bottom: 1px solid var(--dsw-alias-border-l2); white-space: nowrap;
}
.skyterm-sh-worldtable td { padding: 3px 8px; border-bottom: 1px solid var(--dsw-alias-border-l1); white-space: normal; word-break: break-word; vertical-align: top; }
.skyterm-sh-worldtable td:nth-child(2), .skyterm-sh-worldtable td:nth-child(4) { white-space: nowrap; }
.skyterm-sh-worldtable tbody tr:nth-child(even) { background: color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent); }
.skyterm-sh-worldtable tbody tr:hover { background: var(--dsw-alias-interactive-bg-hover); }
.skyterm-sh-tdcode { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-weight: 600; }

/* 自助培训：航空公司联系方式（按航司 + 办事处结构化） */
.skyterm-contacts { display: flex; flex-direction: column; gap: 12px; margin-top: 12px; }
.skyterm-contact-search { position: sticky; top: 0; z-index: 5; display: flex; gap: 10px; align-items: center; flex-wrap: wrap; padding: 6px 0 8px; background: var(--dsw-alias-bg-base); }
.skyterm-contact-search .skyterm-input { flex: 1; min-width: 220px; }
.skyterm-contact-summary { font-size: 11.5px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; }
.skyterm-contact-card { border: 1px solid var(--dsw-alias-border-l2); border-radius: 10px; overflow: hidden; background: var(--dsw-alias-bg-base); }
.skyterm-contact-head { display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: var(--dsw-alias-bg-layer-1); border-bottom: 1px solid var(--dsw-alias-border-l2); }
.skyterm-contact-code { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 11.5px; font-weight: 700; padding: 2px 7px; border-radius: 5px; background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent); color: var(--dsw-alias-state-business-primary); }
.skyterm-contact-name { margin: 0; font-size: 13.5px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-contact-count { margin-left: auto; font-size: 11px; color: var(--dsw-alias-label-tertiary); }
.skyterm-contact-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; padding: 10px 12px 12px; }
.skyterm-contact-block { border: 1px solid var(--dsw-alias-border-l2); border-left: 3px solid var(--dsw-alias-state-business-primary); border-radius: 7px; padding: 8px 10px; background: var(--dsw-alias-bg-layer-1); min-width: 0; }
.skyterm-contact-office { font-size: 12.5px; font-weight: 600; color: var(--dsw-alias-label-primary); margin-bottom: 4px; }
.skyterm-contact-line { font-size: 12px; line-height: 1.6; color: var(--dsw-alias-label-secondary); white-space: pre-wrap; word-break: break-word; }

/* ============ 登录对话框（eTerm 风格：离线登录 / 在线登录） ============ */
.skyterm-login-mode { margin-bottom: 12px; }
.skyterm-login-body { display: flex; gap: 16px; align-items: flex-start; }
.skyterm-login-globe { flex: none; width: 80px; display: flex; justify-content: center; padding-top: 4px; }
.skyterm-login-fields { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; }
.skyterm-login-row { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--dsw-alias-label-primary); }
.skyterm-login-row > span { width: 74px; flex: none; white-space: nowrap; }
.skyterm-login-row .skyterm-input { flex: 1; min-width: 0; height: 32px; }
.skyterm-login-remember { align-self: flex-end; }
.skyterm-login-offline { display: flex; flex-direction: column; gap: 6px; }
.skyterm-login-offline-title { font-size: 14px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-login .skyterm-card-desc { margin-top: 4px; }

/* SkyTerm 设置页：基础设置 / eTerm 参数设置 内嵌整合与校验 */
.skyterm-settings-tabs { display: inline-flex; align-self: flex-start; gap: 2px; padding: 2px; border-radius: 9px; background: var(--dsw-alias-bg-module-platform); border: 1px solid var(--dsw-alias-border-l1); margin: 2px 0 4px; }
.skyterm-ps-embedded { display: flex; flex-direction: column; gap: 10px; width: 100%; min-width: 0; border: 1px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2)); border-radius: var(--dsw-radius-md, 12px); overflow: hidden; background: var(--dsw-alias-bg-base); }
.skyterm-ps-embedded .skyterm-ps-layout { height: auto; max-height: none; min-height: 500px; }
.skyterm-ps-embedded .skyterm-ps-content { max-height: 70vh; }
.skyterm-ps-embedded-foot { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; padding: 10px 14px; border-top: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-base); }
.skyterm-ps-errors { margin: 10px 12px 0; padding: 8px 10px; border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent); border-radius: 8px; color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent); }
.skyterm-ps-errors ul { margin: 4px 0 0; padding-left: 18px; }
@media (max-width: 720px) {
  .skyterm-ps-embedded .skyterm-ps-layout { flex-direction: column; }
  .skyterm-ps-embedded .skyterm-ps-tree { width: 100%; max-height: 180px; border-right: none; border-bottom: 1px solid var(--dsw-alias-border-l2); }
  .skyterm-ps-embedded-foot { justify-content: flex-start; }
}

/* ============ SkyTerm 设置中心（固定网格 · 与 DSH 设置卡片同风格） ============ */
.skyterm-set-page {
  display: flex; flex-direction: column; gap: 14px;
  width: 100%; min-width: 0; max-width: 860px; margin: 0 auto; padding: 0;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
  font-size: 13px; line-height: 20px;
  box-sizing: border-box;
}
.skyterm-set-page *, .skyterm-set-page *::before, .skyterm-set-page *::after { box-sizing: border-box; }
.skyterm-set-page-dialog { padding: 18px 20px 22px; max-height: 74vh; overflow-y: auto; overflow-x: clip; }
.skyterm-set-head .skyterm-page-title { margin: 0; }
.skyterm-set-head .skyterm-page-desc { margin: 4px 0 0; }

/* 顶部分组标签 */
.skyterm-set-tabs {
  display: flex; gap: 3px; flex-wrap: wrap; align-self: flex-start; max-width: 100%;
  padding: 3px; border-radius: 10px; border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-module-platform);
}
.skyterm-set-tab {
  display: inline-flex; align-items: center; gap: 6px; flex: none;
  height: 30px; padding: 0 12px; border: none; border-radius: 7px; cursor: pointer;
  background: transparent; color: var(--dsw-alias-label-secondary, #57606a);
  font-family: inherit; font-size: 12.5px; line-height: 18px; white-space: nowrap;
}
.skyterm-set-tab:hover { color: var(--dsw-alias-label-primary, #1f2328); background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); }
.skyterm-set-tab[data-active='true'] { background: var(--dsw-alias-bg-base, #ffffff); color: var(--dsw-alias-label-primary, #1f2328); font-weight: 600; box-shadow: 0 1px 2px rgba(0,0,0,.08); }
.skyterm-set-badge { display: inline-flex; align-items: center; justify-content: center; min-width: 16px; height: 16px; padding: 0 4px; border-radius: 8px; background: var(--dsw-alias-state-error-primary); color: #fff; font-size: 10px; line-height: 16px; font-weight: 700; }

/* 卡片 */
.skyterm-set-body { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.skyterm-set-card {
  border: 1px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l2));
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-1));
  padding: 16px; display: flex; flex-direction: column; gap: 12px; min-width: 0;
}
.skyterm-set-cardhead { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.skyterm-set-cardhead > div { min-width: 0; flex: 1 1 200px; }
.skyterm-set-cardtitle { margin: 0; font-size: 13.5px; line-height: 20px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.skyterm-set-carddesc { margin: 3px 0 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }

/* 表单网格：固定 2 列，窄容器再降为 1 列 */
.skyterm-set-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px; align-items: end; min-width: 0; }
.skyterm-set-grid-user { display: grid; grid-template-columns: minmax(0, 1fr) 104px; gap: 12px 16px; align-items: end; min-width: 0; }
.skyterm-set-grid-proxy { grid-template-columns: 128px minmax(0, 1fr) 92px; }
.skyterm-set-stack { display: flex; flex-direction: column; gap: 10px; align-items: stretch; min-width: 0; }
.skyterm-set-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; margin: 0; }
.skyterm-set-field-full { grid-column: 1 / -1; }
.skyterm-set-field-narrow { width: 100%; max-width: 200px; flex: none; }
.skyterm-set-stack > .skyterm-set-field-narrow { width: 200px; max-width: 100%; align-self: flex-start; }
.skyterm-set-field > .skyterm-input,
.skyterm-set-field > .skyterm-select {
  display: block; width: 100%; min-width: 0; max-width: 100%; flex: none; margin: 0;
  height: 32px; font-size: 13px; line-height: 30px;
}
.skyterm-set-field > .skyterm-input[type='number'] { text-align: left; }
.skyterm-set-field .skyterm-field-label { display: block; min-height: 18px; }
.skyterm-set-rowcheck { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.skyterm-set-check { flex-wrap: wrap; row-gap: 3px; }
.skyterm-set-checks { display: flex; flex-direction: column; gap: 8px; }
.skyterm-set-checkhint { flex-basis: 100%; margin-left: 23px; }
.skyterm-set-hint { margin: 0; font-size: 11.5px; line-height: 17px; color: var(--dsw-alias-label-tertiary); }

/* 系统类型单选行 */
.skyterm-set-radio-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px; min-height: 22px; padding: 2px 0; }
.skyterm-set-radio-row > .skyterm-field-label { flex: none; min-height: 0; }
.skyterm-radio-group { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 18px; }
.skyterm-radio { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-primary, #1f2328); }
.skyterm-radio input[type='radio'] { width: 15px; height: 15px; margin: 0; flex: none; accent-color: #1f6feb; cursor: pointer; }
.skyterm-login-system { margin-top: 2px; }
.skyterm-login-system-label { font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-primary, #1f2328); }

/* 颜色输入 */
.skyterm-set-color { display: flex; align-items: center; gap: 6px; min-width: 0; height: 32px; }
.skyterm-set-color input[type='color'] { width: 32px; height: 32px; flex: none; margin: 0; padding: 2px; border: 1px solid var(--dsw-alias-border-l2, #d0d7de); border-radius: 8px; background: var(--dsw-alias-bg-base, #fff); cursor: pointer; }
.skyterm-set-color .skyterm-input { flex: 1 1 auto; width: auto; min-width: 0; height: 32px; margin: 0; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 12px; }
.skyterm-set-preview { padding: 10px 12px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-l2, #d0d7de); line-height: 1.5; overflow-x: auto; white-space: pre; }
[data-disabled='true'] { opacity: .55; }
.skyterm-set-pill { flex: none; padding: 2px 9px; border-radius: 10px; border: 1px solid var(--dsw-alias-border-l2, #d0d7de); font-size: 11.5px; line-height: 17px; color: var(--dsw-alias-label-secondary, #57606a); white-space: nowrap; }
.skyterm-set-pill[data-on='true'] { border-color: var(--dsw-alias-state-business-primary, #1f6feb); color: var(--dsw-alias-state-business-primary, #1f6feb); }
.skyterm-set-inline { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.skyterm-set-inlinehint { flex: none; }

/* 键盘映射表 */
.skyterm-set-table { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.skyterm-set-tr { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.25fr) 124px; gap: 10px; align-items: center; min-width: 0; }
.skyterm-set-th { font-size: 11.5px; font-weight: 600; color: var(--dsw-alias-label-secondary); }
.skyterm-set-tr[data-invalid='true'] .skyterm-set-keyinput { border-color: var(--dsw-alias-state-error-primary, #cf222e); }
.skyterm-set-code { font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 11px; line-height: 17px; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.skyterm-set-td-desc { font-size: 12.5px; line-height: 19px; color: var(--dsw-alias-label-primary); overflow-wrap: anywhere; }
.skyterm-set-keyinput { width: 100%; min-width: 0; height: 32px; margin: 0; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 12px; }

/* 批处理：每项两行——首行 快捷键 / 名称 / 操作，次行 指令内容占满整行 */
.skyterm-set-batchlist { display: flex; flex-direction: column; gap: 8px; }
.skyterm-set-batchrow { display: grid; grid-template-columns: 104px minmax(0, 1fr) auto; gap: 8px; align-items: center; padding: 10px; border: 1px solid var(--dsw-alias-border-l2, #d0d7de); border-radius: 10px; background: var(--dsw-alias-bg-base, #fff); min-width: 0; }
.skyterm-set-batchrow[data-invalid='true'] { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 55%, var(--dsw-alias-border-l2)); }
.skyterm-set-batchkey { grid-column: 1; grid-row: 1; width: 100%; min-width: 0; height: 32px; margin: 0; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 12px; }
.skyterm-set-batchname { grid-column: 2; grid-row: 1; width: 100%; min-width: 0; height: 32px; margin: 0; }
.skyterm-set-batchcontent { grid-column: 1 / -1; grid-row: 2; width: 100%; min-width: 0; height: 32px; margin: 0; font-family: var(--ds-font-family-code, 'SF Mono', Menlo, monospace); font-size: 12px; }
.skyterm-set-batchactions { grid-column: 3; grid-row: 1; display: inline-flex; gap: 6px; flex: none; justify-self: end; }

/* 校验错误 */
.skyterm-set-errors { padding: 10px 12px; border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 38%, transparent); border-radius: 9px; background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent); color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
.skyterm-set-errors ul { margin: 6px 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 2px; }
.skyterm-set-errorlink { padding: 0; border: none; background: transparent; color: inherit; text-decoration: underline; cursor: pointer; font: inherit; }

/* 页脚：正常文档流，绝不覆盖卡片内容 */
.skyterm-set-footer { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; padding: 12px 2px 4px; border-top: 1px solid var(--dsw-alias-border-l2, #d0d7de); background: transparent; position: static; }
.skyterm-set-status { margin-right: auto; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary, #8c959f); }
.skyterm-set-footer .skyterm-btn-primary { min-width: 108px; }

@media (max-width: 640px) {
  .skyterm-set-page { padding-left: 4px; padding-right: 4px; }
  .skyterm-set-page-dialog { padding: 14px 12px 18px; }
  .skyterm-set-grid-user { grid-template-columns: minmax(0, 1fr) 92px; gap: 12px 12px; }
  .skyterm-set-grid-proxy { grid-template-columns: minmax(0, 1fr) 92px; }
  .skyterm-set-grid-proxy > .skyterm-set-field:nth-child(2) { grid-column: 1 / -1; grid-row: 1; }
  .skyterm-set-tr { grid-template-columns: minmax(0, 1fr) 116px; }
  .skyterm-set-tr .skyterm-set-code { grid-column: 1 / -1; }
  .skyterm-set-tr.skyterm-set-th { display: none; }
  .skyterm-set-batchrow { grid-template-columns: 104px minmax(0, 1fr); }
  .skyterm-set-batchkey { grid-column: 1; grid-row: 1; }
  .skyterm-set-batchname { grid-column: 2; grid-row: 1; }
  .skyterm-set-batchcontent { grid-column: 1 / -1; grid-row: 2; }
  .skyterm-set-batchactions { grid-column: 1 / -1; grid-row: 3; justify-self: start; }
  .skyterm-set-status { flex-basis: 100%; margin-right: 0; }
}
@media (max-width: 420px) {
  .skyterm-set-grid { grid-template-columns: minmax(0, 1fr); }
  .skyterm-set-grid-user { grid-template-columns: minmax(0, 1fr); }
}
`
