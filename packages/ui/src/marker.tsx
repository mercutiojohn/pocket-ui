import { Text, View } from '@tarojs/components'
import { Icon } from '@pocket-ui/icons'
import type { IconName } from '@pocket-ui/icons'

import { cn } from './cn.js'

export interface MarkerProps {
  children?: any
  icon?: IconName
  variant?: 'default' | 'muted'
  /** 两侧是否画分隔线（默认 true，做带标签分隔条） */
  dividers?: boolean
  className?: string
}

/** Marker：对话内联标记（系统注记/日期分隔/状态：「今天」「已读」「已思考 3 步」） */
export function Marker({ children, icon, variant = 'default', dividers = true, className }: MarkerProps) {
  return (
    <View className={cn('flex w-full items-center gap-2 py-1', className)}>
      {dividers ? <View className='h-px flex-1 bg-border' /> : null}
      <View
        className={cn(
          'flex items-center gap-1 rounded-full border border-border px-2 py-0.5',
          variant === 'muted' ? 'bg-transparent' : 'bg-muted'
        )}
      >
        {icon ? <Icon name={icon} size={12} className='text-muted-foreground' /> : null}
        <Text className='text-xs text-muted-foreground'>{children}</Text>
      </View>
      {dividers ? <View className='h-px flex-1 bg-border' /> : null}
    </View>
  )
}
