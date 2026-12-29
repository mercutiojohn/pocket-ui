import { Text, View } from '@tarojs/components'
import { useState } from 'react'
import { Icon } from '@pocket-ui/icons'

import { BottomSheet } from './bottom-sheet.js'
import { cn } from './cn.js'

export interface SelectOption {
  label: string
  value: string
  disabled?: boolean
  description?: string
}

export interface SelectProps {
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  title?: string
  disabled?: boolean
  /** 是否显示外边框（默认 true） */
  bordered?: boolean
  className?: string
}

/**
 * Select（移动端形态）：触发器 + BottomSheet 选择浮层（列表 + 选中对勾）。
 * 使用页面的 usingComponents 需要注册：'pocket-sheet': '<path>/native/pocket-sheet/index'。
 */
export function Select({
  options,
  value,
  defaultValue = '',
  onValueChange,
  placeholder = '请选择',
  title = '请选择',
  disabled,
  bordered = true,
  className,
}: SelectProps) {
  const [inner, setInner] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const current = value ?? inner
  const selected = options.find((o) => o.value === current)

  const choose = (o: SelectOption) => {
    if (o.disabled) return
    if (value === undefined) setInner(o.value)
    onValueChange?.(o.value)
    setOpen(false)
  }

  return (
    <View>
      <View
        className={cn(
          'flex h-12 w-full items-center justify-between rounded-md bg-background px-3',
          bordered ? 'border border-input' : '',
          disabled && 'opacity-50',
          className
        )}
        hoverClass={disabled ? 'none' : 'pp-btn-outline'}
        hoverStartTime={10}
        hoverStayTime={60}
        onClick={() => {
          if (!disabled) setOpen(true)
        }}
      >
        <Text className={cn('text-base', selected ? 'text-foreground' : 'text-muted-foreground')}>
          {selected?.label ?? placeholder}
        </Text>
        <Icon name='chevron-down' size={18} className='text-muted-foreground' />
      </View>
      <BottomSheet open={open} onOpenChange={setOpen} title={title}>
        <View className='mt-1 flex flex-col'>
          {options.map((o) => {
            const active = o.value === current
            return (
              <View
                key={o.value}
                className={cn(
                  'flex min-h-12 items-center justify-between rounded-md px-2',
                  o.disabled && 'opacity-50'
                )}
                hoverClass={o.disabled ? 'none' : 'pp-menu-item'}
                hoverStartTime={10}
                hoverStayTime={60}
                onClick={() => choose(o)}
              >
                <View className='flex flex-col'>
                  <Text className={cn('text-base text-foreground', active && 'font-medium')}>{o.label}</Text>
                  {o.description ? <Text className='text-xs text-muted-foreground'>{o.description}</Text> : null}
                </View>
                {active ? <Icon name='check' size={18} className='text-primary' /> : null}
              </View>
            )
          })}
        </View>
      </BottomSheet>
    </View>
  )
}
