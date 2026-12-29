import { useCallback, useRef } from 'react'

export interface UseLongPressOptions {
  /** 长按阈值 ms（对齐技术方案 260~320ms，默认 300） */
  threshold?: number
  /** 位移超过该 px 值取消长按（防误触） */
  moveThreshold?: number
  onLongPress?: (e: any) => void
  onClick?: (e: any) => void
}

export interface UseLongPressResult {
  bind: {
    onTouchStart: (e: any) => void
    onTouchMove: (e: any) => void
    onTouchEnd: (e: any) => void
    onTouchCancel: (e: any) => void
  }
}

/**
 * 跨端长按识别（JS 层）：300ms 阈值 + 8px 位移取消；短按回落为 onClick。
 * weapp 原生 bindlongpress 约 350ms，需要精确阈值/跨端一致时用本 hook。
 */
export function useLongPress(options: UseLongPressOptions = {}): UseLongPressResult {
  const { threshold = 300, moveThreshold = 8, onLongPress, onClick } = options
  const state = useRef({ x: 0, y: 0, timer: null as ReturnType<typeof setTimeout> | null, fired: false, moved: false })

  const clear = () => {
    if (state.current.timer) {
      clearTimeout(state.current.timer)
      state.current.timer = null
    }
  }

  const onTouchStart = useCallback(
    (e: any) => {
      const t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0])
      if (!t) return
      clear()
      state.current.x = t.clientX
      state.current.y = t.clientY
      state.current.fired = false
      state.current.moved = false
      state.current.timer = setTimeout(() => {
        state.current.fired = true
        onLongPress?.(e)
      }, threshold)
    },
    [threshold, onLongPress]
  )

  const onTouchMove = useCallback(
    (e: any) => {
      const t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0])
      if (!t || state.current.fired) return
      const dx = Math.abs(t.clientX - state.current.x)
      const dy = Math.abs(t.clientY - state.current.y)
      if (dx > moveThreshold || dy > moveThreshold) {
        state.current.moved = true
        clear()
      }
    },
    [moveThreshold]
  )

  const onTouchEnd = useCallback(
    (e: any) => {
      clear()
      if (!state.current.fired && !state.current.moved) onClick?.(e)
      state.current.fired = false
      state.current.moved = false
    },
    [onClick]
  )

  const onTouchCancel = useCallback(() => {
    clear()
    state.current.fired = false
    state.current.moved = false
  }, [])

  return { bind: { onTouchStart, onTouchMove, onTouchEnd, onTouchCancel } }
}
