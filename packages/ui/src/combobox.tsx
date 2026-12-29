import { Text, View } from '@tarojs/components'
import { useMemo, useState } from 'react'
import { useControllableState } from '@pocket-ui/core'
import { Icon } from '@pocket-ui/icons'

import { BottomSheet } from './bottom-sheet.js'
import { Input } from './input.js'
import { cn } from './cn.js'

export interface ComboboxOption {
  label: string
  value: string
  disabled?: boolean
  description?: string
}

export interface ComboboxProps {
  options: ComboboxOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  /** 浮层标题 */
  title?: string
  emptyText?: string
  disabled?: boolean
  /** 是否显示外边框（默认 true） */
  bordered?: boolean
  className?: string
}

/**
 * Combobox（移动端形态）：页面上的框只是触发器；点击后 BottomSheet 浮层里是
 * 搜索输入 + 可过滤选项列表。使用页面的 usingComponents 需注册 pocket-sheet。
 */
export function Combobox({
  options,
  value,
  defaultValue = '',
  onValueChange,
  placeholder = '请选择',
  title = '请选择',
  emptyText = '无匹配项',
  disabled,
  bordered = true,
  className,
}: ComboboxProps) {
  const [current, setCurrent] = useControllableState<string>({ value, defaultValue, onChange: onValueChange })
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const selected = options.find((o) => o.value === current)

  const q = query.trim().toLowerCase()
  const filtered = useMemo(
    () => options.filter((o) => !q || o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)),
    [options, q]
  )

  return (
    <View className={cn('w-full', className)}>
      <View
        className={cn(
          'flex h-12 w-full items-center justify-between rounded-md bg-background px-3',
          bordered ? 'border border-input' : '',
          disabled && 'opacity-50'
        )}
        hoverClass={disabled ? 'none' : 'pp-btn-outline'}
        hoverStartTime={10}
        hoverStayTime={60}
        onClick={() => {
          if (disabled) return
          setQuery('')
          setOpen(true)
        }}
      >
        <Text className={cn('text-base', selected ? 'text-foreground' : 'text-muted-foreground')}>
          {selected?.label ?? placeholder}
        </Text>
        <Icon name='chevron-down' size={18} className='text-muted-foreground' />
      </View>
      <BottomSheet open={open} onOpenChange={setOpen} title={title}>
        <View className='mt-1 flex flex-col gap-2'>
          <View className='flex h-12 items-center gap-2 rounded-md border border-input bg-background px-3'>
            <Icon name='search' size={16} className='text-muted-foreground' />
            <View className='min-w-0 flex-1'>
              <Input
                value={query}
                placeholder='搜索…'
                onValueChange={setQuery}
                bordered={false}
                className='h-11 px-0'
              />
            </View>
          </View>
          <View className='flex flex-col'>
            {filtered.length === 0 ? (
              <View className='flex h-16 items-center justify-center'>
                <Text className='text-sm text-muted-foreground'>{emptyText}</Text>
              </View>
            ) : (
              filtered.map((o) => {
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
                    onClick={() => {
                      if (o.disabled) return
                      setCurrent(o.value)
                      setOpen(false)
                    }}
                  >
                    <View className='flex flex-col'>
                      <Text className={cn('text-base text-foreground', active && 'font-medium')}>{o.label}</Text>
                      {o.description ? <Text className='text-xs text-muted-foreground'>{o.description}</Text> : null}
                    </View>
                    {active ? <Icon name='check' size={18} className='text-primary' /> : null}
                  </View>
                )
              })
            )}
          </View>
        </View>
      </BottomSheet>
    </View>
  )
}
