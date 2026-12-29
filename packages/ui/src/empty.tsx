import { Text, View } from '@tarojs/components'
import { Icon } from '@pocket-ui/icons'
import type { IconName } from '@pocket-ui/icons'

import { cn } from './cn.js'

export interface EmptyProps {
  icon?: IconName
  title?: string
  description?: string
  className?: string
  children?: any
}

export function Empty({ icon = 'inbox', title = '暂无内容', description, className, children }: EmptyProps) {
  return (
    <View className={cn('flex flex-col items-center justify-center gap-2 py-8 text-center', className)}>
      <Icon name={icon} size={32} className='text-muted-foreground' />
      <Text className='block text-sm font-medium text-foreground'>{title}</Text>
      {description ? <Text className='block text-xs text-muted-foreground'>{description}</Text> : null}
      {children}
    </View>
  )
}
