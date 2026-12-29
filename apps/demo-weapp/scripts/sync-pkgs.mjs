// Copy built workspace packages into apps/demo-weapp/node_modules/@pocket-ui/<pkg>
// as REAL directories (replacing pnpm symlinks).
// Why: Taro v4 vite's multi-platform resolve plugin mangles symlinked workspace packages
// (realpath has no node_modules segment) into non-existent `index.h5.js`.
// Real copies make Vite treat them exactly like published npm packages.
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const appRoot = join(dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = join(appRoot, '..', '..')
const pkgs = ['tokens', 'core', 'adapter-taro', 'primitives', 'ui', 'icons']

for (const name of pkgs) {
  const src = join(repoRoot, 'packages', name)
  const dest = join(appRoot, 'node_modules', '@pocket-ui', name)
  if (!existsSync(join(src, 'package.json'))) continue
  rmSync(dest, { recursive: true, force: true })
  cpSync(join(src, 'package.json'), join(dest, 'package.json'))
  if (existsSync(join(src, 'dist'))) cpSync(join(src, 'dist'), join(dest, 'dist'), { recursive: true })
  for (const extra of ['tokens.css', 'tailwind-preset.cjs', 'pressed.css', 'motion.css']) {
    if (existsSync(join(src, extra))) cpSync(join(src, extra), join(dest, extra))
  }
}
console.log('[sync-pkgs] copied @pocket-ui/* dist into apps/demo-weapp/node_modules')
