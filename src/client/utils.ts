/** 客户端工具函数：ANSI 清理、打印、表达式求值、下载、时间格式。 */

export function stripAnsi(text: string): string {
  return text
    .replace(/\x1b\][^\x07]*(?:\x07|\x1b\\)/g, '')
    .replace(/\x1b\[[0-9;?]*[ -/]*[@-~]/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '')
}

/** 用隐藏 iframe 调用系统打印对话框，只打印给定文本。 */
export function printText(text: string): boolean {
  try {
    const iframe = document.createElement('iframe')
    iframe.setAttribute('aria-hidden', 'true')
    iframe.style.position = 'fixed'
    iframe.style.right = '0'
    iframe.style.bottom = '0'
    iframe.style.width = '0'
    iframe.style.height = '0'
    iframe.style.border = '0'
    document.body.appendChild(iframe)
    const doc = iframe.contentDocument
    const win = iframe.contentWindow
    if (!doc || !win) { iframe.remove(); return false }
    doc.open()
    doc.write('<!doctype html><html><head><meta charset="utf-8"><title>SkyTerm 打印</title><style>body{margin:16px;font-family:"SF Mono",Menlo,Consolas,monospace;font-size:12px;line-height:1.45;color:#111;background:#fff}pre{white-space:pre-wrap;word-break:break-all}</style></head><body><pre></pre></body></html>')
    doc.close()
    const pre = doc.querySelector('pre')
    if (pre) pre.textContent = text
    const cleanup = (): void => { window.setTimeout(() => iframe.remove(), 500) }
    win.addEventListener('afterprint', cleanup)
    window.setTimeout(() => {
      try { win.focus(); win.print() } catch { iframe.remove() }
    }, 60)
    window.setTimeout(() => { if (!iframe.isConnected) return; iframe.remove() }, 60_000)
    return true
  } catch {
    return false
  }
}

/** 安全四则运算求值（支持 + - * / % 括号与一元负号），不执行任意代码。 */
export function evaluateExpression(input: string): number {
  const s = input.replace(/\s+/g, '')
  if (s.length === 0) throw new Error('请输入表达式')
  let i = 0
  const parseExpr = (): number => {
    let value = parseTerm()
    while (s[i] === '+' || s[i] === '-') {
      const op = s[i++]!
      const right = parseTerm()
      value = op === '+' ? value + right : value - right
    }
    return value
  }
  const parseTerm = (): number => {
    let value = parseFactor()
    while (s[i] === '*' || s[i] === '/' || s[i] === '%') {
      const op = s[i++]!
      const right = parseFactor()
      if ((op === '/' || op === '%') && right === 0) throw new Error('除数不能为 0')
      value = op === '*' ? value * right : op === '/' ? value / right : value % right
    }
    return value
  }
  const parseFactor = (): number => {
    if (s[i] === '+') { i++; return parseFactor() }
    if (s[i] === '-') { i++; return -parseFactor() }
    if (s[i] === '(') {
      i++
      const value = parseExpr()
      if (s[i] !== ')') throw new Error('缺少右括号')
      i++
      return value
    }
    const start = i
    while (i < s.length && /[0-9.]/.test(s[i]!)) i++
    if (start === i) throw new Error('表达式无效')
    const num = Number(s.slice(start, i))
    if (!Number.isFinite(num)) throw new Error('数字无效')
    return num
  }
  const result = parseExpr()
  if (i !== s.length) throw new Error('表达式无效')
  if (!Number.isFinite(result)) throw new Error('结果无效')
  return result
}

export function downloadJson(filename: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export function formatTime(ts: number): string {
  const d = new Date(ts)
  const pad = (n: number): string => String(n).padStart(2, '0')
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

export function formatDateTime(ts: number): string {
  const d = new Date(ts)
  const pad = (n: number): string => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${formatTime(ts)}`
}
