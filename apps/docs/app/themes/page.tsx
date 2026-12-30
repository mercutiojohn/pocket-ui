import type { Metadata } from 'next'
import { CodeBlock } from '../../components/CodeBlock'
import tokensRaw from '../../data/tokens.json'
import { tokenDesc } from '../../lib/token-docs'

export const metadata: Metadata = { title: '主题与深浅模式' }

type Palette = Record<string, string>
const THEMES = tokensRaw.themes as unknown as Record<string, { light: Palette; dark: Palette }>
const THEME_NAMES = Object.keys(THEMES)
const TOKEN_KEYS = Object.keys(THEMES[THEME_NAMES[0]!]!.light)

const PROVIDER_CODE = `import { ThemeProvider, useTheme } from '@pocket-ui/adapter-taro'

// 非受控：读写全局 store（storage 持久化、所有页面共享，默认 frost + system）
<ThemeProvider>
  <App />
</ThemeProvider>

// 受控：
<ThemeProvider
  theme={theme}
  onThemeChange={setTheme}
  mode={mode}            // 'light' | 'dark' | 'system'
  onModeChange={setMode}
>
  <App />
</ThemeProvider>`

const STORE_CODE = `import {
  setThemeName,   // 'frost' | 'graphite'
  setColorMode,   // 'light' | 'dark' | 'system'
  useThemeState,  // { theme, mode, resolvedMode }
  useThemeClassName,
} from '@pocket-ui/adapter-taro'

setThemeName('graphite')
setColorMode('system')          // 跟随微信 / 系统深浅色

// RootPortal / 原生自定义组件浮层的根节点：
const themeCls = useThemeClassName() // 'theme-graphite dark' | 'theme-frost' …
<View className={cn(themeCls, 'fixed inset-0 z-50')}>…</View>`

const CSS_CODE = `/* tokens.css（由 tokens.json 生成，每个主题各含 light / dark 两套） */
:root, page      { /* 默认：frost · light + 间距/圆角/动效等额外变量 */ }
.theme-frost     { /* frost · light */ }
.theme-frost.dark { /* frost · dark */ }
.theme-graphite  { /* graphite · light */ }
.theme-graphite.dark { /* graphite · dark */ }
.dark            { /* 兼容 shadcn：默认主题（frost）的深色 */ }`

const APP_CONFIG_CODE = `// app.config.ts — 开启微信 DarkMode 适配，
// 否则 wx.getSystemInfoSync().theme 恒为 light，onThemeChange 也不触发
export default defineAppConfig({
  darkmode: true,
  pages: ['pages/index/index'],
})`

const API_ROWS: [string, string, string][] = [
  ['ThemeProvider', 'theme?: string; onThemeChange?: (t: string) => void; mode?: ColorMode; onModeChange?: (m: ColorMode) => void', '非受控读写全局 store；在子树根节点挂 theme-<name> + dark，并同步原生导航栏颜色。'],
  ['useTheme()', '{ theme, setTheme, mode, setMode, resolvedMode }', '在 ThemeProvider 内读写主题 / 模式。'],
  ['setThemeName(name)', 'frost | graphite | 自定义 .theme-<name>', '写全局 store（持久化 + 通知所有页面）。'],
  ['setColorMode(mode)', "'light' | 'dark' | 'system'", 'system 时监听系统 / 微信深浅色切换（wx.onThemeChange / prefers-color-scheme）。'],
  ['useThemeState()', '{ theme, mode, resolvedMode }', '订阅全局状态，不依赖 Provider（可在任意组件中使用）。'],
  ['useThemeClassName()', 'string', '返回当前主题类名，挂到 RootPortal / 原生组件浮层根节点，解决浮层逃出主题作用域。'],
  ['syncNavigationBar()', 'void', '手动同步原生导航栏前景 / 背景色（ThemeProvider 已自动调用）。'],
]

