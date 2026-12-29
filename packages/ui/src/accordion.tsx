import { Text, View } from '@tarojs/components'
import { createContext, useContext, useMemo, useState } from 'react'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

interface AccordionContextValue {
  openValues: string[]
  toggle: (value: string) => void
}

const AccordionContext = createContext<AccordionContextValue | null>(null)
const ItemContext = createContext<string>('')

export interface AccordionProps {
  /** single 手风琴互斥；multiple 可多开 */
  type?: 'single' | 'multiple'
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (values: string[]) => void
  className?: string
  children?: any
}

export function Accordion({ type = 'single', value, defaultValue = [], onValueChange, className, children }: AccordionProps) {
  const [inner, setInner] = useState<string[]>(defaultValue)
  const openValues = value ?? inner
  const ctx = useMemo<AccordionContextValue>(
    () => ({
      openValues,
      toggle: (v: string) => {
        const isOpen = openValues.includes(v)
        let next: string[]
        if (type === 'multiple') {
          next = isOpen ? openValues.filter((x) => x !== v) : [...openValues, v]
        } else {
          next = isOpen ? [] : [v]
        }
        if (value === undefined) setInner(next)
        onValueChange?.(next)
      },
    }),
    [openValues, type, value, onValueChange]
  )
  return (
    <AccordionContext.Provider value={ctx}>
      <View className={cn('w-full', className)}>{children}</View>
    </AccordionContext.Provider>
  )
}

export function AccordionItem({ value, className, children }: { value: string; className?: string; children?: any }) {
  return (
    <ItemContext.Provider value={value}>
      <View className={cn('border-b border-border', className)}>{children}</View>
    </ItemContext.Provider>
  )
}

export function AccordionTrigger({ className, children }: { className?: string; children?: any }) {
  const ctx = useContext(AccordionContext)
  const value = useContext(ItemContext)
  if (!ctx) throw new Error('AccordionTrigger must be used within <Accordion>')
  const open = ctx.openValues.includes(value)
  return (
    <View
      className={cn('flex min-h-11 items-center justify-between py-3', className)}
      onClick={() => ctx.toggle(value)}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
    >
      <Text className='text-sm font-medium text-foreground'>{children}</Text>
      <View className={cn('transition-transform', open ? 'rotate-180' : '')}>
        <Icon name='chevron-down' size={16} className='text-muted-foreground' />
      </View>
    </View>
  )
}

export function AccordionContent({ className, children }: { className?: string; children?: any }) {
  const ctx = useContext(AccordionContext)
  const value = useContext(ItemContext)
  if (!ctx) throw new Error('AccordionContent must be used within <Accordion>')
  const open = ctx.openValues.includes(value)
  return (
    <View
      className='grid overflow-hidden'
      style={`grid-template-rows:${open ? '1fr' : '0fr'};transition:grid-template-rows 240ms cubic-bezier(0.32,0.72,0,1)`}
    >
      <View className='min-h-0 overflow-hidden'>
        <View className={cn('pb-3', className)}>{children}</View>
      </View>
    </View>
  )
}
