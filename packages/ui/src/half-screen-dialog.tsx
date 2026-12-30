import { RootPortal, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useOverlay } from '@pocket-ui/primitives'
import { useThemeClassName } from '@pocket-ui/adapter-taro'
import { Icon } from '@pocket-ui/icons'
import type { IconName } from '@pocket-ui/icons'
import type { ReactNode } from 'react'

import { Button } from './button.js'
import { cn } from './cn.js'

const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP
const MOTION_MS = 300

const PAD_X = 'padding-left:calc(24px + env(safe-area-inset-left));padding-right:calc(24px + env(safe-area-inset-right))'

// 图标按钮 44×44 隐形热区（WeUI .weui-wa-hotarea）
const HOT_AREA =
  "relative after:absolute after:left-1/2 after:top-1/2 after:z-10 after:h-11 after:w-11 after:-translate-x-1/2 after:-translate-y-1/2 after:content-['']"

export interface HalfScreenAction {
  label: string
  variant?: 'default' | 'primary' | 'destructive'
  disabled?: boolean
  onClick?: () => void
  /** 点击后自动关闭，默认 true */
  close?: boolean
}

export interface HalfScreenDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: ReactNode
  subtitle?: ReactNode
  /** Body 顶部描述（WeUI __desc：17px / 500 / FG-0） */
  description?: ReactNode
  /** 描述下方提示（WeUI __tips：14px / FG-2，padding-top 16） */
  tips?: ReactNode
  /** 左侧关闭按钮图标：close = X（默认）· slide-down = 向下箭头 */
  closeIcon?: 'close' | 'slide-down'
  /** 是否显示左侧关闭按钮，默认 true */
  showClose?: boolean
  /** 样式三/四：large（top:16px，max-height:none） */
  large?: boolean
  /** 样式五：顶部抓手（半屏 grab 样式） */
  grab?: boolean
  /** 样式二：底部固定操作栏 + 内容滚动 + 顶部 80px 渐隐 */
  fixedFooter?: boolean
  /** 自定义 header 左右内容（覆盖默认关闭按钮/操作组） */
  headerLeft?: ReactNode
  headerRight?: ReactNode
  /** 底部按钮区（1 个 = 184 宽，多个 = 136 宽 + 16 间距） */
  actions?: HalfScreenAction[]
  /** 按钮下方附加链接区（weui-link） */
  attachment?: ReactNode
  /** 完全自定义底部 */
  footer?: ReactNode
  className?: string
  children?: ReactNode
  maskClosable?: boolean
}

export interface HalfScreenHeaderActionProps {
  /** icon 变体：搜索 / 更多等图标 */
  icon?: IconName
  /** link 变体："完成" 链接；primary 变体：xmini 主按钮（28px 高） */
  variant?: 'icon' | 'link' | 'primary'
  disabled?: boolean
  onClick?: () => void
  className?: string
  children?: ReactNode
}

/** 半屏弹窗 header 操作（WeUI __hd__action：图标 24px / 链接 15px / xmini 主按钮 14px·h28·r4） */
export function HalfScreenHeaderAction({
  icon,
  variant = 'icon',
  disabled,
  onClick,
  className,
  children,
}: HalfScreenHeaderActionProps) {
  const handle = disabled ? undefined : onClick
  if (variant === 'link') {
    return (
      <View
        className={cn('ml-4 flex h-11 shrink-0 items-center first:ml-0', HOT_AREA, disabled && 'opacity-50', className)}
        hoverClass={disabled ? undefined : 'pocket-pressed'}
        hoverStartTime={10}
        hoverStayTime={60}
        onClick={handle}
      >
        <Text className='text-sm leading-[1.4] text-primary'>{children}</Text>
      </View>
    )
  }
  if (variant === 'primary') {
    return (
      <Button
        size='sm'
        className={cn('relative ml-4 h-7 min-h-0 shrink-0 rounded-md px-3 py-0 text-sm first:ml-0', disabled && 'opacity-50', className)}
        disabled={disabled}
        onClick={handle}
      >
        {children}
      </Button>
    )
  }
  return (
    <View
      className={cn('ml-4 flex h-11 w-6 shrink-0 items-center justify-center first:ml-0', HOT_AREA, disabled && 'opacity-50', className)}
      hoverClass={disabled ? undefined : 'pocket-pressed'}
      hoverStartTime={10}
      hoverStayTime={60}
      onClick={handle}
    >
      {icon ? <Icon name={icon} size={20} className='text-card-foreground' /> : children}
    </View>
  )
}

