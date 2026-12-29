/**
 * eTerm 风格图标工具栏（可被「查看 → 工具栏」整体隐藏）。
 */

import type { ReactElement } from 'react'
import { Icon, type IconName } from './icons.tsx'

export type ToolbarAction =
  | 'new' | 'print' | 'connect' | 'disconnect' | 'copy' | 'paste'
  | 'calculator' | 'notepad' | 'calendar' | 'settings' | 'log' | 'help'

export interface ToolbarProps {
  readonly connected: boolean
  readonly hasSession: boolean
  readonly onAction: (action: ToolbarAction) => void
}

interface ToolbarItem {
  readonly action: ToolbarAction
  readonly icon: IconName
  readonly label: string
  readonly shortcut?: string
  readonly dividerBefore?: boolean
}

const ITEMS: readonly ToolbarItem[] = [
  { action: 'new', icon: 'new', label: '新建窗口', shortcut: 'Ctrl+N' },
  { action: 'print', icon: 'print', label: '打印当前屏幕', shortcut: 'Ctrl+P' },
  { action: 'copy', icon: 'copy', label: '复制（选中文本或指令输入）', shortcut: 'Ctrl+C', dividerBefore: true },
  { action: 'paste', icon: 'paste', label: '粘贴到指令输入', shortcut: 'Ctrl+V' },
  { action: 'connect', icon: 'connect', label: '连接通信服务器' },
  { action: 'disconnect', icon: 'disconnect', label: '断开连接', dividerBefore: true },
  { action: 'calculator', icon: 'calculator', label: '计算器', dividerBefore: true },
  { action: 'notepad', icon: 'notepad', label: '记事本' },
  { action: 'calendar', icon: 'calendar', label: '日历' },
  { action: 'log', icon: 'log', label: 'Log 窗口', dividerBefore: true },
  { action: 'settings', icon: 'settings', label: '终端设置' },
  { action: 'help', icon: 'help', label: '帮助主题' },
]

export function Toolbar({ connected, hasSession, onAction }: ToolbarProps): ReactElement {
  return (
    <div className="skyterm-toolbar" role="toolbar" aria-label="SkyTerm 工具栏">
      {ITEMS.map((item) => {
        const disabled =
          (item.action === 'disconnect' && !connected) ||
          (item.action === 'print' && !hasSession) ||
          (item.action === 'copy' && !hasSession)
        return (
          <span key={item.action} className="skyterm-toolbar-cell">
            {item.dividerBefore ? <span className="skyterm-toolbar-sep" aria-hidden="true" /> : null}
            <button
              type="button"
              className="skyterm-iconbtn"
              title={item.shortcut ? `${item.label} (${item.shortcut})` : item.label}
              aria-label={item.label}
              disabled={disabled}
              onClick={() => onAction(item.action)}
            >
              <Icon name={item.icon} size={16} />
            </button>
          </span>
        )
      })}
    </div>
  )
}
