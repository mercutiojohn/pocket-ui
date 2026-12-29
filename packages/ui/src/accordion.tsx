import { Text, View } from '@tarojs/components'
import { AccordionItemState, AccordionRoot, useAccordionItem } from '@pocket-ui/primitives'
import type { AccordionType } from '@pocket-ui/primitives'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

export interface AccordionProps {
  type?: AccordionType
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (values: string[]) => void
  className?: string
  children?: any
}

/** 样式层：无头状态来自 @pocket-ui/primitives 的 AccordionRoot */
export function Accordion({ type = 'single', value, defaultValue, onValueChange, className, children }: AccordionProps) {
  return (
    <AccordionRoot type={type} value={value} defaultValue={defaultValue} onValueChange={onValueChange}>
      <View className={cn('w-full', className)}>{children}</View>
    </AccordionRoot>
  )
}

export function AccordionItem({ value, className, children }: { value: string; className?: string; children?: any }) {
  return (
    <AccordionItemState value={value}>
      <View className={cn('border-b border-border', className)}>{children}</View>
    </AccordionItemState>
  )
}

export function AccordionTrigger({ className, children }: { className?: string; children?: any }) {
  const { open, toggle } = useAccordionItem()
  return (
    <View
      className={cn('flex min-h-11 items-center justify-between py-3', className)}
      onClick={toggle}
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
  const { open } = useAccordionItem()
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