/**
 * HalfScreenDialog（像素级复刻 weui.io/#half-screen-dialog 的 5 种形态）：
 * 面板：fixed 底部、顶部圆角 12、宽 100%、max-height 75%（large 时 top16 撑满）、左右 24+safe 内边距、0.3s 上滑。
 * header：min-height 64；左关闭图标（X / 向下箭头，44px 热区）、中间 title 15/500 + subtitle 10、右侧操作组（图标 24 / 链接 15 / xmini 主按钮）。
 * grab：顶部抓手（12/16/16 留白 + 40×4 圆角条）+ 64px 导航行（样式五）。
 * body：flex-1 可滚动，padding-bottom 56（fs 14）；desc 17/500；tips 14 FG-2 pt16。
 * footer：默认 pb64 居中按钮区；fixedFooter 时顶部 16、左右 24+safe、pb 64+safe + 上方 80px 渐隐。
 * attachment：链接区（btn-area 之后 margin-top 24 / margin-bottom -34）。
 */
export function HalfScreenDialog({
  open,
  onOpenChange,
  title,
  subtitle,
  description,
  tips,
  closeIcon = 'close',
  showClose = true,
  large = false,
  grab = false,
  fixedFooter = false,
  headerLeft,
  headerRight,
  actions,
  attachment,
  footer,
  className,
  children,
  maskClosable = true,
}: HalfScreenDialogProps) {
  const { mounted, exiting, catchMove, close } = useOverlay({ open, onOpenChange, motionMs: MOTION_MS })
  const themeCls = useThemeClassName()
  if (!mounted) return null

  const hasLeft = headerLeft !== undefined || showClose
  const hasHeader = hasLeft || headerRight !== undefined || title !== undefined || subtitle !== undefined
  const hasActions = !!actions && actions.length > 0
  const hasFooter = hasActions || attachment !== undefined || footer !== undefined

  const iconBtn = (
    <View
      className={cn('relative -left-2 flex h-11 w-6 shrink-0 items-center justify-center', HOT_AREA)}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
      onClick={close}
    >
      <Icon name={closeIcon === 'slide-down' ? 'chevron-down' : 'x'} size={20} strokeWidth={1.5} className='text-card-foreground' />
    </View>
  )

  const navRow = (
    <View className={cn('flex min-h-16 w-full shrink-0 items-center', fixedFooter && 'box-border')} style={fixedFooter ? PAD_X : undefined}>
      {hasLeft ? (
        <View className='relative flex shrink-0 items-center'>{headerLeft !== undefined ? headerLeft : iconBtn}</View>
      ) : null}
      <View className={cn('min-w-0 flex-1', hasLeft && 'px-10 text-center')}>
        {title !== undefined ? (
          typeof title === 'string' || typeof title === 'number' ? (
            <Text className='block text-sm font-medium leading-[1.4] text-card-foreground'>{title}</Text>
          ) : (
            title
          )
        ) : null}
        {subtitle !== undefined ? (
          <Text className='block text-xs leading-[1.4] text-muted-foreground'>{subtitle}</Text>
        ) : null}
      </View>
      {headerRight !== undefined ? (
        <View className='relative -right-2 flex shrink-0 items-center'>{headerRight}</View>
      ) : hasLeft ? (
        <View className='w-6 shrink-0' />
      ) : null}
    </View>
  )

  const renderAction = (a: HalfScreenAction, i: number) => {
    const variant = a.variant ?? 'default'
    const buttonVariant = variant === 'primary' ? 'default' : variant === 'destructive' ? 'destructive' : 'secondary'
    const width = actions && actions.length > 1 ? 'w-[8.5rem]' : 'w-[11.5rem]'
    return (
      <Button
        key={`${a.label}-${i}`}
        variant={buttonVariant}
        className={cn(width, i > 0 && 'ml-4')}
        disabled={a.disabled}
        onClick={() => {
          if (a.disabled) return
          a.onClick?.()
          if (a.close !== false) close()
        }}
      >
        {a.label}
      </Button>
    )
  }

  const footerInner =
    footer !== undefined ? (
      footer
    ) : (
      <>
        {hasActions ? (
          <View className='flex items-center justify-center'>{actions!.map((a, i) => renderAction(a, i))}</View>
        ) : null}
        {attachment !== undefined ? (
          <View className={cn('flex justify-center', hasActions && 'mt-6 -mb-[2.125rem]')}>{attachment}</View>
        ) : null}
      </>
    )

  const panelStyle = fixedFooter
    ? undefined
    : 'padding-left:calc(24px + env(safe-area-inset-left));padding-right:calc(24px + env(safe-area-inset-right));padding-bottom:env(safe-area-inset-bottom)'

  const content = (
    <View className={cn(themeCls, 'fixed inset-0 z-50')}>
      <View
        className={cn('absolute inset-0 bg-black/50', exiting ? 'pocket-overlay-exit' : 'pocket-overlay-enter')}
        catchMove={catchMove}
        onClick={maskClosable ? close : undefined}
      />
      <View
        className={cn(
          'absolute bottom-0 left-0 right-0 z-10 flex flex-col overflow-hidden rounded-t-xl bg-card leading-[1.4] text-card-foreground',
          large ? 'top-4 max-h-none' : 'max-h-[75%] min-h-[15.9375rem]',
          exiting ? 'animate-[pocket-sheet-out_300ms_ease_both]' : 'animate-[pocket-sheet-in_300ms_ease_both]',
          className
        )}
        style={panelStyle}
      >
        {hasHeader ? (
          grab ? (
            <View className='flex w-full shrink-0 flex-col'>
              <View className='box-border flex w-full justify-center px-4 pb-4 pt-3'>
                <View className='flex h-1 w-10 items-center justify-center rounded-sm bg-muted-foreground/20' />
              </View>
              {navRow}
            </View>
          ) : (
            navRow
          )
        ) : null}

        <View
          className={cn(
            'min-h-0 flex-1 overflow-y-auto break-words text-sm text-card-foreground',
            fixedFooter ? 'box-border pb-20' : 'pb-14'
          )}
          style={fixedFooter ? PAD_X : undefined}
          catchMove={!fixedFooter}
        >
          {description !== undefined ? (
            typeof description === 'string' || typeof description === 'number' ? (
              <Text className='block text-base font-medium leading-[1.4] text-card-foreground'>{description}</Text>
            ) : (
              description
            )
          ) : null}
          {tips !== undefined ? (
            typeof tips === 'string' || typeof tips === 'number' ? (
              <Text className='block pt-4 text-sm leading-[1.4] text-muted-foreground/70'>{tips}</Text>
            ) : (
              tips
            )
          ) : null}
          {children}
        </View>

        {hasFooter ? (
          <View
            className={cn('relative z-50 shrink-0', fixedFooter ? 'box-border pt-4' : 'pb-16')}
            style={fixedFooter ? `${PAD_X};padding-bottom:calc(64px + env(safe-area-inset-bottom))` : undefined}
            catchMove
          >
            {fixedFooter ? (
              <View className='pointer-events-none absolute inset-x-0 bottom-[calc(100%-0.0625rem)] h-20 bg-[linear-gradient(to_top,hsl(var(--card)),transparent)]' />
            ) : null}
            {footerInner}
          </View>
        ) : null}
      </View>
    </View>
  )

  return isWeapp ? <RootPortal>{content}</RootPortal> : content
}
