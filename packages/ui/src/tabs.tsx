import { Text, View } from '@tarojs/components'
import { createContext, useContext, useMemo } from 'react'
import { useControllableState } from '@pocket-ui/core'

import { cn } from './cn.js'

interface TabsContextValue {
  value: string
  setValue: (value: string) => void
}

const TabsContext = createContext<TabsContextValue | null>(null)

export interface TabsProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  className?: string
  children?: any
}

export function Tabs({ value, defaultValue = '', onValueChange, className, children }: TabsProps) {
  const [current, setValue] = useControllableState<string>({ value, defaultValue, onChange: onValueChange })
  const ctx = useMemo(() => ({ value: current, setValue }), [current, setValue])
  return (
    <TabsContext.Provider value={ctx}>
      <View className={cn('w-full', className)}>{children}</View>
    </TabsContext.Provider>
  )
}

export function TabsList({ className, children }: { className?: string; children?: any }) {
  return <View className={cn('flex w-full items-center rounded-lg bg-muted p-1', className)}>{children}</View>
}

export function TabsTrigger({ value, disabled, className, children }: { value: string; disabled?: boolean; className?: string; children?: any }) {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('TabsTrigger must be used within <Tabs>')
  const active = ctx.value === value
  return (
    <View
      className={cn(
        'flex h-10 flex-1 items-center justify-center rounded-md transition-colors',
        active ? 'bg-background shadow-sm' : '',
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
