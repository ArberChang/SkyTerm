/**
 * 皮肤系统：内置主题 + 跟随 DSH/系统联动（design.md §7）。
 *
 * 联动策略：`follow-dsh` 读 DSH 主题（ThemeRuntime 的 active.colorScheme），
 * `follow-system` 读系统 prefers-color-scheme，其余为指定主题。
 */

import type { SkyTermTheme, SkinMode } from '../types.ts'

export const BUILTIN_THEMES: Readonly<Record<SkinMode, SkyTermTheme>> = {
  'follow-dsh': {
    id: 'follow-dsh', name: '跟随 DSH', background: '#0d1117', foreground: '#e6edf3', cursor: '#2f81f7', selection: '#1f6feb',
    ansi: ['#21262d', '#f85149', '#3fb950', '#d29922', '#58a6ff', '#bc8cff', '#39c5cf', '#c9d1d9'],
  },
  'follow-system': {
    id: 'follow-system', name: '跟随系统', background: '#000000', foreground: '#cccccc', cursor: '#ffffff', selection: '#264f78',
    ansi: ['#000000', '#cd0000', '#00cd00', '#cdcd00', '#0000ee', '#cd00cd', '#00cdcd', '#e5e5e5'],
  },
  'classic-green': {
    id: 'classic-green', name: '经典绿', background: '#001400', foreground: '#33ff33', cursor: '#33ff33', selection: '#003d00',
    ansi: ['#001400', '#00aa00', '#33ff33', '#aaffaa', '#00e05c', '#55ff55', '#00ffd0', '#d0ffd0'],
    fontFamily: '"JetBrains Mono", "SFMono-Regular", Menlo, monospace',
  },
  amber: {
    id: 'amber', name: '琥珀', background: '#1a0f00', foreground: '#ffb000', cursor: '#ffb000', selection: '#3d2500',
    ansi: ['#1a0f00', '#cc5500', '#ffb000', '#ffd080', '#ffa000', '#ff8c00', '#ffc040', '#fff0d0'],
    fontFamily: '"JetBrains Mono", "SFMono-Regular", Menlo, monospace',
  },
  paper: {
    id: 'paper', name: '白底', background: '#fdfdf6', foreground: '#1a1a1a', cursor: '#1a1a1a', selection: '#cfe3ff',
    ansi: ['#fdfdf6', '#c0392b', '#27ae60', '#e67e22', '#2980b9', '#8e44ad', '#16a085', '#34495e'],
  },
  'high-contrast': {
    id: 'high-contrast', name: '高对比', background: '#000000', foreground: '#ffffff', cursor: '#ffff00', selection: '#0040ff',
    ansi: ['#000000', '#ff0000', '#00ff00', '#ffff00', '#0000ff', '#ff00ff', '#00ffff', '#ffffff'],
  },
  midnight: {
    id: 'midnight', name: '深蓝', background: '#0a0e27', foreground: '#c8d0ff', cursor: '#7c9cff', selection: '#27336b',
    ansi: ['#0a0e27', '#ff6b6b', '#6bff8a', '#ffd86b', '#7c9cff', '#c08cff', '#6bfff0', '#e0e5ff'],
  },
}

/** 读取 DSH design token 的实际颜色值（用于终端皮肤联动）。 */
function readCssVar(name: string, fallback: string): string {
  if (typeof document === 'undefined') return fallback
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return value.length > 0 ? value : fallback
}

/** 把联动策略解析为具体主题（深色/浅色由调用方给出）。 */
export function resolveTheme(mode: SkinMode, scheme: 'light' | 'dark'): SkyTermTheme {
  if (mode === 'follow-dsh') {
    // 真正跟随 DSH：读 design token 的实际颜色。
    const background = readCssVar('--dsw-alias-bg-base', scheme === 'dark' ? '#0d1117' : '#fdfdf6')
    const foreground = readCssVar('--dsw-alias-label-primary', scheme === 'dark' ? '#e6edf3' : '#1a1a1a')
    const accent = readCssVar('--dsw-alias-brand-primary', '#2f81f7')
    return {
      id: 'follow-dsh', name: '跟随 DSH',
      background, foreground, cursor: accent, selection: accent,
      ansi: ['#21262d', '#f85149', '#3fb950', '#d29922', '#58a6ff', '#bc8cff', '#39c5cf', '#c9d1d9'],
    }
  }
  if (mode === 'follow-system') {
    return scheme === 'dark' ? BUILTIN_THEMES['follow-system'] : BUILTIN_THEMES.paper
  }
  return BUILTIN_THEMES[mode]
}

/** 转成 xterm.js theme 对象。 */
export function toXtermTheme(theme: SkyTermTheme): Record<string, string> {
  return {
    background: theme.background,
    foreground: theme.foreground,
    cursor: theme.cursor,
    cursorAccent: theme.background,
    selectionBackground: theme.selection,
    ...Object.fromEntries(theme.ansi.map((c, i) => [`ansi${i}`, c])),
  }
}
