import { Text, View } from '@tarojs/components'

import { Avatar } from './avatar.js'
import { cn } from './cn.js'

export interface MessageProps {
  role?: 'user' | 'assistant' | 'system'
  /** 自定义头像节点；不传按 role 给回退字头像 */
  avatar?: any
  name?: string
  time?: string
  footer?: any
  className?: string
  children?: any
}

/** Message：对话消息容器（user 靠右 / assistant 靠左，含头像、名字/时间、footer） */
export function Message({ role = 'assistant', avatar, name, time, footer, className, children }: MessageProps) {
  const isUser = role === 'user'
  return (
    <View className={cn('flex w-full gap-2', isUser ? 'flex-row-reverse' : 'flex-row', className)}>
      <View className='shrink-0'>
        {avatar ?? <Avatar fallback={isUser ? '我' : 'AI'} className='h-8 w-8' />}
      </View>
      <View className={cn('flex min-w-0 flex-1 flex-col gap-1', isUser ? 'items-end' : 'items-start')}>
        {name || time ? (
          <View className={cn('flex items-center gap-2', isUser ? 'flex-row-reverse' : 'flex-row')}>
            {name ? <Text className='text-xs font-medium text-foreground'>{name}</Text> : null}
            {time ? <Text className='text-xs text-muted-foreground'>{time}</Text> : null}
          </View>
        ) : null}
        <View className={cn('flex w-full flex-col gap-1', isUser ? 'items-end' : 'items-start')}>{children}</View>
        {footer ? <View className={isUser ? 'flex justify-end' : ''}>{footer}</View> : null}
      </View>
    </View>
  )
}
