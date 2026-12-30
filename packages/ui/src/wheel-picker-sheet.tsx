import { RootPortal, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { useControllableState } from '@pocket-ui/core'
import { useOverlay } from '@pocket-ui/primitives'
import { useThemeClassName } from '@pocket-ui/adapter-taro'
import { Icon } from '@pocket-ui/icons'

import { Button } from './button.js'
import { WheelPicker, defaultWheelIndex, itemLabel } from './wheel-picker.js'
import type { WheelColumn } from './wheel-picker.js'
import { cn } from './cn.js'

const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP
const MOTION_MS = 300

export interface WheelPickerSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  /** 标题下副标题（WeUI subtitle 10px） */
  desc?: string
  columns: WheelColumn[]
  value?: number[]
  defaultValue?: number[]
  onChange?: (indexes: number[], labels: string[]) => void
  onConfirm?: (indexes: number[], labels: string[]) => void
  onCancel?: () => void
  confirmText?: string
  /** 左上角关闭按钮（X），默认 true；false 时仅标题（左对齐） */
  showClose?: boolean
  /** 兼容旧参数（WeUI 形态使用左上角关闭按钮 + 底部确认按钮） */
  cancelText?: string
  itemHeight?: number
  visibleCount?: number
  className?: string
}

/**
 * WheelPickerSheet（像素级复刻 weui.io/#picker 的半屏弹层形态，基于 WheelPicker）：
 * 遮罩 rgba(0,0,0,.5) + 半屏面板（顶部圆角 12、max-h 75%、min-h 255、0.3s 上滑）；
 * header 64px：左上角 X 关闭（可选）+ 标题 15/500 + 副标题 10px；
 * body：WheelPicker 5 行 × 56px 滚轮（指示条 bg-muted / 112px 渐隐遮罩）+ pb56；
 * footer：pb64 居中 184 宽 shadcn Button 确认。
 */
export function WheelPickerSheet({
  open,
  onOpenChange,
  title,
  desc,
  columns,
  value,
  defaultValue,
  onChange,
  onConfirm,
  onCancel,
  confirmText = '确定',
  showClose = true,
  itemHeight,
  visibleCount,
  className,
}: WheelPickerSheetProps) {
  const { mounted, exiting, catchMove, close } = useOverlay({ open, onOpenChange, motionMs: MOTION_MS })
  const themeCls = useThemeClassName()
  const fallback = columns.map((c) => defaultWheelIndex(c.items))
  const [current, setCurrent] = useControllableState<number[]>({
    value,
    defaultValue: defaultValue ?? fallback,
    onChange: undefined,
  })
  const indexes = columns.map((c, i) => Math.max(0, Math.min(c.items.length - 1, current[i] ?? 0)))
  const labels = columns.map((c, i) => itemLabel(c.items[indexes[i] ?? 0] ?? ''))

  const handleChange = (next: number[], nextLabels: string[]) => {
    setCurrent(next)
    onChange?.(next, nextLabels)
  }
  const handleCancel = () => {
    onCancel?.()
    close()
  }
  const handleConfirm = () => {
    onConfirm?.(indexes, labels)
    close()
  }

  if (!mounted) return null

  const content = (
    <View className={cn(themeCls, 'fixed inset-0 z-50')}>
      <View
        className={cn('absolute inset-0 bg-black/50', exiting ? 'pocket-overlay-exit' : 'pocket-overlay-enter')}
        catchMove={catchMove}
        onClick={handleCancel}
      />
      <View
        className={cn(
          'absolute bottom-0 left-0 right-0 z-10 flex max-h-[75%] min-h-[15.9375rem] flex-col overflow-hidden rounded-t-xl bg-card text-card-foreground',
          exiting ? 'animate-[pocket-sheet-out_300ms_ease_both]' : 'animate-[pocket-sheet-in_300ms_ease_both]',
          className
        )}
        style='padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right);padding-bottom:env(safe-area-inset-bottom)'
        catchMove
      >
        <View className='flex min-h-16 shrink-0 items-center px-6'>
          {showClose ? (
            <View
              className='relative -left-2 flex h-11 w-11 shrink-0 items-center justify-center'
              hoverClass='pocket-pressed'
              hoverStartTime={10}
              hoverStayTime={60}
              onClick={handleCancel}
            >
              <Icon name='x' size={20} strokeWidth={1.5} className='text-card-foreground' />
            </View>
          ) : null}
          <View className={cn('min-w-0 flex-1', showClose && 'px-10 text-center')}>
            {title ? (
              <Text className='block text-base font-medium leading-[1.4] text-card-foreground'>{title}</Text>
            ) : null}
            {desc ? (
              <Text className='block text-xs leading-[1.4] text-muted-foreground'>{desc}</Text>
            ) : null}
          </View>
          {showClose ? <View className='w-11 shrink-0' /> : null}
        </View>

        <View className='min-h-0 flex-1 overflow-visible pb-14 text-sm text-card-foreground'>
          <WheelPicker
            bordered={false}
            columns={columns}
            value={indexes}
            onChange={handleChange}
            itemHeight={itemHeight}
            visibleCount={visibleCount}
          />
        </View>

        <View className='shrink-0 pb-16 text-center'>
          <Button className='mx-auto w-[11.5rem]' onClick={handleConfirm}>
            {confirmText}
          </Button>
        </View>
      </View>
    </View>
  )

  return isWeapp ? <RootPortal>{content}</RootPortal> : content
}
