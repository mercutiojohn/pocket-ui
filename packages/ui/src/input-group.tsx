import { View } from '@tarojs/components'
import { Icon } from '@pocket-ui/icons'
import type { IconName } from '@pocket-ui/icons'

import { Input } from './input.js'
import type { InputProps } from './input.js'
import { cn } from './cn.js'

export interface InputGroupProps {
  /** 左侧图标或自定义 addon */
  icon?: IconName
  prefix?: any
  suffix?: any
  /** 是否显示外边框（默认 true） */
  bordered?: boolean
  className?: string
  children?: any
}

/** Input Group：输入控件容器（图标/前后缀 addon） */
export function InputGroup({ icon, prefix, suffix, bordered = true, className, children }: InputGroupProps) {
  return (
    <View className={cn('flex h-12 w-full items-center gap-2 rounded-md bg-background px-3', bordered ? 'border border-input' : '', className)}>
      {icon ? <Icon name={icon} size={16} className='text-muted-foreground' /> : null}
      {prefix ? <View className='flex items-center'>{prefix}</View> : null}
      {children}
      {suffix ? <View className='flex items-center'>{suffix}</View> : null}
    </View>
  )
}

/** 无边框输入（放进 InputGroup 内用） */
export function InputGroupInput({ className, ...rest }: InputProps) {
  return <Input {...rest} bordered={false} className={cn('h-11 min-w-0 flex-1', className)} />
}
