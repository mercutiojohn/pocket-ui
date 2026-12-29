import { createContext, useContext, useMemo } from 'react'
import { useControllableState } from '@pocket-ui/core'

export interface RadioGroupContextValue {
  value: string
  setValue: (value: string) => void
  disabled?: boolean
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null)

export interface RadioGroupRootProps {
  value?: string
  defaultValue?: string
  disabled?: boolean
  onValueChange?: (value: string) => void
  children?: any
}

export function RadioGroupRoot({ value, defaultValue = '', disabled, onValueChange, children }: RadioGroupRootProps) {
  const [current, setValue] = useControllableState<string>({ value, defaultValue, onChange: onValueChange })
  const ctx = useMemo<RadioGroupContextValue>(() => ({ value: current, setValue, disabled }), [current, setValue, disabled])
  return <RadioGroupContext.Provider value={ctx}>{children}</RadioGroupContext.Provider>
}

export function useRadioGroup(): RadioGroupContextValue {
  const ctx = useContext(RadioGroupContext)
  if (!ctx) throw new Error('useRadioGroup must be used within <RadioGroupRoot>')
  return ctx
}

export function useRadioGroupItem(itemValue: string, itemDisabled?: boolean) {
  const ctx = useRadioGroup()
  const disabled = !!(ctx.disabled || itemDisabled)
  return {
    checked: ctx.value === itemValue,
    disabled,
    select: () => {
      if (!disabled) ctx.setValue(itemValue)
    },
  }
}
