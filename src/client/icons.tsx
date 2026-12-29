/** 轻量内联 SVG 图标集（stroke 使用 currentColor，跟随 DSH 主题）。 */

import type { ReactElement, ReactNode } from 'react'

export type IconName =
  | 'new' | 'connect' | 'disconnect' | 'print' | 'settings' | 'calculator' | 'notepad'
  | 'calendar' | 'help' | 'info' | 'mail' | 'copy' | 'paste' | 'cut' | 'undo' | 'redo'
  | 'search' | 'close' | 'plugin' | 'log' | 'tile' | 'cascade'
  | 'build' | 'sysparams' | 'batch' | 'fontcolor' | 'seal' | 'soe' | 'tabstop' | 'xmit' | 'hotel' | 'lcc' | 'gp'

const PATHS: Record<IconName, ReactNode> = {
  new: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M12 8v8M8 12h8" /></>,
  connect: <><path d="M9 2v6M15 2v6M7 8h10v3a5 5 0 0 1-10 0V8z" /><path d="M12 16v6" /></>,
  disconnect: <><path d="M9 2v5M15 2v5M7 8h10v3a5 5 0 0 1-8 4M12 18v4M4 4l16 16" /></>,
  print: <><path d="M6 9V3h12v6" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M6 14h12v7H6z" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" /></>,
  calculator: <><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8" /></>,
  notepad: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h4" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  help: <><circle cx="12" cy="12" r="10" /><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" /></>,
  info: <><circle cx="12" cy="12" r="10" /><path d="M12 11v6M12 7h.01" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></>,
  copy: <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></>,
  paste: <><path d="M9 2h6a1 1 0 0 1 1 1v2H8V3a1 1 0 0 1 1-1zM8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" /><path d="M8 12h8M8 16h6" /></>,
  cut: <><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M8.5 8.5L20 20M20 4L8.5 15.5" /></>,
  undo: <><path d="M9 14L4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></>,
  redo: <><path d="M15 14l5-5-5-5" /><path d="M20 9H10a6 6 0 0 0 0 12h3" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  plugin: <><path d="M9 3v4M15 3v4M7 7h10v4a5 5 0 0 1-10 0V7zM12 16v5" /></>,
  log: <path d="M5 4h14M5 9h14M5 14h9M5 19h6" />,
  tile: <><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="8" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /><rect x="13" y="13" width="8" height="8" rx="1" /></>,
  cascade: <><rect x="3" y="3" width="12" height="12" rx="1" /><rect x="9" y="9" width="12" height="12" rx="1" /></>,
  build: <><path d="M12 3v5M9.5 5.5h5" /><path d="M6 10h12v3a6 6 0 0 1-12 0v-3z" /><path d="M12 19v3" /></>,
  sysparams: <><path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="12" r="2" /><circle cx="17" cy="17" r="2" /></>,
  batch: <><path d="M4 6h11M4 11h8M4 16h8M4 21h6" /><path d="M15 10l6 4-6 4z" /></>,
  fontcolor: <><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h1a5 5 0 0 0 5-5c0-4-4-7-9-7z" /><circle cx="7.5" cy="12" r="1" /><circle cx="10" cy="8" r="1" /><circle cx="14" cy="8" r="1" /></>,
  seal: <><path d="M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5" /><path d="M18 3v4h-4M6 21v-4h4" /><path d="M9 12l2 2 4-4" /></>,
  soe: <path d="M7 4l12 8-12 8z" />,
  tabstop: <path d="M12 3l8 9-8 9-8-9z" />,
  xmit: <><path d="M10 14L5 9l5-5" /><path d="M5 9h11a4 4 0 0 1 4 4v6" /><path d="M16 16l4 3 4-3" /></>,
  hotel: <><path d="M3 19V7M3 15h18v4M21 19v-6a2 2 0 0 0-2-2h-8v4" /><circle cx="7" cy="11" r="2" /></>,
  lcc: <><circle cx="12" cy="12" r="9" /><path d="M9 8l3 4 3-4M8 12h8M8 15h8M12 12v6" /></>,
  gp: <><path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M3 10l9-6 9 6zM10 21v-5h4v5" /></>,
}

export function Icon({ name, size = 15 }: { readonly name: IconName; readonly size?: number }): ReactElement {
  return (
    <svg
      className="skyterm-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  )
}
