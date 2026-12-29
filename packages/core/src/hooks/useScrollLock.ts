import { useEffect } from 'react'

let lockCount = 0
let prevOverflow = ''

export interface UseScrollLockResult {
  /** weapp：传给遮罩 View 的 catchMove，阻止滚动穿透 */
  catchMove: boolean
}

/**
 * 弹层打开时锁页面滚动：H5 改 body overflow，weapp 用 catchMove（遮罩上拦截 touchmove）。
 */
export function useScrollLock(locked: boolean): UseScrollLockResult {
  useEffect(() => {
    if (!locked) return
    if (typeof document === 'undefined' || !document.body) return
    if (lockCount === 0) {
      prevOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    }
    lockCount++
    return () => {
      lockCount = Math.max(0, lockCount - 1)
      if (lockCount === 0 && typeof document !== 'undefined' && document.body) {
        document.body.style.overflow = prevOverflow
      }
    }
  }, [locked])

  return { catchMove: locked }
}
