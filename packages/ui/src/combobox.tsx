import { Text, View } from '@tarojs/components'
import { useMemo, useState } from 'react'
import { useControllableState } from '@pocket-ui/core'
import { Icon } from '@pocket-ui/icons'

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
  emptyText?: string
  bordered?: boolean
  className?: string
}

/** Combobox：输入框 + 可搜索下拉列表（输入过滤；选择后回填 label） */
export function Combobox({
  options,
  value,
  defaultValue = '',
  onValueChange,
  placeholder = '搜索或选择…',
  emptyText = '无匹配项',
  bordered = true,
  className,
}: ComboboxProps) {
  const [current, setCurrent] = useControllableState<string>({ value, defaultValue, onChange: onValueChange })
  const selected = options.find((o) => o.value === current)
  const [query, setQuery] = useState(selected?.label ?? '')
  const [open, setOpen] = useState(false)

  const q = query.trim().toLowerCase()
  const filtered = useMemo(
    () => options.filter((o) => !q || o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)),
    [options, q]
  )

  return (
    <View className={cn('relative w-full', className)}>
      <View className={cn('flex h-12 w-full items-center gap-2 rounded-md bg-background px-3', bordered ? 'border border-input' : '')}>
        <Icon name='search' size={16} className='text-muted-foreground' />
        <View className='min-w-0 flex-1'>
          <Input
            value={query}
            placeholder={placeholder}
            onValueChange={(v) => {
              setQuery(v)
              setOpen(true)
            }}
            className='h-11 border-0 bg-transparent px-0'
          />
        </View>
        <View
          className='flex h-11 w-11 items-center justify-center'
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name='chevron-down' size={16} className='text-muted-foreground' />
        </View>
      </View>
      {open ? (
        <View className='absolute left-0 right-0 z-30 mt-1 overflow-hidden rounded-md border border-border bg-popover p-1 shadow-lg' style='top:100%'>
          {filtered.length === 0 ? (
            <View className='flex h-12 items-center justify-center'>
              <Text className='text-sm text-muted-foreground'>{emptyText}</Text>
            </View>
          ) : (
            filtered.map((o) => {
              const active = o.value === current
              return (
                <View
                  key={o.value}
                  className={cn('flex min-h-11 items-center justify-between rounded-md px-2', o.disabled && 'opacity-50')}
                  hoverClass={o.disabled ? 'none' : 'pp-menu-item'}
                  hoverStartTime={10}
                  hoverStayTime={60}
                  onClick={() => {
                    if (o.disabled) return
                    setCurrent(o.value)
                    setQuery(o.label)
                    setOpen(false)
                  }}
                >
                  <View className='flex flex-col'>
                    <Text className={cn('text-sm text-popover-foreground', active && 'font-medium')}>{o.label}</Text>
                    {o.description ? <Text className='text-xs text-muted-foreground'>{o.description}</Text> : null}
                  </View>
                  {active ? <Icon name='check' size={16} className='text-primary' /> : null}
                </View>
              )
            })
          )}
        </View>
      ) : null}
    </View>
  )
}
