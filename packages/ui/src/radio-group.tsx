import { Text, View } from '@tarojs/components'
import { RadioGroupRoot, useRadioGroupItem } from '@pocket-ui/primitives'

import { cn } from './cn.js'

export interface RadioGroupProps {
  value?: string
  defaultValue?: string
  disabled?: boolean
  className?: string
  children?: any
  onValueChange?: (value: string) => void
}

/** 样式层：无头状态来自 @pocket-ui/primitives 的 RadioGroupRoot */
export function RadioGroup({ value, defaultValue, disabled, className, children, onValueChange }: RadioGroupProps) {
  return (
    <RadioGroupRoot value={value} defaultValue={defaultValue} disabled={disabled} onValueChange={onValueChange}>
      <View className={cn('flex flex-col gap-1', className)}>{children}</View>
    </RadioGroupRoot>
  )
}

export interface RadioGroupItemProps {
  value: string
  disabled?: boolean
  className?: string
  children?: any
}

export function RadioGroupItem({ value, disabled, className, children }: RadioGroupItemProps) {
  const { checked, disabled: isDisabled, select } = useRadioGroupItem(value, disabled)
  return (
    <View
      className={cn('flex h-11 items-center gap-2', isDisabled && 'opacity-50', className)}
      onClick={select}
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
