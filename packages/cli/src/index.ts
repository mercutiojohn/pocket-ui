#!/usr/bin/env node
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import process from 'node:process'

const require = createRequire(import.meta.url)

function pkgDir(name: string): string {
  return dirname(require.resolve(`${name}/package.json`))
}

const UI_DIR = pkgDir('@pocket-ui/ui')
const TOKENS_DIR = pkgDir('@pocket-ui/tokens')
const UI_SRC = join(UI_DIR, 'src')
const UI_NATIVE = join(UI_DIR, 'native')
const VERSION = JSON.parse(readFileSync(fileURLToPath(new URL('../package.json', import.meta.url)), 'utf8')).version ?? '0.0.0'

const argv = process.argv.slice(2)
const cmd = argv[0]

function flag(name: string, def: string): string {
  const i = argv.indexOf(`--${name}`)
  const v = i >= 0 ? argv[i + 1] : undefined
  return v && !v.startsWith('--') ? v : def
}
const hasFlag = (name: string) => argv.includes(`--${name}`)

function help() {
  console.log(`pocket-ui CLI v${VERSION}

用法：
  pocket-ui init [--cwd .]            复制 tokens.css / tailwind preset / pressed.css / motion.css 并打印接入步骤
  pocket-ui add <component...> [--cwd .] [--out src/components/pocket-ui]
                                      复制组件源码（递归带相对依赖）到项目
  pocket-ui list                      列出可 add 的组件
  pocket-ui theme list                列出内置主题
  pocket-ui theme add <name>          复制主题样式文件（frost / graphite 均内置在 tokens.css）
  pocket-ui --help | --version

说明：add 复制的是 ui 层源码（.tsx），依赖 @pocket-ui/core、@pocket-ui/primitives、@pocket-ui/adapter-taro、
@pocket-ui/icons、class-variance-authority、clsx、tailwind-merge 与 Tailwind 预设；涉及 BottomSheet 的组件会一并复制原生 pocket-sheet 组件与 JSX 类型声明。
`)
}

/** 公开组件 = ui/src/index.ts 里 export 相对文件的去重 slug 列表 */
function publicSlugs(): string[] {
  const index = readFileSync(join(UI_SRC, 'index.ts'), 'utf8')
  const set = new Set<string>()
  for (const m of index.matchAll(/from '\.\/([a-z0-9-]+)\.js'/g)) set.add(m[1]!)
  set.delete('index')
  set.delete('cn')
  set.delete('sliding-indicator')
  return Array.from(set).sort()
}

function resolveSourceFile(slug: string): string | null {
  for (const ext of ['.tsx', '.ts']) {
    const p = join(UI_SRC, slug + ext)
    if (existsSync(p)) return p
  }
  return null
}

/** 递归扫描相对 import（'./x.js'），返回闭包内所有文件路径 */
function collectClosure(entryFile: string): string[] {
  const seen = new Set<string>()
  const stack = [entryFile]
  while (stack.length) {
    const file = stack.pop()!
    if (seen.has(file)) continue
    seen.add(file)
    const code = readFileSync(file, 'utf8')
    for (const m of code.matchAll(/from '\.\/([a-z0-9-]+)\.js'/g)) {
      const dep = resolveSourceFile(m[1]!)
      if (dep && !seen.has(dep)) stack.push(dep)
    }
  }
  return Array.from(seen)
}

function ensureDir(dir: string) {
  mkdirSync(dir, { recursive: true })
}

function copyIfMissing(src: string, dest: string, force: boolean): boolean {
  if (existsSync(dest) && !force) return false
  ensureDir(dirname(dest))
  copyFileSync(src, dest)
  return true
}

function cmdInit() {
  const cwd = resolve(process.cwd(), flag('cwd', '.'))
  const force = hasFlag('force')
  const styleDir = join(cwd, 'src', 'styles', 'pocket-ui')
  const copied: string[] = []
  const steps: [string, string][] = [
    [join(TOKENS_DIR, 'tokens.css'), join(styleDir, 'tokens.css')],
    [join(TOKENS_DIR, 'tailwind-preset.cjs'), join(cwd, 'pocket-ui.preset.cjs')],
    [join(UI_DIR, 'pressed.css'), join(styleDir, 'pressed.css')],
    [join(UI_DIR, 'motion.css'), join(styleDir, 'motion.css')],
  ]
  for (const [src, dest] of steps) {
    if (copyIfMissing(src, dest, force)) copied.push(relative(cwd, dest))
  }
  console.log(`pocket-ui init（${cwd}）`)
  console.log(copied.length ? `  已写入：\n    - ${copied.join('\n    - ')}` : '  文件已存在，未覆盖（加 --force 覆盖）')
  console.log(`
接下来：
  1. 安装依赖：pnpm add @pocket-ui/core @pocket-ui/primitives @pocket-ui/adapter-taro @pocket-ui/icons class-variance-authority clsx tailwind-merge
  2. tailwind.config：presets: [require('./pocket-ui.preset.cjs')]；content 加入组件输出目录
  3. 入口(app.ts / main.ts) 引入：${relative(cwd, join(styleDir, 'tokens.css'))} / pressed.css / motion.css
  4. 添加组件：npx @pocket-ui/cli add button
`)
}

function cmdList() {
  const slugs = publicSlugs()
  console.log(`可添加组件（${slugs.length}）：\n  ${slugs.join('  ')}`)
}

