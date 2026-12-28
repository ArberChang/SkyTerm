/** SkyTerm 全局样式（skyterm- 前缀，避免与 DSH 冲突）。以字符串常量导出，构建时内联。 */

export const SKYTERM_CSS = `
.skyterm-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--skyterm-bg, #0d1117);
  color: var(--skyterm-fg, #e6edf3);
}

.skyterm-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid rgba(128, 128, 128, 0.25);
}

.skyterm-select,
.skyterm-input,
.skyterm-input-narrow {
  background: #161b22;
  color: inherit;
  border: 1px solid #30363d;
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 13px;
}

.skyterm-input { flex: 1; min-width: 120px; }
.skyterm-input-narrow { width: 80px; }
.skyterm-spacer { flex: 1; }

.skyterm-btn {
  background: #21262d;
  color: inherit;
  border: 1px solid #30363d;
  border-radius: 6px;
  padding: 4px 12px;
  font-size: 13px;
  cursor: pointer;
}
.skyterm-btn:hover { border-color: #58a6ff; }
.skyterm-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.skyterm-status {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 999px;
  background: #21262d;
  white-space: nowrap;
}
.skyterm-status[data-status='connected'] { background: #1a7f37; color: #ffffff; }
.skyterm-status[data-status='error'] { background: #b62324; color: #ffffff; }
.skyterm-status[data-status='reconnecting'],
.skyterm-status[data-status='connecting'] { background: #9e6a03; color: #ffffff; }

.skyterm-canvas { flex: 1; min-height: 0; padding: 8px; }

.skyterm-commandbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-top: 1px solid rgba(128, 128, 128, 0.25);
}

.skyterm-commandinput {
  flex: 1;
  background: #161b22;
  color: inherit;
  border: 1px solid #30363d;
  border-radius: 6px;
  padding: 8px 12px;
  font-family: 'JetBrains Mono', 'SFMono-Regular', Menlo, monospace;
  font-size: 14px;
}

.skyterm-danger { color: #f85149; font-size: 12px; white-space: nowrap; }
.skyterm-hint { padding: 4px 12px 8px; font-size: 12px; color: #8b949e; }

.skyterm-settings { display: flex; flex-direction: column; gap: 12px; padding: 16px; }
.skyterm-settings-title { margin: 0; font-size: 14px; font-weight: 600; }
.skyterm-serverrow { display: flex; gap: 8px; align-items: center; }
.skyterm-fieldgroup { display: flex; gap: 16px; flex-wrap: wrap; }
.skyterm-field { display: flex; align-items: center; gap: 8px; font-size: 13px; }
`
