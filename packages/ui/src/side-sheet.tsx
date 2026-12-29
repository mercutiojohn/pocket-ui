import { RootPortal, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useOverlay } from '@pocket-ui/primitives'
import { useThemeClassName } from '@pocket-ui/adapter-taro'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP
const MOTION_MS = 240

export interface SideSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** 从哪一侧滑出（默认左） */
  side?: 'left' | 'right'
  title?: string
  className?: string
  children?: any
}

/**
 * Side Sheet：左/右侧抽屉面板（shadcn Sheet 的侧边形态）。
 * RootPortal 挂载 + 遮罩 + 侧滑动画 + 滚动锁；与 BottomSheet（底部 WXS 拖拽）互补。
 */
export function SideSheet({ open, onOpenChange, side = 'left', title, className, children }: SideSheetProps) {
  const { mounted, exiting, catchMove, close } = useOverlay({ open, onOpenChange, motionMs: MOTION_MS })
  const themeCls = useThemeClassName()
  if (!mounted) return null

  const left = side === 'left'
  const panelCls = exiting
    ? left
      ? 'pocket-side-left-exit'
      : 'pocket-side-right-exit'
    : left
      ? 'pocket-side-left-enter'
      : 'pocket-side-right-enter'

  const content = (
    <View className={cn(themeCls, 'fixed inset-0 z-50')}>
      <View
        className={cn('absolute inset-0 bg-black/40', exiting ? 'pocket-overlay-exit' : 'pocket-overlay-enter')}
        catchMove={catchMove}
        onClick={close}
      />
      <View
        className={cn(
          'absolute bottom-0 top-0 flex w-72 max-w-[80%] flex-col bg-background',
          left ? 'left-0 border-r border-border' : 'right-0 border-l border-border',
          panelCls,
          className
        )}
      >
        <View className='flex h-14 items-center justify-between px-4'>
          {title ? <Text className='text-base font-semibold text-foreground'>{title}</Text> : <View />}
          <View
            className='flex h-11 w-11 items-center justify-center rounded-md'
            hoverClass='pp-btn-ghost'
            hoverStartTime={10}
            hoverStayTime={60}
            onClick={close}
          >
            <Icon name='x' size={18} className='text-muted-foreground' />
          </View>
        </View>
        <View className='min-h-0 flex-1 px-3 pb-6'>{children}</View>
      </View>
    </View>
  )

  return isWeapp ? <RootPortal>{content}</RootPortal> : content
}
