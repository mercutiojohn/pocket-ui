import { View } from '@tarojs/components'
import { createContext, useContext, useMemo } from 'react'
import type { PropsWithChildren } from 'react'
import { useControllableState } from '@pocket-ui/core'

export interface ThemeContextValue {
  theme: string
  setTheme: (theme: string) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export interface ThemeProviderProps {
  /** 受控主题名，对应 tokens.css 里的 .theme-<name> */
  theme?: string
  defaultTheme?: string
  onThemeChange?: (theme: string) => void
  className?: string
}

/**
 * 主题提供者：在子树根节点挂 .theme-<name>，由 tokens.css 覆盖 shadcn 语义变量。
 * 小程序没有 document.documentElement，所以用包裹 View 承载主题 class（而不是切根节点 class）。
 */
export function ThemeProvider({
  theme,
  defaultTheme = 'frost',
  onThemeChange,
  className,
  children,
}: PropsWithChildren<ThemeProviderProps>) {
  const [current, setTheme] = useControllableState<string>({
    value: theme,
    defaultValue: defaultTheme,
    onChange: onThemeChange,
  })
  const value = useMemo(() => ({ theme: current, setTheme }), [current, setTheme])
  const cls = `theme-${current}${className ? ` ${className}` : ''}`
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
