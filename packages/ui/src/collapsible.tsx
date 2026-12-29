import { View } from '@tarojs/components'
import { createContext, useContext, useMemo } from 'react'
import { useDisclosure } from '@pocket-ui/core'

import { cn } from './cn.js'

interface CollapsibleContextValue {
  open: boolean
  toggle: () => void
  setOpen: (open: boolean) => void
}

const CollapsibleContext = createContext<CollapsibleContextValue | null>(null)

export interface CollapsibleProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
  children?: any
}

export function Collapsible({ open, defaultOpen = false, onOpenChange, className, children }: CollapsibleProps) {
  const s = useDisclosure({ open, defaultOpen, onOpenChange })
  const value = useMemo(
    () => ({ open: s.isOpen, toggle: s.onToggle, setOpen: s.setOpen }),
    [s.isOpen, s.onToggle, s.setOpen]
  )
  return (
    <CollapsibleContext.Provider value={value}>
      <View className={className}>{children}</View>
    </CollapsibleContext.Provider>
  )
}

export function CollapsibleTrigger({ className, children }: { className?: string; children?: any }) {
  const ctx = useContext(CollapsibleContext)
  if (!ctx) throw new Error('CollapsibleTrigger must be used within <Collapsible>')
  return (
    <View
      className={cn('flex min-h-11 items-center justify-between', className)}
      onClick={ctx.toggle}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
    >
      {children}
    </View>
  )
}

export function CollapsibleContent({ className, children }: { className?: string; children?: any }) {
  const ctx = useContext(CollapsibleContext)
  if (!ctx) throw new Error('CollapsibleContent must be used within <Collapsible>')
  if (!ctx.open) return null
  return <View className={className}>{children}</View>
}
