import { useCallback, useRef, useState } from 'react'

import { useControllableState } from './useControllableState.js'

export interface UseWheelOptions {
  count: number
  itemHeight: number
  value?: number
  defaultValue?: number
  onChange?: (index: number) => void
  /** 惯性投影时长（ms 等价系数），默认 160 */
  inertia?: number
}

export interface UseWheelReturn {
  index: number
  /** 当前位移 px（拖动中为实时位移；否则为吸附位 index*itemHeight） */
  offset: number
  dragging: boolean
  bind: {
    onTouchStart: (e: any) => void
    onTouchMove: (e: any) => void
    onTouchEnd: (e: any) => void
    onTouchCancel: (e: any) => void
  }
}

/**
 * 滚轮列的无头逻辑（头号定制原语）：
 * 触摸拖动跟手 → 速度采样 → 松手按惯性投影吸附到最近项。
 * 渲染层只需把 offset 映射到 transform: translateY(-offset)。
 */
export function useWheel({ count, itemHeight, value, defaultValue = 0, onChange, inertia = 160 }: UseWheelOptions): UseWheelReturn {
  const maxIndex = Math.max(count - 1, 0)
  const [index, setIndex] = useControllableState<number>({
    value,
    defaultValue: Math.min(Math.max(defaultValue, 0), maxIndex),
    onChange,
  })
  const [dragging, setDragging] = useState(false)
  const [live, setLive] = useState(() => Math.min(Math.max(index, 0), maxIndex) * itemHeight)
  const st = useRef({ startY: 0, startOffset: 0, lastT: 0, velocity: 0, live: 0, active: false })

  const clamp = (v: number) => Math.max(0, Math.min(maxIndex * itemHeight, v))
  const point = (e: any): number | null => {
    const t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0])
    return t ? t.clientY : null
  }

  const onTouchStart = useCallback(
    (e: any) => {
      const y = point(e)
      if (y == null) return
      const startOffset = Math.min(Math.max(index, 0), maxIndex) * itemHeight
      st.current = { startY: y, startOffset, lastT: e.timeStamp || 0, velocity: 0, live: startOffset, active: true }
      setLive(startOffset)
      setDragging(true)
    },
    [index, itemHeight, maxIndex]
  )

  const onTouchMove = useCallback(
    (e: any) => {
      if (!st.current.active) return
      const y = point(e)
      if (y == null) return
      const pos = clamp(st.current.startOffset + (st.current.startY - y))
      const now = e.timeStamp || 0
      const dt = now - st.current.lastT
      if (dt > 0) {
        st.current.velocity = (st.current.live - pos) / dt
        st.current.lastT = now
      }
      st.current.live = pos
      setLive(pos)
    },
    [itemHeight, maxIndex]
  )

  const finish = useCallback(
    (e: any) => {
      if (!st.current.active) return
      st.current.active = false
      setDragging(false)
      const projected = st.current.live + st.current.velocity * inertia
      const target = Math.max(0, Math.min(maxIndex, Math.round(projected / itemHeight)))
      if (target !== index) setIndex(target)
    },
    [inertia, itemHeight, maxIndex, index, setIndex]
  )

  const onTouchEnd = useCallback(
    (e: any) => {
      const y = point(e)
      if (y != null && st.current.active) {
        st.current.live = clamp(st.current.startOffset + (st.current.startY - y))
      }
      finish(e)
    },
    [finish]
  )

  const cancel = useCallback(() => {
    if (!st.current.active) return
    st.current.velocity = 0
    finish(undefined)
  }, [finish])

  return {
    index,
    offset: dragging ? live : Math.min(Math.max(index, 0), maxIndex) * itemHeight,
    dragging,
    bind: { onTouchStart, onTouchMove, onTouchEnd, onTouchCancel: cancel },
  }
}
