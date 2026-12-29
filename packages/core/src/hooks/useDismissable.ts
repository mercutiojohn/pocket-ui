import { useEffect } from 'react'

export interface UseDismissableOptions {
  open: boolean
  onDismiss: () => void
  /** 禁用 Esc 关闭（例如需要强确认的场景） */
  disableEscape?: boolean
}

/**
 * 可关闭弹层的通用关闭逻辑（Esc / 外部动作）。
 * 点的遮罩与返回键由调用方/适配层接到 onDismiss。
 */
export function useDismissable({ open, onDismiss, disableEscape }: UseDismissableOptions): void {
  useEffect(() => {
    if (!open || disableEscape) return
    if (typeof document === 'undefined' || !document.addEventListener) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onDismiss, disableEscape])
}
