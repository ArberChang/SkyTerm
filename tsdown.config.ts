import { defineConfig } from 'tsdown'

/**
 * SkyTerm 构建配置。
 *
 * 产出两份 bundle：
 * - lib/index.js   —— 宿主侧（Node，供 DSH Host 加载）
 * - lib/client.js  —— 客户端半侧（供 DSH 客户端模块系统加载）
 *
 * 客户端半侧需按 DSH 仓库内 `packages/client/tsdown.client.ts` 的
 * `clientBundle` 预设产出 lazy-CJS factory：向页面模块加载器登记
 * 包名与 `factory(require)`。仓库外插件需自行复刻该步骤（见 docs/design.md）。
 */
export default defineConfig([
  {
    entry: { index: 'src/index.ts' },
    format: ['esm'],
    dts: true,
    outDir: 'lib',
    clean: false,
    external: [
      /^@deepseek-ai\//,
      'node:net',
      'node:tls',
      'node:crypto',
      'node:events',
      '@xterm/xterm',
      '@xterm/addon-fit',
      '@xterm/addon-search',
    ],
  },
  {
    entry: { client: 'src/client/index.ts' },
    format: ['esm'],
    dts: true,
    outDir: 'lib',
    clean: false,
    external: [/^@deepseek-ai\//, 'react', 'react-dom', /^@xterm\//],
  },
])
