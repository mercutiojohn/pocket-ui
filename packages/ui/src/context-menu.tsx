import { RootPortal, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { useOverlay } from '@pocket-ui/primitives'
import { Icon } from '@pocket-ui/icons'
import type { IconName } from '@pocket-ui/icons'

import { cn } from './cn.js'

const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP
const MOTION_MS = 200

export interface ContextMenuItem {
  label?: string
  value?: string
  icon?: IconName
  destructive?: boolean
  disabled?: boolean
  /** 该项之前插入一条分隔线 */
  separatorBefore?: boolean
}

export interface ContextMenuProps {
  items: ContextMenuItem[]
  onSelect?: (value: string) => void
  disabled?: boolean
  /** 触发方式：longpress 长按（默认）/ click 点击（如三个点按钮）/ both */
  trigger?: 'longpress' | 'click' | 'both'
  className?: string
  children?: any
}

/**
 * Context Menu（移动端形态：长按 / 点击三点按钮 → 底部浮层菜单）。
 * overlay 逻辑（退场 + 滚动锁 + Esc/遮罩关闭）来自 primitives/useOverlay。
 */
export function ContextMenu({ items, onSelect, disabled, trigger = 'longpress', className, children }: ContextMenuProps) {
  const [open, setOpen] = useState(false)
  const { mounted, exiting, catchMove, close } = useOverlay({ open, onOpenChange: setOpen, motionMs: MOTION_MS })

  const menu = mounted ? (
    <View className='fixed inset-0 z-50'>
      <View
        className={cn('absolute inset-0 bg-black/50', exiting ? 'pocket-overlay-exit' : 'pocket-overlay-enter')}
        catchMove={catchMove}
        onClick={close}
      />
      <View className='absolute inset-x-0 px-3' style='bottom:calc(env(safe-area-inset-bottom) + 12px)'>
        <View
          className={cn(
            'overflow-hidden rounded-lg border border-border bg-popover p-1.5 text-popover-foreground shadow-lg',
            exiting ? 'pocket-dialog-exit' : 'pocket-dialog-enter'
          )}
        >
          {items.map((item, idx) => (
            <View key={item.value ?? idx}>
              {item.separatorBefore ? <View className='my-1 h-px w-full bg-border' /> : null}
              <View
                className={cn('flex h-12 items-center gap-2 rounded-md px-3', item.disabled ? 'opacity-50' : '')}
                hoverClass={item.disabled ? 'none' : 'pp-menu-item'}
                hoverStartTime={10}
                hoverStayTime={60}
                onClick={() => {
                  if (item.disabled) return
                  onSelect?.(item.value ?? item.label ?? '')
                  close()
                }}
              >
                {item.icon ? (
                  <Icon
                    name={item.icon}
                    size={16}
                    className={item.destructive ? 'text-destructive' : 'text-muted-foreground'}
                  />
                ) : null}
                <Text className={cn('text-sm', item.destructive ? 'text-destructive' : 'text-popover-foreground')}>
                  {item.label}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  ) : null

  return (
    <View
      className={className}
      onLongPress={() => {
        if (!disabled && trigger !== 'click') setOpen(true)
      }}
      onClick={() => {
        if (!disabled && trigger !== 'longpress') setOpen(true)
      }}
    >
      {children}
      {mounted ? (isWeapp ? <RootPortal>{menu}</RootPortal> : menu) : null}
    </View>
  )
}
