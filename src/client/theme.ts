/**
 * 皮肤系统：内置主题 + 跟随 DSH / 系统联动。
 *
 * - follow-dsh：读取 DSH design token 的真实计算值（body 上定义），
 *   背景用「代码块」表面色（--dsw-alias-markdown-code-block），浅色 / 深色自动适配；
 * - follow-system：用 prefers-color-scheme 判断系统明暗，不依赖 DSH 偏好；
 * - 其余为固定 ETERM 黑屏皮肤。
 */

import type { SkyTermTheme, SkinMode } from '../types.ts'

const ANSI_DARK: readonly string[] = ['#484f58', '#ff7b72', '#3fb950', '#d29922', '#58a6ff', '#bc8cff', '#39c5cf', '#b1bac4']
const ANSI_LIGHT: readonly string[] = ['#1f2328', '#cf222e', '#1a7f37', '#9a6700', '#0969da', '#8250df', '#1b7c83', '#6e7781']

export const BUILTIN_THEMES: Readonly<Record<SkinMode, SkyTermTheme>> = {
  'eterm-light': {
    id: 'eterm-light', name: 'eTerm 白（白框黑屏）', background: '#000000', foreground: '#e2e2e2', cursor: '#ffffff', selection: '#264f78',
    ansi: ['#000000', '#cd3131', '#0dbc79', '#e5e510', '#2472c8', '#bc3fbc', '#11a8cd', '#e5e5e5'],
  },
  'claude-dark': {
    id: 'claude-dark', name: 'Claude 黑', background: '#181715', foreground: '#ece8df', cursor: '#e08b5f', selection: '#3b352d',
    ansi: ['#2a2822', '#e08a7a', '#8fbf8a', '#e0b15a', '#7fa6d9', '#c79ad6', '#7fc4c0', '#d8d3c8'],
  },
  'follow-dsh': {
    id: 'follow-dsh', name: '跟随 DSH', background: '#f6f8fa', foreground: '#1f2328', cursor: '#4d6bfe', selection: '#4d6bfe',
    ansi: ANSI_LIGHT,
  },
  'follow-system': {
    id: 'follow-system', name: '跟随系统', background: '#000000', foreground: '#cccccc', cursor: '#ffffff', selection: '#264f78',
    ansi: ['#000000', '#cd0000', '#00cd00', '#cdcd00', '#0000ee', '#cd00cd', '#00cdcd', '#e5e5e5'],
  },
  'classic-green': {
    id: 'classic-green', name: '经典绿', background: '#001400', foreground: '#33ff33', cursor: '#33ff33', selection: '#003d00',
    ansi: ['#001400', '#00aa00', '#33ff33', '#aaffaa', '#00e05c', '#55ff55', '#00ffd0', '#d0ffd0'],
  },
  amber: {
    id: 'amber', name: '琥珀', background: '#1a0f00', foreground: '#ffb000', cursor: '#ffb000', selection: '#3d2500',
    ansi: ['#1a0f00', '#cc5500', '#ffb000', '#ffd080', '#ffa000', '#ff8c00', '#ffc040', '#fff0d0'],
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

/** 读取 DSH token 的实际计算颜色（token 定义在 body 上）。 */
function readCssVar(name: string, fallback: string): string {
  if (typeof document === 'undefined') return fallback
  const value = getComputedStyle(document.body).getPropertyValue(name).trim()
  return value.length > 0 ? value : fallback
}

function systemScheme(): 'light' | 'dark' {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** 把联动策略解析为具体终端主题。 */
export function resolveTheme(mode: SkinMode, scheme: 'light' | 'dark'): SkyTermTheme {
  if (mode === 'follow-dsh') {
    const dark = scheme === 'dark'
    const background = readCssVar('--dsw-alias-markdown-code-block', dark ? '#1b1b1c' : '#f6f8fa')
    const foreground = readCssVar('--dsw-alias-label-primary', dark ? '#f7f8fa' : '#1f2328')
    const accent = readCssVar('--dsw-alias-brand-primary', dark ? '#f7f8fa' : '#1f2328')
    const selection = readCssVar('--dsw-alias-button-info-fill', '#4d6bfe')
    return {
      id: 'follow-dsh',
      name: '跟随 DSH',
      background,
      foreground,
      cursor: accent,
      selection,
      ansi: dark ? ANSI_DARK : ANSI_LIGHT,
    }
  }
  if (mode === 'follow-system') {
    const dark = systemScheme() === 'dark'
    return {
      id: 'follow-system',
      name: '跟随系统',
      background: dark ? '#0c0c0d' : '#ffffff',
      foreground: dark ? '#e6e6e6' : '#1f2328',
      cursor: dark ? '#ffffff' : '#1f2328',
      selection: '#4d6bfe',
      ansi: dark ? ANSI_DARK : ANSI_LIGHT,
    }
  }
  return BUILTIN_THEMES[mode]
}

/** 转成 xterm.js theme 对象。 */
export function toXtermTheme(theme: SkyTermTheme): Record<string, string> {
  const result: Record<string, string> = {
    background: theme.background,
    foreground: theme.foreground,
    cursor: theme.cursor,
    cursorAccent: theme.background,
    selectionBackground: theme.selection,
  }
  theme.ansi.forEach((color, index) => { result[`ansi${index}`] = color })
  return result
}
