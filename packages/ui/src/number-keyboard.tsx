import { RootPortal, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useOverlay } from '@pocket-ui/primitives'
import { useThemeClassName } from '@pocket-ui/adapter-taro'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP
const MOTION_MS = 200

export interface NumberKeyboardProps {
  visible: boolean
  onClose?: () => void
  /** 数字/小数点/额外键输入 */
  onInput?: (key: string) => void
  onDelete?: () => void
  onConfirm?: () => void
  title?: string
  /** 左下角额外键（默认 '.'，传空字符串则不显示） */
  extraKey?: string
  showConfirm?: boolean
  confirmText?: string
  /** 是否压暗背景遮罩（默认 true；页面内嵌输入框如 OTP 用 false，仅保留点空白关闭） */
  showOverlay?: boolean
  /** 当前输入值（传了之后在键盘顶部标题栏回显，压暗遮罩时用户仍能看到输入内容） */
  value?: string
  className?: string
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

/** NumberKeyboard：数字键盘（底部滑入；金额/数量输入用；键盘自身安全区 + 按压反馈） */
export function NumberKeyboard({
  visible,
  onClose,
  onInput,
  onDelete,
  onConfirm,
  title,
  extraKey = '.',
  showConfirm,
  confirmText = '完成',
  showOverlay = true,
  value,
  className,
}: NumberKeyboardProps) {
  const { mounted, exiting, catchMove, close } = useOverlay({
    open: visible,
    onOpenChange: (open) => {
      if (!open) onClose?.()
    },
    motionMs: MOTION_MS,
  })
  const themeCls = useThemeClassName()
  if (!mounted) return null

  const keyCls =
    'flex h-12 items-center justify-center rounded-md bg-background shadow-sm text-xl font-medium text-foreground'

  const content = (
    <View className={cn(themeCls, 'fixed inset-0 z-50')}>
      <View
        className={cn(
          'absolute inset-0',
          showOverlay ? 'bg-black/20' : '',
          exiting ? 'pocket-overlay-exit' : 'pocket-overlay-enter'
        )}
        catchMove={catchMove}
        onClick={close}
      />
      <View
        className={cn(
          'absolute bottom-0 left-0 right-0 bg-muted p-1.5',
          exiting ? 'pocket-sheet-exit' : 'pocket-sheet-enter',
          className
        )}
        style='padding-bottom:calc(env(safe-area-inset-bottom) + 6px)'
        catchMove
      >
        {title || value !== undefined ? (
          <View className='flex h-12 items-center justify-between px-3'>
            <Text className='text-xs text-muted-foreground'>{title ?? ''}</Text>
            <View className='flex items-center gap-2'>
              {value !== undefined ? (
                <Text className='text-lg font-medium text-foreground'>{value || ' '}</Text>
              ) : null}
              <View className='flex h-10 w-10 items-center justify-center' onClick={close}>
                <Icon name='chevron-down' size={18} className='text-muted-foreground' />
              </View>
            </View>
          </View>
        ) : null}
        <View className='flex flex-wrap'>
          {KEYS.map((k) => (
            <View key={k} className='w-1/3 p-1'>
              <View className={keyCls} hoverClass='pp-row' hoverStartTime={10} hoverStayTime={60} onClick={() => onInput?.(k)}>
                <Text className='text-xl font-medium text-foreground'>{k}</Text>
              </View>
            </View>
          ))}
          <View className='w-1/3 p-1'>
            {extraKey ? (
              <View className={keyCls} hoverClass='pp-row' hoverStartTime={10} hoverStayTime={60} onClick={() => onInput?.(extraKey)}>
                <Text className='text-xl font-medium text-foreground'>{extraKey}</Text>
              </View>
            ) : (
              <View className='h-12' />
            )}
          </View>
          <View className='w-1/3 p-1'>
            <View className={keyCls} hoverClass='pp-row' hoverStartTime={10} hoverStayTime={60} onClick={() => onInput?.('0')}>
              <Text className='text-xl font-medium text-foreground'>0</Text>
            </View>
          </View>
          <View className='w-1/3 p-1'>
            <View className={keyCls} hoverClass='pp-row' hoverStartTime={10} hoverStayTime={60} onClick={() => onDelete?.()}>
              <Icon name='delete' size={22} className='text-foreground' />
            </View>
          </View>
        </View>
        {showConfirm ? (
          <View className='mt-1 p-1'>
            <View
              className='flex h-12 items-center justify-center rounded-md bg-primary'
              hoverClass='pp-btn-default'
              hoverStartTime={10}
              hoverStayTime={60}
              onClick={() => onConfirm?.()}
            >
              <Text className='text-base font-medium text-primary-foreground'>{confirmText}</Text>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  )

  return isWeapp ? <RootPortal>{content}</RootPortal> : content
}
