import { ScrollView } from '@tarojs/components'

import { cn } from './cn.js'

export interface ScrollAreaProps {
  className?: string
  children?: any
}

/** 滚动区域（基于 Taro ScrollView；默认高度 h-40，可按需覆盖） */
export function ScrollArea({ className, children }: ScrollAreaProps) {
  return (
    <ScrollView scrollY className={cn('w-full overflow-y-auto', className ?? 'h-40')}>
      {children}
    </ScrollView>
  )
}
