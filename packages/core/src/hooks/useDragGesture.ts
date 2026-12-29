import { useCallback, useRef, useState } from 'react'

export interface DragGestureOptions {
  axis?: 'x' | 'y'
  onDrag?: (delta: number) => void
  onSettle?: (info: { delta: number; velocity: number }) => void
}

export interface DragGestureResult {
  dragging: boolean
  bind: {
    onTouchStart: (e: any) => void
    onTouchMove: (e: any) => void
    onTouchEnd: (e: any) => void
    onTouchCancel: (e: any) => void
  }
}

/**
 * JS fallback 拖拽（H5 / 无 WXS 端）。weapp 跟手拖拽走原生 WXS 组件（ADR-0001）。
 * 只报告位移 delta 与松手速度，不关心样式。
 */
export function useDragGesture(options: DragGestureOptions = {}): DragGestureResult {
  const { axis = 'y', onDrag, onSettle } = options
  const [dragging, setDragging] = useState(false)
  const state = useRef({ start: 0, last: 0, startT: 0, active: false })

  const point = useCallback(
    (e: any): number => {
      const t = (e && e.touches && e.touches[0]) || (e && e.changedTouches && e.changedTouches[0])
      if (!t) return 0
      return axis === 'x' ? t.clientX : t.clientY
    },
    [axis]
  )

  const onTouchStart = useCallback(
    (e: any) => {
      state.current = { start: point(e), last: 0, startT: e.timeStamp || 0, active: true }
      setDragging(true)
    },
    [point]
  )

  const onTouchMove = useCallback(
    (e: any) => {
      if (!state.current.active) return
      const delta = point(e) - state.current.start
      state.current.last = delta
      onDrag?.(delta)
    },
    [point, onDrag]
  )

  const end = useCallback(
    (e: any) => {
      if (!state.current.active) return
      state.current.active = false
      setDragging(false)
      const delta = point(e) - state.current.start
      const dt = (e.timeStamp || 0) - state.current.startT
      const velocity = dt > 0 ? delta / dt : 0
      onSettle?.({ delta, velocity })
    },
    [point, onSettle]
  )

  return { dragging, bind: { onTouchStart, onTouchMove, onTouchEnd: end, onTouchCancel: end } }
}
