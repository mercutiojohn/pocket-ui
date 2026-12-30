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

// 组内分隔线：0.5px 发丝线（纯 Tailwind，颜色走 --border token）
const GROUP_DIVIDER =
  "before:absolute before:inset-x-4 before:top-0 before:z-[2] before:h-px before:origin-top before:scale-y-50 before:bg-border before:content-['']"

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

  // 底部菜单：按「常规 / 危险」与 separatorBefore 分组（一组一张白色卡片，组内发丝线分隔）
  const groups: ContextMenuItem[][] = []
  let group: ContextMenuItem[] = []
  items.forEach((item) => {
    const splitByKind = group.length > 0 && !!item.destructive !== !!group[0]!.destructive
    if (group.length > 0 && (item.separatorBefore || splitByKind)) {
      groups.push(group)
      group = []
    }
    group.push(item)
  })
  if (group.length) groups.push(group)

  const handleSelect = (item: ContextMenuItem) => {
    if (item.disabled) return
    onSelect?.(item.value ?? item.label ?? '')
    close()
  }

  const itemRow = (item: ContextMenuItem, idx: number, dense: boolean) => (
    <View
      key={item.value ?? idx}
      className={cn(
        'relative flex items-center',
        dense ? 'h-12 gap-2 rounded-md px-3' : 'h-14 gap-3 px-4',
        !dense && idx > 0 && GROUP_DIVIDER,
        item.disabled && 'opacity-50'
      )}
      hoverClass={item.disabled ? 'none' : 'pp-menu-item'}
      hoverStartTime={10}
      hoverStayTime={60}
      onClick={() => handleSelect(item)}
    >
      {item.icon ? (
        <Icon
          name={item.icon}
          size={dense ? 16 : 20}
          className={item.destructive ? 'text-destructive' : dense ? 'text-muted-foreground' : 'text-foreground'}
        />
      ) : null}
      <Text
        className={cn(
          dense ? 'text-sm' : 'text-base',
          item.destructive ? 'text-destructive' : dense ? 'text-popover-foreground' : 'text-foreground'
        )}
      >
        {item.label}
      </Text>
    </View>
  )

  const anchorList = (
    <View
      className={cn(
        'w-52 overflow-hidden rounded-lg border border-border bg-popover p-1.5 text-popover-foreground shadow-lg',
        exiting ? 'pocket-dialog-exit' : 'pocket-dialog-enter'
      )}
    >
      {items.map((item, idx) => (
        <View key={item.value ?? idx}>
          {item.separatorBefore && idx > 0 ? <View className='-mx-1.5 my-1 h-px bg-border' /> : null}
          {itemRow(item, idx, true)}
        </View>
      ))}
    </View>
  )

  const bottomSheet = (
    <View
      className={cn(
        'absolute bottom-0 left-0 right-0 flex flex-col gap-2 rounded-t-xl bg-muted px-2.5 pt-2.5',
        exiting ? 'pocket-sheet-exit' : 'pocket-sheet-enter'
      )}
      style='padding-bottom:calc(env(safe-area-inset-bottom) + 10px)'
      catchMove
    >
      {groups.map((g, gi) => (
        <View key={gi} className='overflow-hidden rounded-md bg-background'>
          {g.map((item, idx) => itemRow(item, idx, false))}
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
          {bottomSheet}
        </View>
      )
    } else if (anchor) {
      const sys = Taro.getSystemInfoSync()
      const winW = sys.windowWidth || 375
      const winH = sys.windowHeight || 667
      const width = 208
      const left = Math.max(8, Math.min(anchor.left, winW - width - 8))
      const estimatedHeight = Math.min(items.length * 48 + items.filter((i) => i.separatorBefore).length * 8 + 16, 340)
      const above = anchor.top + anchor.height + estimatedHeight + 8 > winH
      const top = above ? anchor.top - 6 : anchor.top + anchor.height + 6
      menu = (
        <View className={cn(themeCls, 'fixed inset-0 z-50')}>
          <View className='absolute inset-0' catchMove={catchMove} onClick={close} />
          <View
            className='absolute z-10'
            style={`left:${left}px;top:${top}px${above ? ';margin-top:-100%' : ''}`}
          >
            {anchorList}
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
