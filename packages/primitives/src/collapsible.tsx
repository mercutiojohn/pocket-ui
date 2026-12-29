import { createContext, useContext, useMemo } from 'react'
import type { PropsWithChildren } from 'react'
import { useDisclosure } from '@pocket-ui/core'
import type { UseDisclosureOptions } from '@pocket-ui/core'

export interface CollapsibleContextValue {
  open: boolean
  toggle: () => void
  setOpen: (open: boolean) => void
}

const CollapsibleContext = createContext<CollapsibleContextValue | null>(null)

export interface CollapsibleStateProps extends UseDisclosureOptions {
  className?: string
}

/** 无头：只提供 open 状态上下文，不渲染任何样式/节点语义之外的 UI 约定 */
export function CollapsibleState({ open, defaultOpen, onOpenChange, children }: PropsWithChildren<CollapsibleStateProps>) {
  const s = useDisclosure({ open, defaultOpen, onOpenChange })
  const value = useMemo(
    () => ({ open: s.isOpen, toggle: s.onToggle, setOpen: s.setOpen }),
    [s.isOpen, s.onToggle, s.setOpen]
  )
  return <CollapsibleContext.Provider value={value}>{children}</CollapsibleContext.Provider>
}

export function useCollapsible(): CollapsibleContextValue {
  const ctx = useContext(CollapsibleContext)
  if (!ctx) throw new Error('useCollapsible must be used within <CollapsibleState>')
  return ctx
}
