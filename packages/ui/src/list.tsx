import { Text, View } from '@tarojs/components'
import { Children, cloneElement, isValidElement } from 'react'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

export interface ListProps {
  className?: string
  children?: any
}

/** 列表容器：圆角卡片 + 分隔线（自动给最后一个 ListItem 去底边） */
export function List({ className, children }: ListProps) {
  const arr = Children.toArray(children)
  return (
    <View className={cn('overflow-hidden rounded-lg border border-border bg-card', className)}>
      {arr.map((child, i) =>
        isValidElement(child) ? cloneElement(child as any, { __last: i === arr.length - 1 }) : child
      )}
    </View>
  )
}

export interface ListItemProps {
  title?: string
  description?: string
  /** 右侧附加纯文本（如状态/数量；复杂内容用 right slot） */
  extra?: string
  /** 右侧任意 slot：Button / Switch / Checkbox / ContextMenu(三个点) / 纯文本 等 */
  right?: any
  /** 左侧 slot（图标 / Checkbox 等） */
  leading?: any
  showArrow?: boolean
  disabled?: boolean
  className?: string
  /** 只有传了 onClick 才视为可点行（有按压底色反馈 + 右侧箭头常配） */
  onClick?: () => void
  /** 由 List 注入 */
  __last?: boolean
  children?: any
}

/** 列表项：最小 56px 触控行 + 标题/描述/右侧扩展，按压仅底色反馈 */
export function ListItem({
  title,
  description,
  extra,
  right,
  leading,
  showArrow,
  disabled,
  className,
  onClick,
  __last,
  children,
}: ListItemProps) {
  const pressable = !!onClick && !disabled
  return (
    <View
      className={cn(
        'flex min-h-14 items-center justify-between gap-3 px-4 py-2.5',
        !__last && 'border-b border-border',
        disabled && 'opacity-50',
        className
      )}
      hoverClass={pressable ? 'pp-row' : 'none'}
      hoverStartTime={10}
      hoverStayTime={60}
      onClick={() => {
        if (pressable) onClick?.()
      }}
    >
      {leading ? <View className='flex items-center'>{leading}</View> : null}
      <View className='flex min-w-0 flex-1 flex-col'>
        {title ? <Text className='text-sm font-medium text-card-foreground'>{title}</Text> : null}
        {description ? <Text className='mt-0.5 text-xs text-muted-foreground'>{description}</Text> : null}
        {children}
      </View>
      <View className='flex items-center gap-2'>
        {extra ? <Text className='text-xs text-muted-foreground'>{extra}</Text> : null}
        {right}
        {showArrow ? <Icon name='chevron-right' size={16} className='text-muted-foreground' /> : null}
      </View>
    </View>
  )
}
