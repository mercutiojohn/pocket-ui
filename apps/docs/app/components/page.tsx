import type { Metadata } from 'next'
import Link from 'next/link'
import categoriesData from '../../data/categories.json'
import { components } from '../../lib/components-data'

export const metadata: Metadata = { title: '全部组件' }

export default function ComponentsIndexPage() {
  const categories = categoriesData as string[]
  return (
    <div>
      <div className='eyebrow'>组件目录</div>
      <h1 className='page-title'>全部组件（{components.length}）</h1>
      <p className='page-desc'>
        shadcn/ui 风格组件（移动端 / 触屏适配）＋ 定制 touch 组件 ＋ AI 对话套件。每个组件页包含 H5 预览、安装命令、用法示例、API、手势说明、主题变量与源码。
      </p>
      {categories.map((cat) => {
        const items = components.filter((c) => c.category === cat)
        if (!items.length) return null
        return (
          <section key={cat} id={`cat-${cat}`}>
            <h2 className='section'>
              {cat} <span className='chip'>{items.length}</span>
            </h2>
            <div className='comp-grid'>
              {items.map((c) => (
                <Link key={c.slug} href={`/components/${c.slug}/`} className='comp-card'>
                  <span className='t'>{c.title}</span>
                  <span className='d'>{c.description}</span>
                </Link>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
