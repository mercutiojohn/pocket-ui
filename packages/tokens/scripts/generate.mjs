// tokens.json -> tokens.css (shadcn-compatible CSS variables) + tailwind-preset.cjs + src/generated.ts
//
// Theme variables follow the shadcn/ui contract exactly:
//   --background: "H S% L%" (HSL channels, consumed via hsl(var(--background)))
// so any third-party shadcn theme CSS (or our theme packages) can be dropped in
// without touching the Tailwind preset or components.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const raw = JSON.parse(readFileSync(join(root, 'tokens.json'), 'utf8'))

function hexToHslChannels(hex) {
  const m = hex.replace('#', '')
  const r = parseInt(m.slice(0, 2), 16) / 255
  const g = parseInt(m.slice(2, 4), 16) / 255
  const b = parseInt(m.slice(4, 6), 16) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  const d = max - min
  let h = 0
  let s = 0
  if (d !== 0) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6
    else if (max === g) h = ((b - r) / d + 2) / 6
    else h = ((r - g) / d + 4) / 6
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`
}

const themeVars = (palette) =>
  Object.fromEntries(Object.entries(palette).map(([k, v]) => [k, hexToHslChannels(v)]))

const themes = Object.fromEntries(
  Object.entries(raw.themes).map(([name, palette]) => [name, themeVars(palette)])
)

const extraVars = [
  `--radius: ${raw.radius}`,
  `--radius-sm: calc(var(--radius) - 4px)`,
  `--radius-md: calc(var(--radius) - 2px)`,
  `--radius-lg: var(--radius)`,
  `--radius-xl: calc(var(--radius) + 4px)`,
  ...Object.entries(raw.space).map(([k, v]) => `--ui-space-${k}: ${v}`),
  `--ui-size-touch: ${raw.size.touch}`,
  ...Object.entries(raw.motion).map(([k, v]) => `--ui-motion-${k}: ${v}`),
]

const block = (vars, withExtras = false) => {
  const lines = Object.entries(vars).map(([k, v]) => `  --${k}: ${v};`)
  if (withExtras) lines.push(...extraVars.map((l) => `  ${l};`))
  return lines.join('\n')
}

const defaultName = raw.defaultTheme
const css = `/* AUTO-GENERATED from tokens.json by scripts/generate.mjs — do not edit. */
/* shadcn/ui-compatible theme tokens: consume via hsl(var(--token)) */

:root {
${block(themes[defaultName], true)}
}

page {
${block(themes[defaultName], true)}
}
${Object.entries(themes)
  .map(
    ([name, vars]) => `
.theme-${name} {
${block(vars)}
}`
  )
  .join('\n')}

/* shadcn 兼容：.dark 等价于深色主题（graphite） */
.dark {
${block(themes[raw.darkTheme || 'graphite'])}
}
`
writeFileSync(join(root, 'tokens.css'), css)

const preset = `// AUTO-GENERATED from tokens.json by scripts/generate.mjs — do not edit.
/** shadcn/ui-compatible Tailwind preset. Theme values live in CSS variables (tokens.css). */
module.exports = {
  darkMode: ['class'],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border) / <alpha-value>)',
        input: 'hsl(var(--input) / <alpha-value>)',
        ring: 'hsl(var(--ring) / <alpha-value>)',
        background: 'hsl(var(--background) / <alpha-value>)',
        foreground: 'hsl(var(--foreground) / <alpha-value>)',
        primary: {
          DEFAULT: 'hsl(var(--primary) / <alpha-value>)',
          foreground: 'hsl(var(--primary-foreground) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary) / <alpha-value>)',
          foreground: 'hsl(var(--secondary-foreground) / <alpha-value>)',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive) / <alpha-value>)',
          foreground: 'hsl(var(--destructive-foreground) / <alpha-value>)',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted) / <alpha-value>)',
          foreground: 'hsl(var(--muted-foreground) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent) / <alpha-value>)',
          foreground: 'hsl(var(--accent-foreground) / <alpha-value>)',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover) / <alpha-value>)',
          foreground: 'hsl(var(--popover-foreground) / <alpha-value>)',
        },
        card: {
          DEFAULT: 'hsl(var(--card) / <alpha-value>)',
          foreground: 'hsl(var(--card-foreground) / <alpha-value>)',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar) / <alpha-value>)',
          foreground: 'hsl(var(--sidebar-foreground) / <alpha-value>)',
          primary: 'hsl(var(--sidebar-primary) / <alpha-value>)',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground) / <alpha-value>)',
          accent: 'hsl(var(--sidebar-accent) / <alpha-value>)',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground) / <alpha-value>)',
          border: 'hsl(var(--sidebar-border) / <alpha-value>)',
          ring: 'hsl(var(--sidebar-ring) / <alpha-value>)',
        },
        chart: {
          1: 'hsl(var(--chart-1) / <alpha-value>)',
          2: 'hsl(var(--chart-2) / <alpha-value>)',
          3: 'hsl(var(--chart-3) / <alpha-value>)',
          4: 'hsl(var(--chart-4) / <alpha-value>)',
          5: 'hsl(var(--chart-5) / <alpha-value>)',
        },
      },
      borderRadius: {
        xl: 'var(--radius-xl)',
        lg: 'var(--radius-lg)',
        md: 'var(--radius-md)',
        sm: 'var(--radius-sm)',
      },
    },
  },
}
`
writeFileSync(join(root, 'tailwind-preset.cjs'), preset)

writeFileSync(
  join(root, 'src', 'generated.ts'),
  `// AUTO-GENERATED from tokens.json by scripts/generate.mjs — do not edit.\nexport const tokens = ${JSON.stringify(
    { themes: raw.themes, defaultTheme: raw.defaultTheme, radius: raw.radius, space: raw.space, size: raw.size, motion: raw.motion },
    null,
    2
  )} as const\nexport type ThemeName = keyof typeof tokens.themes\n`
)
console.log('[tokens] generated tokens.css + tailwind-preset.cjs + src/generated.ts')
