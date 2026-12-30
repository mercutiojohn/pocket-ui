import { Text, View } from '@tarojs/components'
import { createContext, useContext } from 'react'
import { TabsRoot, useTabs, useTabsTrigger } from '@pocket-ui/primitives'

import { SlidingIndicator } from './sliding-indicator.js'
import { cn } from './cn.js'

type TabsVariant = 'line' | 'pill'
const TabsVariantContext = createContext<TabsVariant>('line')

export interface TabsProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** line = 底部分隔线 + 滑动下划线（默认，移动端常见）；pill = 胶囊块 */
  variant?: TabsVariant
  className?: string
  children?: any
}

/** 样式层：无头状态来自 @pocket-ui/primitives 的 TabsRoot */
export function Tabs({ variant = 'line', className, children, ...root }: TabsProps) {
  return (
    <TabsVariantContext.Provider value={variant}>
      <TabsRoot {...root}>
        <View className={cn('w-full', className)}>{children}</View>
      </TabsRoot>
    </TabsVariantContext.Provider>
  )
}

export function TabsList({ className, children }: { className?: string; children?: any }) {
  const { value, order } = useTabs()
  const variant = useContext(TabsVariantContext)
  const index = order.indexOf(value)
  const line = variant === 'line'
  return (
    <View
      className={cn(
        'relative flex w-full items-center',
        line ? 'border-b border-border' : 'rounded-lg bg-muted p-0.5',
        className
      )}
    >
      {order.length > 0 && index >= 0 ? (
        <SlidingIndicator count={order.length} index={index} variant={line ? 'line' : 'pill'} inset={line ? 4 : 2} />
      ) : null}
      {children}
    </View>
  )
}

export function TabsTrigger({ value, disabled, className, children }: { value: string; disabled?: boolean; className?: string; children?: any }) {
  const variant = useContext(TabsVariantContext)
  const { active, select } = useTabsTrigger(value, disabled)
  const line = variant === 'line'
  return (
    <View
      className={cn(
        'relative flex flex-1 items-center justify-center transition-colors',
        line ? 'h-11' : 'h-9 rounded-md px-3',
        disabled && 'opacity-50',
        className
      )}
      onClick={select}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
    >
      <Text className={cn('text-sm', active ? 'font-medium text-foreground' : 'text-muted-foreground')}>{children}</Text>
    </View>
  )
}

export function TabsContent({ value, className, children }: { value: string; className?: string; children?: any }) {
  const { value: current } = useTabs()
  if (current !== value) return null
  return <View className={cn('mt-3', className)}>{children}</View>
}