export default function ThemesPage() {
  return (
    <div>
      <div className='eyebrow'>设计系统</div>
      <h1 className='page-title'>主题与深浅模式</h1>
      <p className='page-desc'>
        主题（配色皮肤）与深浅模式是两个正交维度：每个主题各有 light / dark 两套完整 shadcn 语义 token。
        CSS 用 <code className='mono'>.theme-&lt;name&gt;</code> 切皮肤，用 <code className='mono'>.dark</code> 切深色；运行时由全局 store 驱动，跨页共享并持久化。
      </p>

      <h2 className='section'>两个维度</h2>
      <div className='table-wrap'>
        <table className='api'>
          <thead>
            <tr>
              <th>主题</th>
              <th>light</th>
              <th>dark</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className='name'>frost</td>
              <td className='type'>.theme-frost</td>
              <td className='type'>.theme-frost.dark</td>
              <td>蓝色主色（#2563EB），默认主题</td>
            </tr>
            <tr>
              <td className='name'>graphite</td>
              <td className='type'>.theme-graphite</td>
              <td className='type'>.theme-graphite.dark</td>
              <td>黑白灰主色，中性风格</td>
            </tr>
            <tr>
              <td className='name'>shadcn 兼容</td>
              <td className='type'>:root / page</td>
              <td className='type'>.dark</td>
              <td>裸 <code className='mono'>.dark</code> = 默认主题深色；与 .theme-x 同时出现时由 .theme-x.dark 覆盖</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className='section'>运行时 API</h2>
      <div className='table-wrap'>
        <table className='api'>
          <thead>
            <tr>
              <th>API</th>
              <th>签名 / 返回值</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            {API_ROWS.map(([name, sig, desc]) => (
              <tr key={name}>
                <td className='name'>{name}</td>
                <td className='type'>{sig}</td>
                <td>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className='sub'>ThemeProvider（受控 / 非受控）</h3>
      <CodeBlock code={PROVIDER_CODE} title='tsx' />
      <h3 className='sub'>全局 store 与浮层接管</h3>
      <CodeBlock code={STORE_CODE} title='tsx' />

      <div className='callout yellow' style={{ marginTop: 16 }}>
        <strong>为什么浮层要显式挂主题类？</strong> 小程序里 RootPortal / 原生自定义组件（BottomSheet 的 pocket-sheet、Dialog、Keyboard 等）挂载在页面根节点，
        不在 ThemeProvider 的 <code className='mono'>&lt;View class=&quot;theme-x dark&quot;&gt;</code> 子树内，CSS 变量不会继承下来。
        ui 包里所有浮层根节点已统一用 <code className='mono'>useThemeClassName()</code> 带上主题类。
      </div>

      <h2 className='section'>CSS 类名契约</h2>
      <CodeBlock code={CSS_CODE} title='css' />
      <h3 className='sub'>微信 DarkMode 适配</h3>
      <CodeBlock code={APP_CONFIG_CODE} title='ts' />
      <p className='muted' style={{ fontSize: 13 }}>
        切换时 ThemeProvider 调用 <code className='mono'>Taro.setNavigationBarColor</code> 同步导航栏前景 / 背景色。
        <code className='mono'>mode=&apos;system&apos;</code> 时监听系统深浅色变化并重新解析 <code className='mono'>resolvedMode</code>。
      </p>

      <h2 className='section'>Token 色板（{TOKEN_KEYS.length} 个语义变量 × 4 组）</h2>
      <p className='muted' style={{ fontSize: 13, marginTop: -4 }}>
        点击右上角主题控件可实时切换文档站自身（Frost / Graphite × 浅 / 深 / 自动）。对比度门禁：
        <code className='mono'>node packages/tokens/scripts/check-contrast.mjs</code>，4 组全部满足 WCAG AA 4.5:1。
      </p>
      <div className='table-wrap'>
        <table className='api'>
          <thead>
            <tr>
              <th>Token</th>
              {THEME_NAMES.map((t) => (
                <th key={t}>
                  {t} · light
                </th>
              ))}
              {THEME_NAMES.map((t) => (
                <th key={t + 'd'}>
                  {t} · dark
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TOKEN_KEYS.map((key) => (
              <tr key={key}>
                <td>
                  <div className='mono' style={{ fontWeight: 600, fontSize: 12 }}>
                    --{key}
                  </div>
                  <div className='muted' style={{ fontSize: 11 }}>
                    {tokenDesc('--' + key)}
                  </div>
                </td>
                {THEME_NAMES.map((t) => (
                  <td key={t}>
                    <div className='swatch-row'>
                      <span className='swatch-color' style={{ background: THEMES[t]!.light[key] }} />
                      <span className='mono' style={{ fontSize: 11 }}>
                        {THEMES[t]!.light[key]}
                      </span>
                    </div>
                  </td>
                ))}
                {THEME_NAMES.map((t) => (
                  <td key={t + 'd'}>
                    <div className='swatch-row'>
                      <span className='swatch-color' style={{ background: THEMES[t]!.dark[key] }} />
                      <span className='mono' style={{ fontSize: 11 }}>
                        {THEMES[t]!.dark[key]}
                      </span>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className='section'>iOS 风格 / 其他 token</h2>
      <p className='muted' style={{ fontSize: 13 }}>
        额外变量：<code className='mono'>--radius</code>（{String(tokensRaw.radius)}）及 <code className='mono'>--radius-sm/md/lg/xl</code>；
        触控与间距：<code className='mono'>--ui-size-touch</code>（88rpx）、<code className='mono'>--ui-space-1..4</code>；
        动效：<code className='mono'>--ui-motion-fast/base/slow/ease</code>。源码见 <code className='mono'>packages/tokens/tokens.json</code>。
      </p>
    </div>
  )
}
