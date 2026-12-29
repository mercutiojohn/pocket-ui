import { View } from '@tarojs/components'

import { cn } from './cn.js'

export interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return <View className={cn('animate-pulse rounded-md bg-muted', className ?? 'h-4 w-24')} />
}
