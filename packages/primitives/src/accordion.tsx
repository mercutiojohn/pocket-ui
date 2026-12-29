import { createContext, useCallback, useContext, useMemo, useState } from 'react'

export type AccordionType = 'single' | 'multiple'

export interface AccordionContextValue {
  type: AccordionType
  openValues: string[]
  toggle: (value: string) => void
}

const AccordionContext = createContext<AccordionContextValue | null>(null)
const AccordionItemContext = createContext<string>('')

export interface AccordionRootProps {
  type?: AccordionType
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (values: string[]) => void
  children?: any
}

export function AccordionRoot({ type = 'single', value, defaultValue = [], onValueChange, children }: AccordionRootProps) {
  const [inner, setInner] = useState<string[]>(defaultValue)
  const openValues = value ?? inner
  const toggle = useCallback(
    (v: string) => {
      const isOpen = openValues.includes(v)
      let next: string[]
      if (type === 'multiple') {
        next = isOpen ? openValues.filter((x) => x !== v) : [...openValues, v]
      } else {
        next = isOpen ? [] : [v]
      }
      if (value === undefined) setInner(next)
      onValueChange?.(next)
    },
    [openValues, type, value, onValueChange]
  )
  const ctx = useMemo(() => ({ type, openValues, toggle }), [type, openValues, toggle])
  return <AccordionContext.Provider value={ctx}>{children}</AccordionContext.Provider>
}

export function AccordionItemState({ value, children }: { value: string; children?: any }) {
  return <AccordionItemContext.Provider value={value}>{children}</AccordionItemContext.Provider>
}

export function useAccordion(): AccordionContextValue {
  const ctx = useContext(AccordionContext)
  if (!ctx) throw new Error('useAccordion must be used within <AccordionRoot>')
  return ctx
}

export function useAccordionItem() {
  const ctx = useAccordion()
  const value = useContext(AccordionItemContext)
  return {
    open: ctx.openValues.includes(value),
    toggle: () => ctx.toggle(value),
  }
}
