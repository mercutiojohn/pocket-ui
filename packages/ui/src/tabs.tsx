import { Text, View } from '@tarojs/components'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useControllableState } from '@pocket-ui/core'

import { SlidingIndicator } from './sliding-indicator.js'
import { cn } from './cn.js'

type TabsVariant = 'line' | 'pill'

interface TabsContextValue {
  value: string
  setValue: (value: string) => void
  variant: TabsVariant
  order: string[]
  register: (value: string) => void
  unregister: (value: string) => void
}

const TabsContext = createContext<TabsContextValue | null>(null)

export interface TabsProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** line = 底部分隔线 + 滑动下划线（默认，移动端常见）；pill = 胶囊块 */
  variant?: TabsVariant
  className?: string
  children?: any
}

export function Tabs({ value, defaultValue = '', onValueChange, variant = 'line', className, children }: TabsProps) {
  const [current, setValue] = useControllableState<string>({ value, defaultValue, onChange: onValueChange })
  const [order, setOrder] = useState<string[]>([])
  const register = useCallback((v: string) => {
    setOrder((prev) => (prev.includes(v) ? prev : [...prev, v]))
  }, [])
  const unregister = useCallback((v: string) => {
    setOrder((prev) => prev.filter((x) => x !== v))
  }, [])
  const ctx = useMemo(
    () => ({ value: current, setValue, variant, order, register, unregister }),
    [current, setValue, variant, order, register, unregister]
  )
  return (
    <TabsContext.Provider value={ctx}>
      <View className={cn('w-full', className)}>{children}</View>
    </TabsContext.Provider>
  )
}

export function TabsList({ className, children }: { className?: string; children?: any }) {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('TabsList must be used within <Tabs>')
  const index = ctx.order.indexOf(ctx.value)
  const line = ctx.variant === 'line'
  return (
    <View
      className={cn(
        'relative flex w-full items-center',
        line ? 'border-b border-border' : 'rounded-lg bg-muted p-1',
        className
      )}
    >
      {ctx.order.length > 0 && index >= 0 ? (
        <SlidingIndicator count={ctx.order.length} index={index} variant={line ? 'line' : 'pill'} />
      ) : null}
      {children}
    </View>
  )
}

export function TabsTrigger({ value, disabled, className, children }: { value: string; disabled?: boolean; className?: string; children?: any }) {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('TabsTrigger must be used within <Tabs>')
  const { register, unregister } = ctx
  useEffect(() => {
    register(value)
    return () => unregister(value)
  }, [value, register, unregister])
  const active = ctx.value === value
  const line = ctx.variant === 'line'
  return (
    <View
      className={cn(
        'relative flex flex-1 items-center justify-center transition-colors',
        line ? 'h-11' : 'h-10 rounded-md',
        disabled && 'opacity-50',
        className
      )}
      onClick={() => {
        if (!disabled) ctx.setValue(value)
      }}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
    >
      <Text className={cn('text-sm', active ? 'font-medium text-foreground' : 'text-muted-foreground')}>{children}</Text>
    </View>
  )
}

export function TabsContent({ value, className, children }: { value: string; className?: string; children?: any }) {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('TabsContent must be used within <Tabs>')
  if (ctx.value !== value) return null
  return <View className={cn('mt-3', className)}>{children}</View>
}
