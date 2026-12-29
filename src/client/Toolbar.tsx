/**
 * eTerm 3 风格工具栏：完整复刻截图中的 23 个按钮（顺序一致）。
 *
 * 建立 / 断开 / 设置系统参数 / 批处理设定 / 当前屏幕字体颜色 / 封口回调 / Set SOE / Set TabStop /
 * XMIT / 剪切 / 复制 / 粘贴 / 打印 / 发送电子邮件 / 记事本 / 计算器 / 日历 /
 * 酒店预订辅助系统 / 新建窗口 / 帮助中心 / 低成本航空公司 / 政府采购 / 3in1 printer
 */

import type { ReactElement } from 'react'
import { Icon, type IconName } from './icons.tsx'

export type ToolbarAction =
  | 'build' | 'disconnect' | 'sysparams' | 'batch' | 'fontcolor' | 'seal' | 'soe' | 'tabstop' | 'xmit'
  | 'cut' | 'copy' | 'paste' | 'print' | 'email' | 'notepad' | 'calc' | 'calendar'
  | 'hotel' | 'newwindow' | 'help' | 'lcc' | 'gp' | 'printer3in1'

export interface ToolbarProps {
  readonly connected: boolean
  readonly hasSession: boolean
  readonly onAction: (action: ToolbarAction) => void
}

interface ToolbarItem {
  readonly action: ToolbarAction
  readonly icon: IconName
  readonly label: string
  readonly dividerBefore?: boolean
}

const ITEMS: readonly ToolbarItem[] = [
  { action: 'build', icon: 'build', label: '建立' },
  { action: 'disconnect', icon: 'disconnect', label: '断开' },
  { action: 'sysparams', icon: 'sysparams', label: '设置系统参数', dividerBefore: true },
  { action: 'batch', icon: 'batch', label: '批处理设定' },
  { action: 'fontcolor', icon: 'fontcolor', label: '当前屏幕字体颜色' },
  { action: 'seal', icon: 'seal', label: '封口回调' },
  { action: 'soe', icon: 'soe', label: 'Set SOE', dividerBefore: true },
  { action: 'tabstop', icon: 'tabstop', label: 'Set TabStop' },
  { action: 'xmit', icon: 'xmit', label: 'XMIT' },
  { action: 'cut', icon: 'cut', label: '剪切', dividerBefore: true },
  { action: 'copy', icon: 'copy', label: '复制' },
  { action: 'paste', icon: 'paste', label: '粘贴' },
  { action: 'print', icon: 'print', label: '打印', dividerBefore: true },
  { action: 'email', icon: 'mail', label: '发送电子邮件' },
  { action: 'notepad', icon: 'notepad', label: '记事本' },
  { action: 'calc', icon: 'calculator', label: '计算器' },
  { action: 'calendar', icon: 'calendar', label: '日历' },
  { action: 'hotel', icon: 'hotel', label: '酒店预订辅助系统', dividerBefore: true },
  { action: 'newwindow', icon: 'new', label: '新建窗口' },
  { action: 'help', icon: 'help', label: '帮助中心' },
  { action: 'lcc', icon: 'lcc', label: '低成本航空公司' },
  { action: 'gp', icon: 'gp', label: '政府采购' },
  { action: 'printer3in1', icon: 'print', label: '3in1 printer', dividerBefore: true },
]

export function Toolbar({ connected, hasSession, onAction }: ToolbarProps): ReactElement {
  return (
    <div className="skyterm-toolbar" role="toolbar" aria-label="SkyTerm 工具栏">
      {ITEMS.map((item) => {
        const disabled =
          ((item.action === 'disconnect' || item.action === 'xmit' || item.action === 'soe' || item.action === 'tabstop') && !connected) ||
          (item.action === 'print' && !hasSession)
        return (
          <span key={item.action} className="skyterm-toolbar-cell">
            {item.dividerBefore ? <span className="skyterm-toolbar-sep" aria-hidden="true" /> : null}
            <button
              type="button"
              className="skyterm-iconbtn skyterm-has-tip"
              data-tip={item.label}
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