function cmdAdd() {
  const names = argv.slice(1).filter((a, i, arr) => !a.startsWith('--') && !(i > 0 && arr[i - 1]!.startsWith('--')))
  if (!names.length) {
    console.error('用法：pocket-ui add <component...>（pocket-ui list 查看可选）')
    process.exit(1)
  }
  const cwd = resolve(process.cwd(), flag('cwd', '.'))
  const outDir = resolve(cwd, flag('out', 'src/components/pocket-ui'))
  const slugs = publicSlugs()
  let copiedCount = 0
  const copiedRel = new Set<string>()
  let needsNative = false

  for (const name of names) {
    const entry = resolveSourceFile(name)
    if (!entry || !slugs.includes(name)) {
      console.error(`✗ 未找到组件：${name}（可用 pocket-ui list 查看）`)
      process.exitCode = 1
      continue
    }
    const files = collectClosure(entry)
    for (const f of files) {
      const rel = relative(UI_SRC, f)
      const dest = join(outDir, rel)
      if (!existsSync(dest)) {
        ensureDir(dirname(dest))
        copyFileSync(f, dest)
        copiedCount++
      }
      copiedRel.add(rel)
      if (rel.startsWith('bottom-sheet.')) needsNative = true
    }
    console.log(`✓ ${name} (${files.length} 个文件)`)
  }

  // 样式资产（init 已放到 src/styles/pocket-ui 时不重复复制）
  const initedStyles = existsSync(join(cwd, 'src', 'styles', 'pocket-ui', 'pressed.css'))
  if (!initedStyles) {
    for (const css of ['pressed.css', 'motion.css']) {
      const dest = join(outDir, 'styles', css)
      if (copyIfMissing(join(UI_DIR, css), dest, false)) copiedCount++
    }
  }
  if (needsNative && existsSync(UI_NATIVE)) {
    const nativeRoot = join(UI_NATIVE, 'pocket-sheet')
    const nativeDest = join(outDir, 'native', 'pocket-sheet')
    ensureDir(nativeDest)
    for (const f of ['index.js', 'index.json', 'index.wxml', 'index.wxss']) {
      const src = join(nativeRoot, f)
      if (existsSync(src)) copyFileSync(src, join(nativeDest, f))
    }
    const jsxDts = join(UI_SRC, 'jsx.d.ts')
    if (existsSync(jsxDts) && !existsSync(join(outDir, 'jsx.d.ts'))) {
      copyFileSync(jsxDts, join(outDir, 'jsx.d.ts'))
      copiedCount++
    }
    console.log('  已附带原生组件 native/pocket-sheet 与 jsx.d.ts')
  }

  console.log(`
输出目录：${relative(cwd, outDir)}（共复制 ${copiedCount} 个文件）
${
  needsNative
    ? `页面 usingComponents 需注册：'pocket-sheet': '${relative(join(cwd, 'src/pages'), join(outDir, 'native/pocket-sheet/index')).replace(/^(?!\.)/, './')}'\n`
    : ''
}${
  initedStyles
    ? `样式：已在入口引入 ${relative(cwd, join(cwd, 'src', 'styles', 'pocket-ui', 'tokens.css'))} / pressed.css / motion.css`
    : `样式：import '${relative(cwd, join(outDir, 'styles', 'pressed.css'))}' 与 motion.css（如未引入）`
}
依赖：pnpm add @pocket-ui/core @pocket-ui/primitives @pocket-ui/adapter-taro @pocket-ui/icons class-variance-authority clsx tailwind-merge
`)
}

function cmdTheme() {
  const sub = argv[1]
  if (sub === 'list' || !sub) {
    console.log('内置主题（在 tokens.css 中，通过 ThemeProvider / .theme-<name> 切换）：\n  frost     浅色（默认）\n  graphite  深色')
    return
  }
  if (sub === 'add') {
    const name = argv[2] ?? ''
    const css = readFileSync(join(TOKENS_DIR, 'tokens.css'), 'utf8')
    if (!name || !css.includes(`.theme-${name}`)) {
      console.error(`✗ 未知主题：${name || '(空)'}（可用：frost / graphite）`)
      process.exit(1)
    }
    const cwd = resolve(process.cwd(), flag('cwd', '.'))
    const dest = join(cwd, 'src', 'styles', 'pocket-ui', 'tokens.css')
    const wrote = copyIfMissing(join(TOKENS_DIR, 'tokens.css'), dest, false)
    console.log(wrote ? `✓ 已写入 ${relative(cwd, dest)}` : `已存在 ${relative(cwd, dest)}（未覆盖）`)
    console.log(`主题 ${name} 已包含在内；使用 <ThemeProvider> 配合 setThemeName('${name}')，或在根节点加 class="theme-${name}"（深色再加 .dark）`)
    return
  }
  help()
}

if (!cmd || cmd === '--help' || cmd === '-h' || cmd === 'help') help()
else if (cmd === '--version' || cmd === '-v') console.log(VERSION)
else if (cmd === 'init') cmdInit()
else if (cmd === 'list') cmdList()
else if (cmd === 'add') cmdAdd()
else if (cmd === 'theme') cmdTheme()
else {
  console.error(`未知命令：${cmd}`)
  help()
  process.exit(1)
}
