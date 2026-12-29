import { View } from '@tarojs/components'

import { cn } from './cn.js'

export interface ProgressProps {
  /** 0-100 */
  value?: number
  className?: string
}

export function Progress({ value = 0, className }: ProgressProps) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <View className={cn('relative h-2 w-full overflow-hidden rounded-full bg-muted', className)}>
      <View className='h-full rounded-full bg-primary transition-all' style={`width:${pct}%`} />
    </View>
  )
}
