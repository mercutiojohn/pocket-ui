import { RootPortal, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useRef, useState } from 'react'
import { useOverlay } from '@pocket-ui/primitives'
import { useThemeClassName } from '@pocket-ui/adapter-taro'
import { Icon } from '@pocket-ui/icons'
import type { IconName } from '@pocket-ui/icons'

import type { AnchorRect } from './popover.js'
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
  /** 位置：bottom 底部菜单（默认）/ anchor 贴元素弹出（shadcn 风格） */
  placement?: 'bottom' | 'anchor'
  className?: string
  children?: any
}

/**
 * Context Menu（移动端形态）：长按 / 点击三点按钮触发。
 * placement=bottom（默认）从底部弹出；placement=anchor 测量触发元素后贴在元素下方/上方（shadcn 位置绑定）。
 * overlay 逻辑（退场 + 滚动锁 + Esc/遮罩关闭）来自 primitives/useOverlay。
 */
export function ContextMenu({
  items,
  onSelect,
  disabled,
  trigger = 'longpress',
  placement = 'bottom',
  className,
  children,
}: ContextMenuProps) {
  const [open, setOpen] = useState(false)
  const [anchor, setAnchor] = useState<AnchorRect | null>(null)
  const idRef = useRef(`p-ctx-${Math.random().toString(36).slice(2, 8)}`)
  const { mounted, exiting, catchMove, close } = useOverlay({ open, onOpenChange: setOpen, motionMs: MOTION_MS })
  const themeCls = useThemeClassName()

  const openMenu = () => {
    if (disabled) return
    if (placement === 'anchor') {
      Taro.createSelectorQuery()
        .select(`#${idRef.current}`)
        .boundingClientRect((r: any) => {
          if (r) setAnchor({ left: r.left, top: r.top, width: r.width, height: r.height })
          setOpen(true)
        })
        .exec()
    } else {
      setOpen(true)
    }
  }

  const itemList = (
    <View
      className={cn(
        'overflow-hidden rounded-lg border border-border bg-popover p-1.5 text-popover-foreground shadow-lg',
        placement === 'anchor' ? 'w-52' : '',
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
  )

  let menu: any = null
  if (mounted) {
    if (placement === 'bottom') {
      menu = (
        <View className={cn(themeCls, 'fixed inset-0 z-50')}>
          <View
            className={cn('absolute inset-0 bg-black/50', exiting ? 'pocket-overlay-exit' : 'pocket-overlay-enter')}
            catchMove={catchMove}
            onClick={close}
          />
          <View className='absolute inset-x-0 px-3' style='bottom:calc(env(safe-area-inset-bottom) + 12px)'>
            {itemList}
          </View>
        </View>
      )
    } else if (anchor) {
      const sys = Taro.getSystemInfoSync()
      const winW = sys.windowWidth || 375
      const winH = sys.windowHeight || 667
      const width = 208
      const left = Math.max(8, Math.min(anchor.left, winW - width - 8))
      const estimatedHeight = Math.min(items.length * 48 + 16, 320)
      const above = anchor.top + anchor.height + estimatedHeight + 8 > winH
      const top = above ? anchor.top - 6 : anchor.top + anchor.height + 6
      menu = (
        <View className={cn(themeCls, 'fixed inset-0 z-50')}>
          <View className='absolute inset-0' catchMove={catchMove} onClick={close} />
          <View
            className='absolute z-10'
            style={`left:${left}px;top:${top}px${above ? ';margin-top:-100%' : ''}`}
          >
            {itemList}
          </View>
        </View>
      )
    }
  }

  return (
    <View
      id={idRef.current}
      className={className}
      onLongPress={() => {
        if (trigger !== 'click') openMenu()
      }}
      onClick={() => {
        if (trigger !== 'longpress') openMenu()
      }}
    >
      {children}
      {menu ? (isWeapp ? <RootPortal>{menu}</RootPortal> : menu) : null}
    </View>
  )
}
