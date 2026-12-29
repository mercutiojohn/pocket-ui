// 构建 demo-weapp 的 H5 产物并放到 apps/docs/public/playground，供文档站 iframe 预览
import { cpSync, existsSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const docsRoot = resolve(here, '..')
const repoRoot = resolve(docsRoot, '../..')
const dest = join(docsRoot, 'public/playground')
const ifMissing = process.argv.includes('--if-missing')
const basePath = process.env.NEXT_BASE_PATH || ''

if (ifMissing && existsSync(join(dest, 'index.html'))) {
  console.log('[docs] playground already built, skip (rm public/playground to rebuild)')
  process.exit(0)
}

const res = spawnSync('pnpm', ['--filter', 'demo-weapp', 'build:h5'], {
  cwd: repoRoot,
  stdio: 'inherit',
  env: { ...process.env, PLAYGROUND_BUILD: '1', PLAYGROUND_PUBLIC_PATH: `${basePath}/playground/` },
})
if (res.status !== 0) {
  console.error('[docs] playground build failed')
  process.exit(res.status ?? 1)
}
rmSync(dest, { recursive: true, force: true })
cpSync(join(repoRoot, 'apps/demo-weapp/dist-h5-docs'), dest, { recursive: true })
console.log('[docs] playground copied to apps/docs/public/playground')
