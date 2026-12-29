import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { SearchBox } from '../components/SearchBox'
import { Sidebar } from '../components/Sidebar'
import { ThemeControls } from '../components/ThemeControls'

import './tokens.css'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'pocket-ui · 小程序端 ShadCN 风格 headless 组件库',
    template: '%s · pocket-ui',
  },
  description:
    'pocket-ui：Taro 4 + React 18 + Tailwind 的小程序无头 / 样式组件库，全量 shadcn 语义 token，触屏优先。',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang='zh-CN' className='theme-frost' suppressHydrationWarning>
      <body>
        <header className='docs-header'>
          <Link href='/' className='brand'>
            <span className='brand-mark' />
            pocket-ui
          </Link>
          <nav className='top-nav'>
            <Link href='/'>首页</Link>
            <Link href='/components/'>组件</Link>
            <Link href='/themes/'>主题</Link>
          </nav>
          <span className='header-spacer' />
          <div className='header-actions'>
            <SearchBox />
            <ThemeControls />
          </div>
        </header>
        <div className='docs-layout'>
          <Sidebar />
          <main className='docs-main'>{children}</main>
        </div>
      </body>
    </html>
  )
}
