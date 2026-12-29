import { View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useRef, useState } from 'react'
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

/** Slider（触摸拖拽；MVP 用 JS 触摸事件，后续可换 WXS driver）。轨道 44px 触控高度。 */
export function Slider({ value, defaultValue = 0, min = 0, max = 100, step = 1, disabled, onValueChange, className }: SliderProps) {
  const [current, setCurrent] = useControllableState<number>({ value, defaultValue, onChange: onValueChange })
  const idRef = useRef(`p-slider-${Math.random().toString(36).slice(2, 8)}`)
  const rect = useRef({ left: 0, width: 1 })
  const [dragging, setDragging] = useState(false)

  const clamp = (v: number) => Math.max(min, Math.min(max, v))
  const snap = (v: number) => {
    const stepped = Math.round((v - min) / step) * step + min
    return Number(clamp(stepped).toFixed(6))
  }
  const pct = ((clamp(current) - min) / Math.max(max - min, 1e-6)) * 100

  const measure = () => {
    Taro.createSelectorQuery()
      .select(`#${idRef.current}`)
      .boundingClientRect((r: any) => {
        if (r && r.width) rect.current = { left: r.left, width: r.width }
      })
      .exec()
  }

  const updateFromEvent = (e: any) => {
    const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0])
    if (!touch) return
    const ratio = (touch.clientX - rect.current.left) / rect.current.width
    setCurrent(snap(min + Math.max(0, Math.min(1, ratio)) * (max - min)))
  }

  return (
    <View
      id={idRef.current}
      className={cn('relative flex h-11 w-full items-center', disabled && 'opacity-50', className)}
      onTouchStart={(e: any) => {
        if (disabled) return
        measure()
        setDragging(true)
        // measure 是异步的，先用上次的 rect；首次点击等下一帧后仍会由 move 修正
        setTimeout(() => updateFromEvent(e), 0)
      }}
      onTouchMove={(e: any) => {
        if (disabled || !dragging) return
        updateFromEvent(e)
      }}
      onTouchEnd={() => setDragging(false)}
      onTouchCancel={() => setDragging(false)}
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
