'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import indexData from '../data/search-index.json'

interface Item {
  slug: string
  title: string
  description: string
  category: string
  keywords: string[]
}

const INDEX = indexData as Item[]

export function SearchBox() {
  const router = useRouter()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return INDEX.slice(0, 10)
    const scored = INDEX.map((it) => {
      const title = it.title.toLowerCase()
      let score = 0
      if (title === term) score += 100
      else if (title.startsWith(term)) score += 60
      else if (title.includes(term)) score += 40
      if (it.slug.includes(term)) score += 30
      if (it.category.includes(term)) score += 10
      if (it.description.toLowerCase().includes(term)) score += 15
      if (it.keywords.some((k) => k.toLowerCase().includes(term))) score += 12
      return { it, score }
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
    return scored.slice(0, 12).map((x) => x.it)
  }, [q])

  useEffect(() => setActive(0), [q])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
        setOpen(true)
      }
      if (e.key === 'Escape') {
        setOpen(false)
        inputRef.current?.blur()
      }
    }
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClick)
    }
  }, [])

  const go = (slug: string) => {
    setOpen(false)
    setQ('')
    router.push(`/components/${slug}/`)
  }

  return (
    <div className='search' ref={wrapRef}>
      <input
        ref={inputRef}
        value={q}
        placeholder='搜索组件…'
        aria-label='搜索组件'
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQ(e.target.value)
          setOpen(true)
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            setActive((a) => Math.min(a + 1, results.length - 1))
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setActive((a) => Math.max(a - 1, 0))
          } else if (e.key === 'Enter' && results[active]) {
            e.preventDefault()
            go(results[active].slug)
          }
        }}
      />
      <kbd>⌘K</kbd>
      {open ? (
        <div className='search-pop' role='listbox'>
          {results.length === 0 ? (
            <div className='search-empty'>没有匹配的组件</div>
          ) : (
            results.map((it, i) => (
              <div
                key={it.slug}
                role='option'
                aria-selected={i === active}
                className={`search-item${i === active ? ' active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => {
                  e.preventDefault()
                  go(it.slug)
                }}
              >
                <span className='t'>
                  {it.title}
                  <span className='chip'>{it.category}</span>
                </span>
                <span className='d'>{it.description}</span>
              </div>
            ))
          )}
        </div>
      ) : null}
    </div>
  )
}
