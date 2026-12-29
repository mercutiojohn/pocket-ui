import { RootPortal, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useOverlay } from '@pocket-ui/primitives'
import { useThemeClassName } from '@pocket-ui/adapter-taro'

import { cn } from './cn.js'

const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP
const MOTION_MS = 200

export interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  className?: string
  children?: any
  footer?: any
}

/** Dialog（shadcn 居中弹窗；overlay 逻辑来自 primitives/useOverlay：退场 + 滚动锁 + Esc/遮罩关闭） */
export function Dialog({ open, onOpenChange, title, description, className, children, footer }: DialogProps) {
  const { mounted, exiting, catchMove, close } = useOverlay({ open, onOpenChange, motionMs: MOTION_MS })
  const themeCls = useThemeClassName()
  if (!mounted) return null

  const content = (
    <View className={cn(themeCls, 'fixed inset-0 z-50 flex items-center justify-center p-6')}>
      <View
        className={cn('absolute inset-0 bg-black/60', exiting ? 'pocket-overlay-exit' : 'pocket-overlay-enter')}
        catchMove={catchMove}
        onClick={close}
      />
      <View
        className={cn(
          'relative z-10 w-full max-w-sm rounded-lg border border-border bg-card p-5 text-card-foreground',
          exiting ? 'pocket-dialog-exit' : 'pocket-dialog-enter',
          className
        )}
      >
        {title ? <Text className='block text-lg font-semibold'>{title}</Text> : null}
        {description ? <Text className='mt-1 block text-sm text-muted-foreground'>{description}</Text> : null}
        {children ? <View className='mt-3'>{children}</View> : null}
        {footer ? <View className='mt-4 flex flex-col gap-2'>{footer}</View> : null}
      </View>
    </View>
  )

  return isWeapp ? <RootPortal>{content}</RootPortal> : content
}
