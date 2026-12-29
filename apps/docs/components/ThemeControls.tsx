'use client'

import { useEffect, useState } from 'react'

type ThemeName = 'frost' | 'graphite'
type Mode = 'light' | 'dark' | 'system'

function resolveMode(mode: Mode): 'light' | 'dark' {
  if (mode !== 'system') return mode
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function apply(theme: ThemeName, mode: Mode) {
  const el = document.documentElement
  el.classList.remove('theme-frost', 'theme-graphite', 'dark')
  el.classList.add(`theme-${theme}`)
  if (resolveMode(mode) === 'dark') el.classList.add('dark')
}

export function ThemeControls() {
  const [theme, setTheme] = useState<ThemeName>('frost')
  const [mode, setMode] = useState<Mode>('light')

  useEffect(() => {
    try {
      const raw = localStorage.getItem('pocket-docs-theme')
      if (raw) {
        const parsed = JSON.parse(raw)
        const t: ThemeName = parsed.theme === 'graphite' ? 'graphite' : 'frost'
        const m: Mode = parsed.mode === 'dark' || parsed.mode === 'system' ? parsed.mode : 'light'
        setTheme(t)
        setMode(m)
        apply(t, m)
      }
    } catch {
      /* ignore */
    }
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      try {
        const raw = localStorage.getItem('pocket-docs-theme')
        const parsed = raw ? JSON.parse(raw) : null
        if (parsed?.mode === 'system') apply(parsed.theme === 'graphite' ? 'graphite' : 'frost', 'system')
      } catch {
        /* ignore */
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const update = (t: ThemeName, m: Mode) => {
    setTheme(t)
    setMode(m)
    apply(t, m)
    try {
      localStorage.setItem('pocket-docs-theme', JSON.stringify({ theme: t, mode: m }))
    } catch {
      /* ignore */
    }
  }

  return (
    <div className='theme-controls' aria-label='文档主题'>
      <div className='seg'>
        <button className={theme === 'frost' ? 'on' : ''} onClick={() => update('frost', mode)} title='Frost 主题（蓝色主色）'>
          Frost
        </button>
        <button className={theme === 'graphite' ? 'on' : ''} onClick={() => update('graphite', mode)} title='Graphite 主题（黑白主色）'>
          Graphite
        </button>
      </div>
      <div className='seg'>
        <button className={mode === 'light' ? 'on' : ''} onClick={() => update(theme, 'light')} title='浅色'>
          浅
        </button>
        <button className={mode === 'dark' ? 'on' : ''} onClick={() => update(theme, 'dark')} title='深色'>
          深
        </button>
        <button className={mode === 'system' ? 'on' : ''} onClick={() => update(theme, 'system')} title='跟随系统'>
          自动
        </button>
      </div>
    </div>
  )
}
