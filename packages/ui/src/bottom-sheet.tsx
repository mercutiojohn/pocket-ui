import { RootPortal, Text, View } from '@tarojs/components'
import Taro, { useDidHide } from '@tarojs/taro'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useOverlay } from '@pocket-ui/primitives'
import { useThemeClassName } from '@pocket-ui/adapter-taro'

import { cn } from './cn.js'

const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP
const MOTION_MS = 240

export interface BottomSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  /** 吸附点（0~1 的可见高度比例，升序），如 [0.5, 1]；不传 = 仅全开/关闭 */
  snapPoints?: number[]
  /** 吸附点切换回调（index 对应升序后的 snapPoints） */
  onSnapChange?: (index: number) => void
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
export function BottomSheet({
  open,
  onOpenChange,
  title,
  snapPoints,
  onSnapChange,
  className,
  children,
}: BottomSheetProps) {
  const { mounted, exiting, catchMove, close } = useOverlay({ open, onOpenChange, motionMs: MOTION_MS })
  const themeCls = useThemeClassName()
  const [dragClosing, setDragClosing] = useState(false)
  const snapKey = snapPoints && snapPoints.length ? snapPoints.join(',') : ''

  // 页面隐藏（跳走/切后台）时自动收起，避免回来时弹层残留
  useDidHide(() => {
    if (open) onOpenChange(false)
  })

  useEffect(() => {
    if (open) setDragClosing(false)
  }, [open])

  useEffect(() => {
    if (!isWeapp || !open) return
    const app = Taro.getApp() as any
    if (!app) return
    app.globalData = app.globalData || {}
    // 吸附点配置：原生组件 attached 时从 globalData 读取（React→原生组件 props 传递不稳）
    app.globalData.__pocketSheetConfig = snapKey
      ? { snapPoints: snapKey.split(',').map((v) => Number(v)) }
      : null
    // MVP 桥接：原生组件逻辑层无法直接把事件 bind 回 Taro React，先用 globalData 回调
    app.globalData.__pocketSheetSettle = (payload: SheetSettlePayload) => {
      if (payload && payload.close) {
        // 拖拽关闭：原生 WXS 已从当前位移继续滑出，外层不要再播一遍从 0 出发的退场动画
        setDragClosing(true)
        onOpenChange(false)
      }
    }
    app.globalData.__pocketSheetSnap = (payload: { index?: number }) => {
      if (payload && typeof payload.index === 'number') onSnapChange?.(payload.index)
    }
    return () => {
      if (app.globalData) {
        delete app.globalData.__pocketSheetSettle
        delete app.globalData.__pocketSheetSnap
      }
    }
  }, [open, onOpenChange, snapKey, onSnapChange])

  if (!mounted) return null

  const overlayCls = exiting ? 'pocket-overlay-exit' : 'pocket-overlay-enter'
  const panelCls = exiting ? (dragClosing ? '' : 'pocket-sheet-exit') : 'pocket-sheet-enter'

  const content = (
    <View className={cn(themeCls, 'fixed inset-0 z-50')}>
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
