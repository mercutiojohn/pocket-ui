import { Text, View } from '@tarojs/components'
import { useMemo, useState } from 'react'
import { Icon } from '@pocket-ui/icons'
import type { IconName } from '@pocket-ui/icons'

import { Kbd } from './kbd.js'
import { Input } from './input.js'
import { cn } from './cn.js'

export interface CommandItem {
  value: string
  label: string
  icon?: IconName
  group?: string
  keywords?: string
  shortcut?: string
  disabled?: boolean
}

export interface CommandProps {
  items: CommandItem[]
  onSelect?: (value: string, item: CommandItem) => void
  placeholder?: string
  emptyText?: string
  className?: string
}

/** Command：移动端命令面板（搜索框 + 分组列表 + 关键字过滤 + 快捷键提示） */
export function Command({ items, onSelect, placeholder = '输入命令或搜索…', emptyText = '没有匹配的结果', className }: CommandProps) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const filtered = useMemo(
    () =>
      items.filter((it) => {
        if (!q) return true
        const hay = `${it.label} ${it.value} ${it.keywords ?? ''} ${it.group ?? ''}`.toLowerCase()
        return hay.includes(q)
      }),
    [items, q]
  )
  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>()
    filtered.forEach((it) => {
      const g = it.group ?? ''
      const arr = map.get(g) ?? []
      arr.push(it)
      map.set(g, arr)
    })
    return Array.from(map.entries())
  }, [filtered])

  return (
    <View className={cn('w-full overflow-hidden rounded-xl border border-border bg-popover', className)}>
      <View className='flex h-12 items-center gap-2 border-b border-border px-3'>
        <Icon name='search' size={16} className='text-muted-foreground' />
        <View className='min-w-0 flex-1'>
          <Input
            value={query}
            placeholder={placeholder}
            onValueChange={setQuery}
            className='h-11 border-0 bg-transparent px-0'
          />
        </View>
      </View>
      <View className='max-h-80 overflow-y-auto p-1.5'>
        {groups.length === 0 ? (
          <View className='flex h-24 items-center justify-center'>
            <Text className='text-sm text-muted-foreground'>{emptyText}</Text>
          </View>
        ) : (
          groups.map(([group, list]) => (
            <View key={group || 'default'}>
              {group ? (
                <Text className='block px-2 pb-1 pt-2 text-xs font-medium text-muted-foreground'>{group}</Text>
              ) : null}
              {list.map((it) => (
                <View
                  key={it.value}
                  className={cn(
                    'flex h-11 items-center gap-2 rounded-md px-2',
                    it.disabled && 'opacity-50'
                  )}
                  hoverClass={it.disabled ? 'none' : 'pp-menu-item'}
                  hoverStartTime={10}
                  hoverStayTime={60}
                  onClick={() => {
                    if (!it.disabled) onSelect?.(it.value, it)
                  }}
                >
                  {it.icon ? <Icon name={it.icon} size={16} className='text-muted-foreground' /> : null}
                  <Text className='min-w-0 flex-1 text-sm text-popover-foreground'>{it.label}</Text>
                  {it.shortcut ? <Kbd>{it.shortcut}</Kbd> : null}
                </View>
              ))}
            </View>
          ))
        )}
      </View>
    </View>
  )
}
