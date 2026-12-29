import type { ReactNode } from 'react'

import { useDisclosure } from '@pocket-ui/core'

export interface DisclosureState {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  onToggle: () => void
  setOpen: (open: boolean) => void
}

export interface DisclosureProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** 无头：不渲染任何 DOM，只把状态交给使用者 */
  children: (state: DisclosureState) => ReactNode
}

/**
 * 最小无头原语示例：受控/非受控展开状态。
 * 用 render prop（小程序没有 asChild / Slot）。
 */
export function Disclosure({ open, defaultOpen, onOpenChange, children }: DisclosureProps) {
  const state = useDisclosure({ open, defaultOpen, onOpenChange })
  return <>{children(state)}</>
}
