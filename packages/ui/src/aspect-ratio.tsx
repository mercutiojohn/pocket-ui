import { View } from '@tarojs/components'

import { cn } from './cn.js'

export interface AspectRatioProps {
  ratio?: number
  className?: string
  children?: any
}

export function AspectRatio({ ratio = 1, className, children }: AspectRatioProps) {
  return (
    <View className={cn('relative w-full', className)} style={`padding-bottom:${100 / ratio}%`}>
      <View className='absolute inset-0'>{children}</View>
    </View>
  )
}
