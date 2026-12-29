import { useCallback } from 'react'
import { useDismissable, usePresence, useScrollLock } from '@pocket-ui/core'

export interface UseOverlayOptions {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** 与动效时长保持一致（退场动画结束才卸载） */
  motionMs?: number
}

export interface UseOverlayReturn {
  /** 是否应挂载（open 或退场动画中） */
  mounted: boolean
  /** 退场动画中（决定 enter/exit 动效类） */
  exiting: boolean
  /** weapp 遮罩 catchMove（防滚动穿透） */
  catchMove: boolean
  /** 关闭（退场中忽略重复触发） */
  close: () => void
}

/** 弹层公共无头逻辑：presence 退场 + 滚动锁 + Esc/遮罩可关闭 */
export function useOverlay({ open, onOpenChange, motionMs = 240 }: UseOverlayOptions): UseOverlayReturn {
  const { mounted, exiting } = usePresence(open, motionMs)
  const { catchMove } = useScrollLock(mounted)
  const close = useCallback(() => {
    if (!exiting) onOpenChange(false)
  }, [exiting, onOpenChange])
  useDismissable({ open, onDismiss: close })
  return { mounted, exiting, catchMove, close }
}
