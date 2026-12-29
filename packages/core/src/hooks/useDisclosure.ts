import { useCallback } from 'react'

import { useControllableState } from './useControllableState.js'

export interface UseDisclosureOptions {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export interface UseDisclosureReturn {
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  onToggle: () => void
  setOpen: (open: boolean) => void
}

export function useDisclosure(options: UseDisclosureOptions = {}): UseDisclosureReturn {
  const { open, defaultOpen = false, onOpenChange } = options
  const [isOpen, setOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })

  const onOpen = useCallback(() => setOpen(true), [setOpen])
  const onClose = useCallback(() => setOpen(false), [setOpen])
  const onToggle = useCallback(() => setOpen(!isOpen), [isOpen, setOpen])

  return { isOpen, onOpen, onClose, onToggle, setOpen }
}
