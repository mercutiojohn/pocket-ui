import { useEffect, useRef, useState } from 'react'

export interface UsePresenceResult {
  /** 是否应挂载（open 或退场动画期间为 true） */
  mounted: boolean
  /** 是否处于退场动画阶段 */
  exiting: boolean
}

/**
 * 保留子树的「存在感」：open 变 false 后延迟 duration 毫秒再卸载，
 * 给退场动画留时间（不依赖 animationend 事件，跨端稳定）。
 */
export function usePresence(open: boolean, duration = 240): UsePresenceResult {
  const [mounted, setMounted] = useState(open)
  const [exiting, setExiting] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (timer.current) {
      clearTimeout(timer.current)
      timer.current = null
    }
    if (open) {
      setMounted(true)
      setExiting(false)
    } else if (mounted) {
      setExiting(true)
      timer.current = setTimeout(() => {
        setExiting(false)
        setMounted(false)
      }, duration)
    }
    return () => {
      if (timer.current) {
        clearTimeout(timer.current)
        timer.current = null
      }
    }
  }, [open, duration, mounted])

  return { mounted, exiting }
}
