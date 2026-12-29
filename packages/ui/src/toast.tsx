import { Text, View } from '@tarojs/components'
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useToastQueue } from '@pocket-ui/core'
import type { ToastItem as ToastQueueItem, ToastOptions } from '@pocket-ui/core'

import { cn } from './cn.js'

interface ToastContextValue {
  toast: (options: ToastOptions) => string
  dismiss: (id?: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export interface ToastProviderProps {
  children?: ReactNode
  /** 同屏最多条数（默认 3） */
  limit?: number
  /** 左右滑动清除（原版 swipe to dismiss，默认开） */
  swipeToDismiss?: boolean
}

const SWIPE_DISTANCE = 70
const SWIPE_VELOCITY = 0.6

interface ToastItemViewProps {
  item: ToastQueueItem
  swipeToDismiss: boolean
  onDismiss: (id: string) => void
  onRemove: (id: string) => void
}

function ToastItemView({ item, swipeToDismiss, onDismiss, onRemove }: ToastItemViewProps) {
  const [dx, setDx] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [swipeOut, setSwipeOut] = useState<0 | 1 | -1>(0)
  const start = useRef({ x: 0, t: 0, active: false })

  const point = (e: any) => (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0])

  const onTouchStart = useCallback(
    (e: any) => {
      if (!swipeToDismiss || swipeOut !== 0) return
      const p = point(e)
      if (!p) return
      start.current = { x: p.clientX, t: e.timeStamp || 0, active: true }
    },
    [swipeToDismiss, swipeOut]
  )

  const onTouchMove = useCallback(
    (e: any) => {
      if (!start.current.active) return
      const p = point(e)
      if (!p) return
      if (!dragging) setDragging(true)
      setDx(p.clientX - start.current.x)
    },
    [dragging]
  )

  const onTouchEnd = useCallback(
    (e: any) => {
      if (!start.current.active) return
      start.current.active = false
      setDragging(false)
      const p = point(e)
      const finalDx = p ? p.clientX - start.current.x : dx
      const dt = (e.timeStamp || 0) - start.current.t
      const velocity = dt > 0 ? finalDx / dt : 0
      const shouldDismiss = Math.abs(finalDx) > SWIPE_DISTANCE || Math.abs(velocity) > SWIPE_VELOCITY
      if (shouldDismiss) {
        const dir: 1 | -1 = finalDx >= 0 ? 1 : -1
        setDx(finalDx)
        setSwipeOut(dir)
        setTimeout(() => onRemove(item.id), 180)
      } else {
        setDx(0)
      }
    },
    [dx, item.id, onRemove]
  )

  const style =
    swipeOut !== 0
      ? `transform:translateX(${swipeOut * 120}%);opacity:0;transition:transform 180ms ease,opacity 180ms ease`
      : dragging
        ? `transform:translateX(${dx}px);transition:none`
        : `transform:translateX(0);transition:transform 150ms cubic-bezier(0.32,0.72,0,1)`

  // 拖动/滑出时不再挂 enter 动画类（animation 的 transform 会覆盖行内位移）
  const motionCls = swipeOut !== 0 || dragging || dx !== 0 ? '' : item.leaving ? 'pocket-toast-exit' : 'pocket-toast-enter'

  return (
    <View
      className={cn(
        'pocket-toast-item pointer-events-auto w-full max-w-xs rounded-lg border px-4 py-3 shadow-lg',
        motionCls,
        item.variant === 'destructive'
          ? 'border-destructive bg-destructive text-destructive-foreground'
          : 'border-border bg-popover text-popover-foreground'
      )}
      style={style}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      onClick={() => onDismiss(item.id)}
    >
      {item.title ? <Text className='block text-sm font-semibold'>{item.title}</Text> : null}
      {item.description ? (
        <Text
          className={cn(
            'mt-0.5 block text-xs',
            item.variant === 'destructive' ? 'text-destructive-foreground' : 'text-muted-foreground'
          )}
        >
          {item.description}
        </Text>
      ) : null}
    </View>
  )
}

/** Toast 宿主：context + 底部居中的 toast 视口（避开安全区；队列/替换/自动消失由 core useToastQueue 提供，支持左右滑动清除） */
export function ToastProvider({ children, limit = 3, swipeToDismiss = true }: ToastProviderProps) {
  const { toasts, toast, dismiss, remove } = useToastQueue({ limit })
  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss])
  return (
    <ToastContext.Provider value={value}>
      {children}
      <View
        className='pointer-events-none fixed inset-x-0 z-[100] flex flex-col items-center gap-2 px-4'
        style='bottom:calc(env(safe-area-inset-bottom) + 24px)'
      >
        {toasts.map((t) => (
          <ToastItemView key={t.id} item={t} swipeToDismiss={swipeToDismiss} onDismiss={dismiss} onRemove={remove} />
        ))}
      </View>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within <ToastProvider>')
  return ctx
}
