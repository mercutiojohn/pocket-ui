import { View } from '@tarojs/components'
import { createContext, useContext, useEffect, useMemo } from 'react'
import type { PropsWithChildren } from 'react'

import {
  refreshSystemTheme,
  setColorMode,
  setThemeName,
  syncNavigationBar,
  themeClassName,
  useThemeState,
} from './theme-store.js'
import type { ColorMode, ResolvedMode } from './theme-store.js'

export interface ThemeContextValue {
  /** 配色主题名（对应 tokens.css 里的 .theme-<name>，如 frost / graphite） */
  theme: string
  setTheme: (theme: string) => void
  /** 浅色 / 深色 / 跟随系统 */
  mode: ColorMode
  setMode: (mode: ColorMode) => void
  /** 解析后的实际模式（system → light/dark） */
  resolvedMode: ResolvedMode
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export interface ThemeProviderProps {
  /** 受控主题名；不传走全局 store（跨页共享 + storage 持久化） */
  theme?: string
  onThemeChange?: (theme: string) => void
  /** 受控模式；不传走全局 store */
  mode?: ColorMode
  onModeChange?: (mode: ColorMode) => void
  className?: string
}

/**
 * 主题提供者：在子树根节点挂 .theme-<name>（皮肤）+ .dark（深浅模式），由 tokens.css 覆盖 shadcn 语义变量。
 * - 非受控时读写全局 store：所有页面共享同一份 theme/mode，storage 持久化，重进小程序保持
 * - 同步原生导航栏颜色；RootPortal / 原生组件浮层在作用域外，需用 useThemeClassName() 显式挂主题类
 */
export function ThemeProvider({
  theme,
  onThemeChange,
  mode,
  onModeChange,
  className,
  children,
}: PropsWithChildren<ThemeProviderProps>) {
  const global = useThemeState()
  const currentTheme = theme ?? global.theme
  const currentMode = mode ?? global.mode
  const effectiveResolved: ResolvedMode = currentMode === 'system' ? global.resolvedMode : currentMode

  const setTheme = (next: string) => {
    if (theme === undefined) setThemeName(next)
    onThemeChange?.(next)
  }
  const setMode = (next: ColorMode) => {
    if (mode === undefined) setColorMode(next)
    onModeChange?.(next)
  }

  useEffect(() => {
    refreshSystemTheme()
  }, [])

  useEffect(() => {
    syncNavigationBar()
  }, [currentTheme, effectiveResolved])

  const value = useMemo<ThemeContextValue>(
    () => ({ theme: currentTheme, setTheme, mode: currentMode, setMode, resolvedMode: effectiveResolved }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentTheme, currentMode, effectiveResolved]
  )
  const cls = `${themeClassName(currentTheme, effectiveResolved)}${className ? ` ${className}` : ''}`
  return (
    <ThemeContext.Provider value={value}>
      <View className={cls}>{children}</View>
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within <ThemeProvider>')
  return ctx
}
