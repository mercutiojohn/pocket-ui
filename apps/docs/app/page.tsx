import Link from 'next/link'
import { CodeBlock } from '../components/CodeBlock'
import { components } from '../lib/components-data'
import nav from '../data/nav.json'
import categoriesData from '../data/categories.json'

const QUICK_START = `# 1) 安装核心包
pnpm add @pocket-ui/core @pocket-ui/primitives @pocket-ui/icons

# 2) 注入 tokens.css / tailwind preset / 按压与动效样式
npx @pocket-ui/cli init

# 3) 按需把组件源码复制进项目（可改可读）
npx @pocket-ui/cli add button bottom-sheet toast`

const THEME_SNIPPET = `import { ThemeProvider, useTheme } from '@pocket-ui/adapter-taro'

function Settings() {
  const { theme, setTheme, mode, setMode } = useTheme()
  return (
    // theme: frost | graphite · mode: light | dark | system
    <Button onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}>
      {theme} · {mode}
    </Button>
  )
}

export default () => (
  <ThemeProvider>
    <Settings />
  </ThemeProvider>
)`

const CATEGORY_ICON: Record<string, string> = {
  表单: '⌨',
  弹层: '▤',
  展示: '◈',
  '折叠与导航': '☰',
  '反馈与状态': '◐',
  '容器与排版': '▭',
  图标: '✦',
  'AI 对话': '❖',
}

export default function HomePage() {
  const bp = process.env.NEXT_BASE_PATH || ''
  const categories = categoriesData as string[]
  const navList = nav as { slug: string; title: string; category: string }[]
  return (
    <div>
      <section className='hero'>
        <div className='eyebrow'>pocket-ui · 文档站</div>
        <h1>
          小程序端的
          <br />
          <em>headless</em> 组件库。
        </h1>
        <p className='lead'>
          Taro 4 + React 18 + Tailwind，全量 shadcn/ui 语义 token 与 cva 变体，按移动端和触屏重做交互：
          44px 触控目标、底色按压反馈、WXS 渲染层拖拽、BottomSheet / 浮层体系，以及 AI 对话组件。
        </p>
        <div className='hero-actions'>
          <Link href='/components/' className='btn primary'>
            浏览组件 →
          </Link>
          <Link href='/themes/' className='btn outline'>
            主题与深浅模式
          </Link>
          <a href='https://github.com/mercutiojohn/pocket-ui' target='_blank' rel='noreferrer' className='btn outline'>
            GitHub ↗
          </a>
        </div>
        <div className='stat-row'>
          <div className='stat'>
            <b>{components.length}</b>
            <span>组件 / AI 套件文档页</span>
          </div>
          <div className='stat'>
            <b>63</b>
            <span>shadcn 家族全量覆盖</span>
          </div>
          <div className='stat'>
            <b>2 × 2</b>
            <span>Frost / Graphite × Light / Dark</span>
          </div>
          <div className='stat'>
            <b>44px</b>
            <span>最小触控目标</span>
          </div>
        </div>
        <div className='callout'>
          <strong>兼容基线：</strong>微信基础库 3.0+ · Taro 4.x · React 18 · TypeScript 5 · Tailwind 3.4 + weapp-tailwindcss 4。
          小程序端基线为 WebView（Skyline 支持度核验见 ADR-0003）。
        </div>
      </section>

      <section>
        <h2 className='section'>快速开始</h2>
        <CodeBlock code={QUICK_START} title='bash' />
        <p className='muted' style={{ fontSize: 13, marginTop: 10 }}>
          CLI 以“复制源码”方式安装组件（可阅读、可改），并自动处理相对 import 闭包、原生 pocket-sheet 组件与样式依赖。
          详见 <Link href='/components/button/' style={{ textDecoration: 'underline' }}>Button 文档页</Link> 的安装与 API。
        </p>
      </section>

      <section>
        <h2 className='section'>为什么是 pocket-ui</h2>
        <div className='feature-grid'>
          <div className='card card-pad feature'>
            <h3>shadcn 语义兼容</h3>
            <p>tokens.json → CSS 变量（HSL 通道值）+ Tailwind preset，类名和变量契约与 shadcn 一致，第三方主题 CSS 可直接替换。</p>
          </div>
          <div className='card card-pad feature'>
            <h3>触屏优先</h3>
            <p>不做桌面 hover 假设：按压用 hover-class 底色变化（对齐 shadcn hover token），所有可点区域 ≥ 44px，列表行/菜单项有独立按压态。</p>
          </div>
          <div className='card card-pad feature'>
            <h3>主题 × 深浅模式</h3>
            <p>配色皮肤（Frost / Graphite）与 light / dark / system 两个独立维度，全局 store 持久化、跨页共享，同步原生导航栏与 RootPortal 浮层。</p>
          </div>
          <div className='card card-pad feature'>
            <h3>渲染层手势</h3>
            <p>BottomSheet 拖拽由原生 pocket-sheet 的 WXS 渲染层驱动，避免逻辑层卡顿；snapPoints 按窗口高度比例吸附。</p>
          </div>
          <div className='card card-pad feature'>
            <h3>AI 对话套件</h3>
            <p>Message / Bubble / Attachment / MessageScroller / Marker / Trace / Questionnaire，直接搭聊天与 Agent 界面。</p>
          </div>
          <div className='card card-pad feature'>
            <h3>自定义 touch 组件</h3>
            <p>Segmented 滑动指示块、WheelPicker 惯性滚轮、NumberKeyboard 数字键盘、OTP + 小键盘组合等。</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className='section'>主题切换</h2>
        <p className='muted' style={{ marginTop: -4 }}>
          右上角的控件就是这套主题系统的直接演示（Frost / Graphite × 浅 / 深 / 自动）——文档站本身同样消费 tokens.css。
        </p>
        <CodeBlock code={THEME_SNIPPET} title='tsx' />
      </section>

      <section>
        <h2 className='section'>分类浏览</h2>
        <div className='comp-grid'>
          {categories.map((cat) => {
            const items = navList.filter((n) => n.category === cat)
            const first = items[0]
            return (
              <Link key={cat} href='/components/' className='comp-card'>
                <span className='t'>
                  {CATEGORY_ICON[cat] ?? '◇'} {cat}
                </span>
                <span className='d'>
                  {items.length} 个组件{first ? ` · ${items.slice(0, 3).map((i) => i.title).join(' / ')}${items.length > 3 ? ' …' : ''}` : ''}
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className='section'>在线预览（Taro H5 Playground）</h2>
        <div className='preview-shell'>
          <div className='phone'>
            <iframe title='pocket-ui H5 playground' src={`${bp}/playground/index.html#/pages/index/index`} />
          </div>
          <div className='preview-meta'>
            <strong>每个组件页都内嵌了这个 H5 Playground 的对应示例页。</strong>
            <span>
              真实小程序环境（WXS 拖拽、原生导航栏、RootPortal）请用微信开发者工具打开 <code className='mono'>apps/demo-weapp</code>，
              或用真机预览命令扫码：<code className='mono'>pnpm preview:weapp</code>。
            </span>
            <span>文档站为 Next.js App Router 静态导出（output: export），可部署到任意静态托管。</span>
          </div>
        </div>
      </section>
    </div>
  )
}
