import { RootPortal, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useOverlay } from '@pocket-ui/primitives'

import { cn } from './cn.js'

const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP
const MOTION_MS = 240

export interface BottomSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  className?: string
  children?: ReactNode
}

interface SheetSettlePayload {
  dy?: number
  close?: boolean
}

/**
 * BottomSheet（weapp 用原生 pocket-sheet 组件 + WXS 渲染层拖拽；H5 走纯视图）。
 * 使用页面的 usingComponents 需要注册：'pocket-sheet': '<path>/native/pocket-sheet/index'。
 * overlay 逻辑（presence 退场 + 滚动锁 + Esc/遮罩关闭）来自 primitives/useOverlay。
 */
export function BottomSheet({ open, onOpenChange, title, className, children }: BottomSheetProps) {
  const { mounted, exiting, catchMove, close } = useOverlay({ open, onOpenChange, motionMs: MOTION_MS })
  const [dragClosing, setDragClosing] = useState(false)

  useEffect(() => {
    if (open) setDragClosing(false)
  }, [open])

  useEffect(() => {
    if (!isWeapp || !open) return
    const app = Taro.getApp() as any
    if (!app) return
    app.globalData = app.globalData || {}
    // MVP 桥接：原生组件逻辑层无法直接把事件 bind 回 Taro React，先用 globalData 回调
    app.globalData.__pocketSheetSettle = (payload: SheetSettlePayload) => {
      if (payload && payload.close) {
        // 拖拽关闭：原生 WXS 已从当前位移继续滑出，外层不要再播一遍从 0 出发的退场动画
        setDragClosing(true)
        onOpenChange(false)
      }
    }
    return () => {
      if (app.globalData && app.globalData.__pocketSheetSettle) {
        delete app.globalData.__pocketSheetSettle
      }
    }
  }, [open, onOpenChange])

  if (!mounted) return null

  const overlayCls = exiting ? 'pocket-overlay-exit' : 'pocket-overlay-enter'
  const panelCls = exiting ? (dragClosing ? '' : 'pocket-sheet-exit') : 'pocket-sheet-enter'

  const content = (
    <View className='fixed inset-0 z-50'>
      <View
        className={cn('pocket-sheet-overlay absolute inset-0 bg-black/60', overlayCls)}
        catchMove={catchMove}
        onClick={close}
      />
      <View className={cn('absolute bottom-0 left-0 right-0', panelCls)}>
        {isWeapp ? (
          <pocket-sheet>
            <View className={cn('px-4 pb-6 text-card-foreground', className)}>
              {title ? <Text className='block text-base font-semibold'>{title}</Text> : null}
              {children}
            </View>
          </pocket-sheet>
        ) : (
          <View className={cn('rounded-t-lg border border-border bg-card p-4', className)}>
            {title ? <Text className='block text-base font-semibold text-card-foreground'>{title}</Text> : null}
            {children}
          </View>
        )}
      </View>
    </View>
  )

  return isWeapp ? <RootPortal>{content}</RootPortal> : content
}
