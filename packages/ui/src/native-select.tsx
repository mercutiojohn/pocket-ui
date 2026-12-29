import { Picker, Text, View } from '@tarojs/components'
import { useState } from 'react'
import { Icon } from '@pocket-ui/icons'

import type { SelectOption } from './select.js'
import { cn } from './cn.js'

export interface NativeSelectProps {
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  bordered?: boolean
  className?: string
}

/** Native Select：Taro Picker（小程序原生滚轮选择器）封装，样式与 Select 触发器一致 */
export function NativeSelect({
  options,
  value,
  defaultValue = '',
  onValueChange,
  placeholder = '请选择',
  disabled,
  bordered = true,
  className,
}: NativeSelectProps) {
  const [inner, setInner] = useState(defaultValue)
  const current = value ?? inner
  const selected = options.find((o) => o.value === current)
  const index = Math.max(
    0,
    options.findIndex((o) => o.value === current)
  )
  return (
    <Picker
      mode='selector'
      range={options}
      rangeKey='label'
      value={index}
      disabled={disabled}
      onChange={(e: any) => {
        const opt = options[Number(e.detail.value)]
        if (!opt) return
        if (value === undefined) setInner(opt.value)
        onValueChange?.(opt.value)
      }}
    >
      <View
        className={cn(
          'flex h-12 w-full items-center justify-between rounded-md bg-background px-3',
          bordered ? 'border border-input' : '',
          disabled && 'opacity-50',
          className
        )}
      >
        <Text className={cn('text-base', selected ? 'text-foreground' : 'text-muted-foreground')}>
          {selected?.label ?? placeholder}
        </Text>
        <Icon name='chevron-down' size={18} className='text-muted-foreground' />
      </View>
    </Picker>
  )
}
