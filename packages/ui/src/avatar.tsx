import { Image, Text, View } from '@tarojs/components'

import { cn } from './cn.js'

export interface AvatarProps {
  src?: string
  alt?: string
  fallback?: string
  className?: string
}

export function Avatar({ src, alt, fallback, className }: AvatarProps) {
  return (
    <View className={cn('flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted', className)}>
      {src ? (
        <Image className='h-full w-full' src={src} mode='aspectFill' />
      ) : (
        <Text className='text-sm font-medium text-muted-foreground'>{fallback ?? (alt ? alt.slice(0, 1) : '?')}</Text>
      )}
    </View>
  )
}
