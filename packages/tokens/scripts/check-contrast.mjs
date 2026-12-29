// WCAG contrast audit for shadcn-compatible theme tokens (hex in tokens.json).
// Runs over pairings that must stay readable; exits non-zero on failure.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { themes } = JSON.parse(readFileSync(join(root, 'tokens.json'), 'utf8'))

const hexToRgb = (hex) => {
  const m = hex.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(m.slice(i, i + 2), 16) / 255)
}
const lum = (hex) => {
  const [r, g, b] = hexToRgb(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

// [fg, bg, minRatio, label]
const PAIRS = [
  ['foreground', 'background', 4.5, '正文/页面'],
  ['card-foreground', 'card', 4.5, '卡片'],
  ['popover-foreground', 'popover', 4.5, '浮层'],
  ['primary-foreground', 'primary', 4.5, '主按钮'],
  ['secondary-foreground', 'secondary', 4.5, '次按钮'],
  ['muted-foreground', 'muted', 4.5, '弱文本'],
  ['accent-foreground', 'accent', 4.5, '高亮项'],
  ['destructive-foreground', 'destructive', 4.5, '危险操作'],
  ['sidebar-foreground', 'sidebar', 4.5, '侧栏'],
  ['sidebar-primary-foreground', 'sidebar-primary', 4.5, '侧栏主按钮'],
  ['sidebar-accent-foreground', 'sidebar-accent', 4.5, '侧栏高亮'],
]

let failed = 0
for (const [name, modes] of Object.entries(themes)) {
  for (const mode of ['light', 'dark']) {
    const t = modes[mode]
    console.log(`\n[${name} · ${mode}]`)
    for (const [fg, bg, min, label] of PAIRS) {
      const ratio = contrast(t[fg], t[bg])
      const ok = ratio >= min
      if (!ok) failed++
      console.log(`${ok ? 'PASS' : 'FAIL'}  ${ratio.toFixed(2).padStart(5)}:1 (min ${min})  ${fg} on ${bg}  · ${label}`)
    }
  }
}
console.log(failed ? `\n${failed} pair(s) failed` : '\nAll contrast pairs passed')
process.exit(failed ? 1 : 0)
