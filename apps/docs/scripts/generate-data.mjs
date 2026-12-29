// 从 packages/ui 源码 + demo 注册表生成文档数据（props / variants / 主题变量 / 示例代码）
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const here = dirname(fileURLToPath(import.meta.url))
const docsRoot = resolve(here, '..')
const repoRoot = resolve(docsRoot, '../..')
const UI_SRC = join(repoRoot, 'packages/ui/src')
const DEMOS_TSX = join(repoRoot, 'apps/demo-weapp/src/showcase/demos.tsx')
const APP_CONFIG = join(repoRoot, 'apps/demo-weapp/src/app.config.ts')
const TOKENS_JSON = join(repoRoot, 'packages/tokens/tokens.json')
const OUT_DIR = join(docsRoot, 'data')
const GITHUB_BASE = 'https://github.com/mercutiojohn/pocket-ui/blob/main/'

mkdirSync(OUT_DIR, { recursive: true })

const tokensRaw = JSON.parse(readFileSync(TOKENS_JSON, 'utf8'))
const TOKEN_NAMES = Object.keys(tokensRaw.themes.frost.light)
const tokenAlt = [...TOKEN_NAMES].sort((a, b) => b.length - a.length).join('|')

// ---- ui 模块与导出映射 ----
const uiIndex = readFileSync(join(UI_SRC, 'index.ts'), 'utf8')
const moduleSlugs = new Set([...uiIndex.matchAll(/from '\.\/([a-z0-9-]+)\.js'/g)].map((m) => m[1]))
for (const x of ['index', 'cn', 'sliding-indicator']) moduleSlugs.delete(x)

// ---- demo 注册表 ----
const demosSrc = readFileSync(DEMOS_TSX, 'utf8')
const demosLines = demosSrc.split('\n')
const registry = []
const regRe = /^\s{2}'?([a-z0-9-]+)'?: \{ title: '((?:[^'\\]|\\.)*)', description: '((?:[^'\\]|\\.)*)', category: '([^']+)', Demo: (\w+) \},?\s*$/
for (const line of demosLines) {
  const m = regRe.exec(line)
  if (m) registry.push({ slug: m[1], title: m[2], description: m[3], category: m[4], demoName: m[5], demo: true })
}
const catMatch = /DEMO_CATEGORIES[^=]*=\s*\[([^\]]+)\]/.exec(demosSrc)
const categories = catMatch
  ? [...catMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1])
  : []

const extraEntries = [
  {
    slug: 'side-sheet',
    previewSlug: 'sheet',
    title: 'Side Sheet',
    description: '左 / 右侧抽屉浮层（Sidebar 与 Sheet 侧边形态共用）',
    category: '弹层',
    demo: false,
    demoName: null,
    usage: `import { useState } from 'react'
import { SideSheet, Button } from '@pocket-ui/ui'

export function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>打开 SideSheet</Button>
      <SideSheet open={open} onOpenChange={setOpen} side='left' title='导航'>
        <Text>内容区</Text>
      </SideSheet>
    </>
  )
}`,
  },
  {
    slug: 'wheel-picker-sheet',
    previewSlug: 'wheel-picker',
    title: 'Wheel Picker Sheet',
    description: 'BottomSheet 包裹的滚轮选择器（带取消 / 确定表头）',
    category: '表单',
    demo: false,
    demoName: null,
    usage: `import { useState } from 'react'
import { WheelPickerSheet } from '@pocket-ui/ui'

export function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <WheelPickerSheet
      open={open}
      onOpenChange={setOpen}
      title='选择门店'
      columns={[{ values: ['静安店', '徐汇店', '浦东店'] }]}
      onConfirm={(values) => console.log(values)}
    />
  )
}`,
  },
]

const appConfigSrc = readFileSync(APP_CONFIG, 'utf8')
const demoPages = new Set([...appConfigSrc.matchAll(/'pages\/components\/([a-z0-9-]+)\/index'/g)].map((m) => m[1]))

// ---- 提取 demo 函数源码 ----
function extractFunction(name) {
  const start = demosLines.findIndex((l) => l.startsWith(`function ${name}(`))
  if (start < 0) return ''
  let end = demosLines.length
  for (let i = start + 1; i < demosLines.length; i++) {
    if (/^(function |export |const [A-Za-z0-9_]+ =|type |interface )/.test(demosLines[i])) {
      end = i
      break
    }
  }
  return demosLines.slice(start, end).join('\n').trim()
}

