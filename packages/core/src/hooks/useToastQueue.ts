import { useCallback, useEffect, useRef, useState } from 'react'

export type ToastVariant = 'default' | 'destructive' | 'success'

export interface ToastOptions {
  /** 相同 id 会替换已有 toast（不新增一条） */
  id?: string
  title?: string
  description?: string
  /** 停留时长 ms（默认 2000） */
  duration?: number
  variant?: ToastVariant
}

export interface ToastItem {
  id: string
  title?: string
  description?: string
  duration: number
  variant: ToastVariant
  /** 正在播放退场动画 */
  leaving: boolean
}

export interface UseToastQueueOptions {
  /** 同屏最多显示条数（默认 3，超出丢最旧的） */
  limit?: number
  defaultDuration?: number
  /** 退场动画时长（默认 200ms） */
  exitMs?: number
}

export interface UseToastQueueReturn {
  toasts: ToastItem[]
  toast: (options: ToastOptions) => string
  dismiss: (id?: string) => void
  /** 立即移除（滑动手势自行播放完退场动画后调用） */
  remove: (id: string) => void
}

/**
 * Toast 队列（无头）：并发上限、同 id 替换、自动消失（先标记 leaving 播退场动画，再移除）。
 */
export function useToastQueue(options: UseToastQueueOptions = {}): UseToastQueueReturn {
  const { limit = 3, defaultDuration = 2000, exitMs = 200 } = options
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const seq = useRef(0)
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>[]>())

  const clearTimers = useCallback((id: string) => {
    const list = timers.current.get(id)
    if (list) {
      list.forEach((t) => clearTimeout(t))
      timers.current.delete(id)
    }
  }, [])

  const dismiss = useCallback(
    (id?: string) => {
      setToasts((prev) => {
        const targets = id ? prev.filter((t) => t.id === id) : prev
        targets.forEach((t) => {
          if (t.leaving) return
          clearTimers(t.id)
          const timer = setTimeout(() => {
            setToasts((cur) => cur.filter((x) => x.id !== t.id))
            timers.current.delete(t.id)
          }, exitMs)
          timers.current.set(t.id, [timer])
        })
        return prev.map((t) => (targets.some((x) => x.id === t.id) ? { ...t, leaving: true } : t))
      })
    },
    [clearTimers, exitMs]
  )

  const remove = useCallback(
    (id: string) => {
      clearTimers(id)
      setToasts((cur) => cur.filter((t) => t.id !== id))
    },
    [clearTimers]
  )

  const toast = useCallback(
    (opts: ToastOptions): string => {
      const id = opts.id ?? `toast-${++seq.current}`
      const duration = opts.duration ?? defaultDuration
      clearTimers(id)
      const item: ToastItem = {
        id,
        title: opts.title,
        description: opts.description,
        duration,
        variant: opts.variant ?? 'default',
        leaving: false,
      }
      setToasts((prev) => {
        const next = prev.some((t) => t.id === id)
          ? prev.map((t) => (t.id === id ? item : t))
          : [...prev, item].slice(-limit)
        return next
      })
      const leaveTimer = setTimeout(() => {
        setToasts((cur) => cur.map((t) => (t.id === id ? { ...t, leaving: true } : t)))
        const removeTimer = setTimeout(() => {
          setToasts((cur) => cur.filter((t) => t.id !== id))
          timers.current.delete(id)
        }, exitMs)
        timers.current.set(id, [removeTimer])
      }, duration)
      timers.current.set(id, [leaveTimer])
      return id
    },
    [clearTimers, defaultDuration, exitMs, limit]
  )

  useEffect(() => {
    const map = timers.current
    return () => {
      map.forEach((list) => list.forEach((t) => clearTimeout(t)))
      map.clear()
    }
  }, [])

  return { toasts, toast, dismiss, remove }
}
