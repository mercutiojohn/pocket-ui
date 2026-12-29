import { Text, View } from '@tarojs/components'
import { useState } from 'react'
import { useControllableState } from '@pocket-ui/core'
import { Icon } from '@pocket-ui/icons'
import type { IconName } from '@pocket-ui/icons'

import { SideSheet } from './side-sheet.js'
import { cn } from './cn.js'

export interface SidebarItem {
  label: string
  value: string
  icon?: IconName
  badge?: string
}

export interface SidebarProps {
  items: SidebarItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  title?: string
  /** 抽屉从哪侧展开（默认左；右用于筛选/工具类面板） */
  side?: 'left' | 'right'
  /** 自定义触发内容；默认渲染汉堡按钮 */
  trigger?: any
  className?: string
}

/** Sidebar（移动端形态）：触发器 + 左/右侧抽屉（SideSheet）导航 */
export function Sidebar({ items, value, defaultValue = '', onValueChange, title = '导航', side = 'left', trigger, className }: SidebarProps) {
  const [current, setCurrent] = useControllableState<string>({ value, defaultValue, onChange: onValueChange })
  const [open, setOpen] = useState(false)
  return (
    <View className={className} onClick={() => setOpen(true)}>
      <View
        className='flex h-11 w-11 items-center justify-center rounded-md border border-input bg-background'
        hoverClass='pp-btn-outline'
        hoverStartTime={10}
        hoverStayTime={60}
      >
        {trigger ?? <Icon name='menu' size={20} className='text-foreground' />}
      </View>
      <SideSheet open={open} onOpenChange={setOpen} side={side} title={title}>
        <View className='flex flex-col gap-1'>
          {items.map((it) => {
            const active = it.value === current
            return (
              <View
                key={it.value}
                className={cn('flex min-h-12 items-center gap-2 rounded-md px-3', active ? 'bg-accent' : '')}
                hoverClass='pp-menu-item'
                hoverStartTime={10}
                hoverStayTime={60}
                onClick={() => {
                  setCurrent(it.value)
                  setOpen(false)
                }}
              >
                {it.icon ? (
                  <Icon name={it.icon} size={18} className={active ? 'text-accent-foreground' : 'text-muted-foreground'} />
                ) : null}
                <Text className={cn('flex-1 text-sm', active ? 'font-medium text-accent-foreground' : 'text-foreground')}>
                  {it.label}
                </Text>
                {it.badge ? <Text className='text-xs text-muted-foreground'>{it.badge}</Text> : null}
              </View>
            )
          })}
        </View>
      </SideSheet>
    </View>
  )
}