// ---- props / 类型 / variants 解析 ----
function parseMembers(members, sf) {
  const out = []
  for (const m of members) {
    if (ts.isPropertySignature(m) || ts.isMethodSignature(m)) {
      const name = m.name.getText(sf).replace(/^['"]|['"]$/g, '')
      const optional = !!m.questionToken
      let type
      if (ts.isMethodSignature(m)) {
        const params = m.parameters.map((p) => p.getText(sf)).join(', ')
        type = `(${params}) => ${m.type ? m.type.getText(sf) : 'void'}`
      } else {
        type = m.type ? m.type.getText(sf) : 'any'
      }
      const jsDoc = ts.getJSDocCommentsAndTags(m, true).find((d) => d.comment)
      let description = ''
      if (jsDoc && typeof jsDoc.comment === 'string') description = jsDoc.comment
      else if (jsDoc && Array.isArray(jsDoc.comment)) description = jsDoc.comment.map((c) => c.text || '').join('')
      out.push({ name, type: type.replace(/\s+/g, ' '), optional, description, kind: name.startsWith('on') && type.includes('=>') ? 'event' : name === 'children' ? 'slot' : 'prop' })
    }
  }
  return out
}

function parseTypeInfo(file, source) {
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const types = []
  const variants = {}
  for (const st of sf.statements) {
    const isExported = st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    if (!isExported) continue
    if (ts.isInterfaceDeclaration(st)) {
      types.push({ name: st.name.text, kind: 'interface', members: parseMembers(st.members, sf) })
    } else if (ts.isTypeAliasDeclaration(st) && st.type && ts.isTypeLiteralNode(st.type)) {
      types.push({ name: st.name.text, kind: 'type', members: parseMembers(st.type.members, sf) })
    }
  }
  // 引用但定义在同文件且未导出的 Props（如 ButtonProps 可能已导出；兜底扫描全部 interface *Props）
  if (!types.some((t) => /Props$/.test(t.name))) {
    for (const st of sf.statements) {
      if (ts.isInterfaceDeclaration(st) && /Props$/.test(st.name.text)) {
        types.push({ name: st.name.text, kind: 'interface', members: parseMembers(st.members, sf) })
      }
    }
  }
  const visit = (node) => {
    if (ts.isCallExpression(node) && node.expression.getText(sf) === 'cva') {
      const arg = node.arguments[1]
      if (arg && ts.isObjectLiteralExpression(arg)) {
        for (const prop of arg.properties) {
          if (!prop.name || prop.name.getText(sf) !== 'variants' || !ts.isPropertyAssignment(prop) || !ts.isObjectLiteralExpression(prop.initializer)) continue
          for (const group of prop.initializer.properties) {
            if (!group.name || !ts.isPropertyAssignment(group) || !ts.isObjectLiteralExpression(group.initializer)) continue
            const options = group.initializer.properties.map((p) => p.name.getText(sf).replace(/^['"]|['"]$/g, ''))
            variants[group.name.getText(sf)] = { options }
          }
        }
      }
      const defArg = node.arguments[1]
      if (defArg && ts.isObjectLiteralExpression(defArg)) {
        for (const prop of defArg.properties) {
          if (prop.name && prop.name.getText(sf) === 'defaultVariants' && ts.isPropertyAssignment(prop) && ts.isObjectLiteralExpression(prop.initializer)) {
            for (const d of prop.initializer.properties) {
              if (d.name && ts.isPropertyAssignment(d)) {
                const key = d.name.getText(sf)
                if (variants[key]) variants[key].default = d.initializer.getText(sf).replace(/^['"]|['"]$/g, '')
              }
            }
          }
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
  return { types, variants }
}

function extractThemeVars(source) {
  const vars = new Set()
  const re = new RegExp(`(?:bg|text|border|ring|fill|stroke|from|via|to|divide|outline|shadow|decoration|caret|placeholder|accent)-(?:${tokenAlt})(?![a-z0-9-])`, 'g')
  for (const m of source.matchAll(re)) {
    const token = m[0].slice(m[0].indexOf('-') + 1)
    if (TOKEN_NAMES.includes(token)) vars.add(`--${token}`)
  }
  for (const m of source.matchAll(/var\(--([a-z0-9-]+)/g)) {
    const v = m[1]
    if (v.startsWith('tw-') || v.startsWith('ui-') || v.startsWith('pocket')) continue
    if (TOKEN_NAMES.includes(v) || ['radius', 'radius-sm', 'radius-md', 'radius-lg', 'radius-xl'].includes(v)) vars.add(`--${v}`)
  }
  if (/\brounded-(?:lg|md|sm|xl)\b/.test(source)) vars.add('--radius')
  return [...vars].sort()
}

const SPECIAL_FILES = {
  textarea: 'input.tsx',
  label: 'input.tsx',
  icons: null,
}
const INSTALL_NAMES = {
  textarea: 'input',
  label: 'input',
  icons: null,
}
const INSTALL_NOTES = {
  textarea: 'Textarea 与 Input 同文件导出，add input 即可一并获得',
  label: 'Label 与 Input 同文件导出，add input 即可一并获得',
  icons: 'Icon 组件在独立包 @pocket-ui/icons 中：pnpm add @pocket-ui/icons',
}

const PREVIEW_SLUG_MAP = {
  'side-sheet': 'sheet',
  'wheel-picker-sheet': 'wheel-picker',
  textarea: 'textarea',
  label: 'label',
  icons: 'icons',
}

const entries = []
for (const r of [...registry, ...extraEntries]) {
  const file =
    SPECIAL_FILES[r.slug] !== undefined
      ? SPECIAL_FILES[r.slug]
      : moduleSlugs.has(r.slug)
        ? r.slug + '.tsx'
        : existsSync(join(UI_SRC, r.slug + '.tsx'))
          ? r.slug + '.tsx'
          : existsSync(join(UI_SRC, r.slug + '.ts'))
            ? r.slug + '.ts'
            : null

  let source = ''
  let types = []
  let variants = {}
  let themeVars = []
  let sourcePath = null
  let githubUrl = null
  if (r.slug === 'icons') {
    sourcePath = 'packages/icons/src/icon.tsx'
    source = readFileSync(join(repoRoot, sourcePath), 'utf8')
    const parsed = parseTypeInfo('icon.tsx', source)
    types = parsed.types
    githubUrl = GITHUB_BASE + sourcePath
  } else if (file) {
    const abs = join(UI_SRC, file)
    if (existsSync(abs)) {
      source = readFileSync(abs, 'utf8')
      sourcePath = `packages/ui/src/${file}`
      githubUrl = GITHUB_BASE + sourcePath
      const parsed = parseTypeInfo(file, source)
      types = parsed.types
      variants = parsed.variants
      themeVars = extractThemeVars(source)
    }
  }

  if (!themeVars.length && r.slug === 'icons') themeVars = ['--foreground']
  if (!themeVars.length) themeVars = ['--foreground', '--background', '--border']

  const usage = r.demo ? extractFunction(r.demoName) : r.usage
  const previewSlug = PREVIEW_SLUG_MAP[r.slug] ?? r.slug
  const hasPreview = demoPages.has(previewSlug)

  const installName = INSTALL_NAMES[r.slug] === undefined ? r.slug : INSTALL_NAMES[r.slug]
  const installCommand = installName
    ? `npx @pocket-ui/cli add ${installName}`
    : 'pnpm add @pocket-ui/icons'

  entries.push({
    slug: r.slug,
    title: r.title,
    description: r.description,
    category: r.category,
    demo: r.demo,
    hasPreview,
    previewSlug,
    installCommand,
    installNote: INSTALL_NOTES[r.slug] ?? null,
    usage: usage || '',
    types,
    variants,
    themeVars,
    sourcePath,
    sourceUrl: source ? githubUrl : null,
    source,
  })
}

entries.sort((a, b) => {
  const ca = categories.indexOf(a.category)
  const cb = categories.indexOf(b.category)
  if (ca !== cb) return ca - cb
  return a.title.localeCompare(b.title)
})

const searchIndex = entries.map((e) => ({
  slug: e.slug,
  title: e.title,
  description: e.description,
  category: e.category,
  keywords: [
    ...e.types.flatMap((t) => t.members.map((m) => m.name)),
    ...Object.keys(e.variants),
  ].slice(0, 24),
}))

writeFileSync(join(OUT_DIR, 'components.json'), JSON.stringify(entries, null, 2))
writeFileSync(join(OUT_DIR, 'search-index.json'), JSON.stringify(searchIndex))
writeFileSync(join(OUT_DIR, 'nav.json'), JSON.stringify(entries.map((e) => ({ slug: e.slug, title: e.title, category: e.category }))))
writeFileSync(join(OUT_DIR, 'categories.json'), JSON.stringify(categories))
writeFileSync(join(OUT_DIR, 'tokens.json'), JSON.stringify(tokensRaw, null, 2))
writeFileSync(join(OUT_DIR, 'meta.json'), JSON.stringify({ generatedAt: new Date().toISOString(), count: entries.length, categories }))
copyFileSync(join(repoRoot, 'packages/tokens/tokens.css'), join(docsRoot, 'app/tokens.css'))
console.log(`[docs] generated ${entries.length} component entries into apps/docs/data`)
