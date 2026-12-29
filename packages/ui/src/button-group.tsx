import { View } from '@tarojs/components'

import { cn } from './cn.js'

/** 按钮组（移动端形态：横向排列 + 均匀间距；桌面版的分隔线合并样式在触屏上易误触，不采用） */
export function ButtonGroup({ className, children }: { className?: string; children?: any }) {
  return <View className={cn('inline-flex flex-wrap items-center gap-2', className)}>{children}</View>
}
