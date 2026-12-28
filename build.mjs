/**
 * SkyTerm 构建脚本：产出可安装的纯 JS 插件产物。
 *
 * - index.js   宿主侧（ESM，Node）：webServer HTTP + SSE 桥接 + 适配器 + 审计
 * - client.js  客户端半侧（lazy-CJS factory）：window.__ModuleLoader__.load 包裹
 *
 * 客户端 factory 依赖面最小化（与 dsh-task-board 相同）：仅 require('react')、
 * require('react/jsx-runtime') 与 @deepseek-ai/*（DSH 提供），@xterm 打包内联。
 */

import { build } from 'esbuild'
import { readFileSync, writeFileSync, rmSync } from 'node:fs'

const CLIENT_ID = 'dsh-skyterm'

// 宿主侧：ESM，external 掉 DSH 包与 Node 内建。
await build({
  bundle: true,
  entryPoints: ['src/index.ts'],
  outfile: 'index.js',
  format: 'esm',
  platform: 'node',
  target: ['node20'],
  sourcemap: false,
  minify: false,
  legalComments: 'none',
  external: ['@deepseek-ai/*'],
  logLevel: 'info',
})

// 客户端侧：先打成 CJS 中间产物（external react/@deepseek-ai，内联 @xterm，CSS 转文本）。
await build({
  bundle: true,
  entryPoints: ['src/client/index.ts'],
  outfile: '.client.bundle.cjs',
  format: 'cjs',
  platform: 'browser',
  target: ['es2020'],
  sourcemap: false,
  minify: false,
  legalComments: 'none',
  jsx: 'automatic',
  loader: { '.css': 'text', '.ts': 'tsx' },
  external: ['react', 'react-dom', 'react/jsx-runtime', '@deepseek-ai/*'],
  logLevel: 'info',
})

// 包成 DSH 客户端模块系统要求的 lazy-CJS factory。
const core = readFileSync('.client.bundle.cjs', 'utf-8')
const wrapped = `window.__ModuleLoader__.load({
  id: ${JSON.stringify(CLIENT_ID)},
  factory(require) {
    const module = { exports: {} }
    const exports = module.exports
${core}
    return module.exports
  },
})
`
writeFileSync('client.js', wrapped)
rmSync('.client.bundle.cjs', { force: true })
rmSync('.client.bundle.css', { force: true })

console.log('SkyTerm build complete: index.js + client.js')
