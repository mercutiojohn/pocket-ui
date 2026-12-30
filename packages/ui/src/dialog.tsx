import { RootPortal, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useOverlay } from '@pocket-ui/primitives'
import { useThemeClassName } from '@pocket-ui/adapter-taro'
import type { ReactNode } from 'react'

import { Button } from './button.js'
import { cn } from './cn.js'

const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP
const MOTION_MS = 200

export type DialogActionVariant = 'default' | 'primary' | 'destructive'

export interface DialogAction {
  label: string
  /** default = 描边按钮 · primary = 主按钮 · destructive = 危险按钮 */
  variant?: DialogActionVariant
  disabled?: boolean
  onClick?: () => void
  /** 点击后自动关闭，默认 true */
  close?: boolean
}

export interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: ReactNode
  description?: ReactNode
  className?: string
  children?: ReactNode
  /** 自定义 footer（纵向堆叠，原样渲染） */
  footer?: ReactNode
  /** 操作按钮（shadcn Button）：2 个左右并排，3 个及以上纵向堆叠（WeUI 排布） */
  actions?: DialogAction[]
  /** 点遮罩是否关闭，默认 true */
  maskClosable?: boolean
}

const BUTTON_VARIANT: Record<DialogActionVariant, 'outline' | 'default' | 'destructive'> = {
  default: 'outline',
  primary: 'default',
  destructive: 'destructive',
}

/** Dialog（shadcn 居中弹窗；操作区沿用 WeUI 排布：2 个按钮左右并排，3 个及以上纵向堆叠） */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  className,
  children,
  footer,
  actions,
  maskClosable = true,
}: DialogProps) {
  const { mounted, exiting, catchMove, close } = useOverlay({ open, onOpenChange, motionMs: MOTION_MS })
  const themeCls = useThemeClassName()
  if (!mounted) return null

  const actionRow = actions && actions.length > 0
  const twoActions = actionRow && actions!.length === 2

  const content = (
    <View className={cn(themeCls, 'fixed inset-0 z-50 flex items-center justify-center p-6')}>
      <View
        className={cn('absolute inset-0 bg-black/60', exiting ? 'pocket-overlay-exit' : 'pocket-overlay-enter')}
        catchMove={catchMove}
        onClick={maskClosable ? close : undefined}
      />
      <View
        className={cn(
          'relative z-10 max-h-[90%] w-full max-w-sm overflow-y-auto rounded-lg border border-border bg-card p-5 text-card-foreground',
          exiting ? 'pocket-dialog-exit' : 'pocket-dialog-enter',
          className
        )}
        catchMove
      >
        {title ? <Text className='block text-lg font-semibold leading-[1.4]'>{title}</Text> : null}
        {description ? <Text className='mt-1 block text-sm text-muted-foreground'>{description}</Text> : null}
        {children ? <View className='mt-3'>{children}</View> : null}
        {actionRow ? (
          <View className={cn('mt-4', twoActions ? 'flex flex-row items-stretch gap-2' : 'flex flex-col gap-2')}>
            {actions!.map((a, i) => (
              <Button
                key={`${a.label}-${i}`}
                variant={BUTTON_VARIANT[a.variant ?? 'primary']}
                className={twoActions ? 'flex-1' : 'w-full'}
                disabled={a.disabled}
                onClick={() => {
                  if (a.disabled) return
                  a.onClick?.()
                  if (a.close !== false) close()
                }}
              >
                {a.label}
              </Button>
            ))}
          </View>
        ) : footer ? (
          <View className='mt-4 flex flex-col gap-2'>{footer}</View>
        ) : null}
      </View>
    </View>
  )

  return isWeapp ? <RootPortal>{content}</RootPortal> : content
}
