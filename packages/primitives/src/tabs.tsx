import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useControllableState } from '@pocket-ui/core'

export interface TabsContextValue {
  value: string
  setValue: (value: string) => void
  order: string[]
  register: (value: string) => void
  unregister: (value: string) => void
}

const TabsContext = createContext<TabsContextValue | null>(null)

export interface TabsRootProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  children?: any
}

/** 无头 Tabs：选中值 + trigger 顺序注册（供指示器计算位置） */
export function TabsRoot({ value, defaultValue = '', onValueChange, children }: TabsRootProps) {
  const [current, setValue] = useControllableState<string>({ value, defaultValue, onChange: onValueChange })
  const [order, setOrder] = useState<string[]>([])
  const register = useCallback((v: string) => {
    setOrder((prev) => (prev.includes(v) ? prev : [...prev, v]))
  }, [])
  const unregister = useCallback((v: string) => {
    setOrder((prev) => prev.filter((x) => x !== v))
  }, [])
  const ctx = useMemo(
    () => ({ value: current, setValue, order, register, unregister }),
    [current, setValue, order, register, unregister]
  )
  return <TabsContext.Provider value={ctx}>{children}</TabsContext.Provider>
}

export function useTabs(): TabsContextValue {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('useTabs must be used within <TabsRoot>')
  return ctx
}

export function useTabsTrigger(value: string, disabled?: boolean) {
  const ctx = useTabs()
  const { register, unregister } = ctx
  useEffect(() => {
    register(value)
    return () => unregister(value)
  }, [value, register, unregister])
  return {
    active: ctx.value === value,
    select: () => {
      if (!disabled) ctx.setValue(value)
    },
  }
}
