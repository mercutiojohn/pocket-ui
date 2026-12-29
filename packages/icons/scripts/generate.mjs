// Generates src/icons.generated.ts from lucide-static icon-nodes.json (curated subset).
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const nodes = JSON.parse(readFileSync(join(root, 'node_modules/lucide-static/icon-nodes.json'), 'utf8'))

// 常驻核心图标；需要新图标时把名字加到这里重跑 generate
const NAMES = [
  'check', 'x', 'plus', 'minus', 'search', 'settings', 'menu',
  'chevron-up', 'chevron-down', 'chevron-left', 'chevron-right',
  'arrow-left', 'arrow-right', 'arrow-up', 'arrow-down',
  'star', 'heart', 'user', 'users', 'house', 'bell', 'calendar', 'clock',
  'info', 'circle-exclamation-point', 'triangle-exclamation-point', 'circle-question-mark',
  'sun', 'moon', 'loader', 'refresh-cw',
  'ellipsis', 'ellipsis-vertical', 'eye', 'eye-off', 'lock', 'lock-open',
  'pencil', 'trash', 'copy', 'share', 'download', 'upload', 'external-link',
  'funnel', 'sliders-horizontal', 'image', 'camera', 'map-pin', 'phone', 'mail',
  'play', 'pause', 'shopping-cart', 'credit-card', 'ticket', 'qr-code', 'scan',
  'volume-2', 'volume-x', 'wifi', 'battery', 'loader-circle', 'inbox', 'file', 'file-text', 'video', 'audio-lines', 'delete', 'circle', 'circle-dot', 'bot', 'sparkles', 'send', 'paperclip', 'square-pen',
]

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const missing = []
const entries = []
for (const name of NAMES) {
  const list = nodes[name]
  if (!list) {
    missing.push(name)
    continue
  }
  const svg = list
    .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')} />`)
    .join('')
  entries.push(`  '${name}': '${svg.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}',`)
}
writeFileSync(
  join(root, 'src/icons.generated.ts'),
  `// AUTO-GENERATED from lucide-static/icon-nodes.json (lucide-static v${JSON.parse(readFileSync(join(root, 'node_modules/lucide-static/package.json'), 'utf8')).version}) — do not edit.
export const icons = {
${entries.join('\n')}
} as const

export type IconName = keyof typeof icons
`
)
if (missing.length) console.warn('[icons] not found in lucide-static:', missing.join(', '))
console.log(`[icons] generated ${entries.length} icons`)
