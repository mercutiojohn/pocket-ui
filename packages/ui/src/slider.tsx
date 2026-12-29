import { View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useRef, useState } from 'react'
import { useControllableState } from '@pocket-ui/core'

import { cn } from './cn.js'

export interface SliderProps {
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  onValueChange?: (value: number) => void
  className?: string
}

/**
 * Slider（触屏）。
 * - 轨道 44px 触控高度，catchMove 防滚动穿透
 * - 首次触摸前不依赖测量（onReady 测一次 + touchstart 再兜底测量）
 * - 只在与上次不同的吸附值上 setState（节流，避免逐帧渲染）
 * 注：后续可换 WXS driver 做渲染层跟手（ADR-0001）。
 */
export function Slider({ value, defaultValue = 0, min = 0, max = 100, step = 1, disabled, onValueChange, className }: SliderProps) {
  const [current, setCurrent] = useControllableState<number>({ value, defaultValue, onChange: onValueChange })
  const idRef = useRef(`p-slider-${Math.random().toString(36).slice(2, 8)}`)
  const rect = useRef({ left: 0, width: 0 })
  const lastEmitted = useRef<number | null>(null)
  const pendingX = useRef<number | null>(null)
  const [dragging, setDragging] = useState(false)

  const clamp = (v: number) => Math.max(min, Math.min(max, v))
  const snap = (v: number) => {
    const stepped = Math.round((v - min) / step) * step + min
    return Number(clamp(stepped).toFixed(6))
  }
  const pct = ((clamp(current) - min) / Math.max(max - min, 1e-6)) * 100

  const measure = (cb?: () => void) => {
    Taro.createSelectorQuery()
      .select(`#${idRef.current}`)
      .boundingClientRect((r: any) => {
        if (r && r.width) rect.current = { left: r.left, width: r.width }
        cb?.()
      })
      .exec()
  }

  const applyX = (clientX: number) => {
    if (rect.current.width <= 0) return
    const ratio = (clientX - rect.current.left) / rect.current.width
    const next = snap(min + Math.max(0, Math.min(1, ratio)) * (max - min))
    if (lastEmitted.current === next) return
    lastEmitted.current = next
    setCurrent(next)
  }

  useEffect(() => {
    measure()
  }, [])

  const touchX = (e: any): number | null => {
    const t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0])
    return t ? t.clientX : null
  }

  return (
    <View
      id={idRef.current}
      className={cn('relative flex h-11 w-full items-center', disabled && 'opacity-50', className)}
      catchMove
      onTouchStart={(e: any) => {
        if (disabled) return
        const x = touchX(e)
        if (x == null) return
        setDragging(true)
        pendingX.current = x
        // 首次触摸时 rect 可能还没测到：测量完成后用挂起的 x 补算
        if (rect.current.width <= 0) {
          measure(() => {
            if (pendingX.current != null) applyX(pendingX.current)
          })
        } else {
          applyX(x)
        }
      }}
      onTouchMove={(e: any) => {
        if (disabled || !dragging) return
        const x = touchX(e)
        if (x == null) return
        pendingX.current = x
        applyX(x)
      }}
      onTouchEnd={() => {
        setDragging(false)
        pendingX.current = null
      }}
      onTouchCancel={() => {
        setDragging(false)
        pendingX.current = null
      }}
    >
      <View className='relative h-1.5 w-full rounded-full bg-muted'>
        <View className='absolute left-0 top-0 h-1.5 rounded-full bg-primary' style={`width:${pct}%`} />
      </View>
      <View
        className='absolute h-6 w-6 rounded-full border-2 border-primary bg-background shadow-sm'
        style={`left:${pct}%;margin-left:-12px`}
      />
    </View>
  )
}
