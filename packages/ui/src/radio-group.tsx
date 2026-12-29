import { Text, View } from '@tarojs/components'
import { createContext, useContext, useMemo } from 'react'
import { useControllableState } from '@pocket-ui/core'

import { cn } from './cn.js'

interface RadioGroupContextValue {
  value: string
  setValue: (value: string) => void
  disabled?: boolean
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null)

export interface RadioGroupProps {
  value?: string
  defaultValue?: string
  disabled?: boolean
  className?: string
  children?: any
  onValueChange?: (value: string) => void
}

export function RadioGroup({ value, defaultValue = '', disabled, className, children, onValueChange }: RadioGroupProps) {
  const [current, setValue] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  const ctx = useMemo<RadioGroupContextValue>(
    () => ({ value: current, setValue, disabled }),
    [current, setValue, disabled]
  )
  return (
    <RadioGroupContext.Provider value={ctx}>
      <View className={cn('flex flex-col gap-1', className)}>{children}</View>
    </RadioGroupContext.Provider>
  )
}

export interface RadioGroupItemProps {
  value: string
  disabled?: boolean
  className?: string
  children?: any
}

export function RadioGroupItem({ value, disabled, className, children }: RadioGroupItemProps) {
  const ctx = useContext(RadioGroupContext)
  if (!ctx) throw new Error('RadioGroupItem must be used within <RadioGroup>')
  const checked = ctx.value === value
  const isDisabled = disabled || ctx.disabled
  return (
    <View
      className={cn('flex h-11 items-center gap-2', isDisabled && 'opacity-50', className)}
      onClick={() => {
        if (!isDisabled) ctx.setValue(value)
      }}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
    >
      <View
        className={cn(
          'flex h-5 w-5 items-center justify-center rounded-full border',
          checked ? 'border-primary' : 'border-input'
        )}
      >
        {checked ? <View className='h-2.5 w-2.5 rounded-full bg-primary' /> : null}
      </View>
      {children ? <Text className='text-sm text-foreground'>{children}</Text> : null}
    </View>
  )
}
