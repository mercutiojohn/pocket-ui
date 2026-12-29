import { View } from '@tarojs/components'
import { CollapsibleState, useCollapsible } from '@pocket-ui/primitives'

import { cn } from './cn.js'

export interface CollapsibleProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  children?: any
}

/** 样式层：无头状态来自 @pocket-ui/primitives 的 CollapsibleState */
export function Collapsible({ className, children, ...state }: CollapsibleProps) {
  return (
    <CollapsibleState {...state}>
      <View className={className}>{children}</View>
    </CollapsibleState>
  )
}

export function CollapsibleTrigger({ className, children }: { className?: string; children?: any }) {
  const ctx = useCollapsible()
  return (
    <View
      className={cn('flex min-h-11 items-center justify-between', className)}
      onClick={ctx.toggle}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
    >
      {children}
    </View>
  )
}

export function CollapsibleContent({ className, children }: { className?: string; children?: any }) {
  const ctx = useCollapsible()
  return (
    <View
      className='grid overflow-hidden'
      style={`grid-template-rows:${ctx.open ? '1fr' : '0fr'};transition:grid-template-rows 240ms cubic-bezier(0.32,0.72,0,1)`}
    >
      <View className='min-h-0 overflow-hidden'>
        <View className={className}>{children}</View>
      </View>
    </View>
  )
}
