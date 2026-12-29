'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import categoriesData from '../data/categories.json'
import navData from '../data/nav.json'

interface NavItem {
  slug: string
  title: string
  category: string
}

const NAV = navData as NavItem[]
const CATEGORIES = categoriesData as string[]

export function Sidebar() {
  const pathname = usePathname() || '/'
  const isActive = (slug: string) => pathname === `/components/${slug}` || pathname === `/components/${slug}/`
  return (
    <aside className='docs-sidebar'>
      <div className='side-group'>
        <div className='side-title'>开始</div>
        <Link className={`side-link${pathname === '/' ? ' active' : ''}`} href='/'>
          介绍
        </Link>
        <Link className={`side-link${pathname.startsWith('/components') && pathname.replace(/\/$/, '') === '/components' ? ' active' : ''}`} href='/components/'>
          全部组件
        </Link>
        <Link className={`side-link${pathname.startsWith('/themes') ? ' active' : ''}`} href='/themes/'>
          主题与深浅模式
        </Link>
        <a className='side-link' href='https://github.com/mercutiojohn/pocket-ui' target='_blank' rel='noreferrer'>
          GitHub ↗
        </a>
      </div>
      {CATEGORIES.map((cat) => {
        const items = NAV.filter((n) => n.category === cat)
        if (!items.length) return null
        return (
          <div className='side-group' key={cat}>
            <div className='side-title'>{cat}</div>
            {items.map((it) => (
              <Link key={it.slug} className={`side-link${isActive(it.slug) ? ' active' : ''}`} href={`/components/${it.slug}/`}>
                {it.title}
              </Link>
            ))}
          </div>
        )
      })}
    </aside>
  )
}
