/**
 * ETERM 字符映射表：主机返回的乱码边界与行画字符归一化。
 *
 * 真实主机常以 GBK/ASCII 混合返回行画字符与全角字符，xterm.js 需按
 * 映射归一化为可渲染的 Unicode。这里给出常见映射，可在部署层扩展。
 */

/** 常见行画字符映射（主机字节 → Unicode）。 */
export const LINE_DRAWING: ReadonlyMap<string, string> = new Map([
  ['\u2500', '─'],
  ['\u2502', '│'],
  ['\u250c', '┌'],
  ['\u2510', '┐'],
  ['\u2514', '└'],
  ['\u2518', '┘'],
  ['\u251c', '├'],
  ['\u2524', '┤'],
  ['\u252c', '┬'],
  ['\u2534', '┴'],
  ['\u253c', '┼'],
])

/** 归一化一段主机输出：替换已知行画字节，保留其余字节。 */
export function normalizeHostChunk(chunk: string): string {
  let out = chunk
  for (const [from, to] of LINE_DRAWING) out = out.replaceAll(from, to)
  return out
}

/** ETERM 特殊控制键（SGR / 光标）的最小集合标识。 */
export const CSI = '\u001b['
export const ESC = '\u001b'
