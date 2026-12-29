/**
 * eTerm 风格菜单栏：文件 / 编辑 / 网络 / 查看 / 插件 / 设置 / 工具 / 窗口 / 帮助。
 *
 * 纯数据驱动：SkyTermPanel 负责构建菜单项与动作，本组件只处理展开、
 * 鼠标切换、点击外部/Esc 关闭与可勾选/禁用态。
 */

import { useEffect, useRef, useState, type ReactElement } from 'react'

export interface MenuItemDef {
  readonly id: string
  readonly label: string
  readonly shortcut?: string
  readonly checked?: boolean
  readonly disabled?: boolean
  /** 在该项之前画一条分隔线。 */
  readonly separatorBefore?: boolean
  readonly onSelect: () => void
}

export interface MenuDef {
  readonly id: string
  readonly label: string
  readonly items: readonly (MenuItemDef | null)[]
}

export interface MenuBarProps {
  readonly menus: readonly MenuDef[]
  /** 菜单项执行后回调（用于把键盘焦点还给终端）。 */
  readonly onAfterAction?: () => void
}

export function MenuBar({ menus, onAfterAction }: MenuBarProps): ReactElement {
  const [open, setOpen] = useState<string | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open === null) return
    const onDown = (event: MouseEvent): void => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(null)
    }
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setOpen(null)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="skyterm-menubar" ref={rootRef} role="menubar">
      {menus.map((menu) => {
        const isOpen = open === menu.id
        return (
          <div className="skyterm-menu" key={menu.id}>
            <button
              type="button"
              role="menuitem"
              aria-haspopup="menu"
              aria-expanded={isOpen}
              data-open={isOpen}
              className="skyterm-menubtn"
              onClick={() => setOpen(isOpen ? null : menu.id)}
              onMouseEnter={() => { if (open !== null && open !== menu.id) setOpen(menu.id) }}
            >{menu.label}</button>
            {isOpen ? (
              <div className="skyterm-dropdown" role="menu" aria-label={menu.label}>
                {menu.items.map((item, index) => {
                  if (item === null) return <div key={`sep-${index}`} className="skyterm-menu-sep" role="separator" />
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      className="skyterm-menuitem"
                      data-separator={item.separatorBefore === true}
                      disabled={item.disabled === true}
                      onClick={() => { setOpen(null); item.onSelect(); onAfterAction?.() }}
                    >
                      <span className="skyterm-menuitem-check" aria-hidden="true">{item.checked ? '✓' : ''}</span>
                      <span className="skyterm-menuitem-label">{item.label}</span>
                      {item.shortcut ? <span className="skyterm-menuitem-shortcut">{item.shortcut}</span> : null}
                    </button>
                  )
                })}
              </div>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
