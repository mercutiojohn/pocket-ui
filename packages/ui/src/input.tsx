import { Input as TaroInput, Text, Textarea as TaroTextarea } from '@tarojs/components'
import { useControllableState } from '@pocket-ui/core'

import { cn } from './cn.js'

export interface InputProps {
  value?: string
  defaultValue?: string
  placeholder?: string
  disabled?: boolean
  className?: string
  /** 对应 Taro Input 的 type：text / number / digit / idcard 等 */
  type?: any
  onValueChange?: (value: string) => void
}

export function Input({ value, defaultValue = '', placeholder, disabled, className, type, onValueChange }: InputProps) {
  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  return (
    <TaroInput
      className={cn(
        'h-12 w-full rounded-md border border-input bg-background px-3 text-base text-foreground',
        disabled && 'opacity-50',
        className
      )}
      value={current}
      placeholder={placeholder}
      placeholderClass='text-muted-foreground'
      disabled={disabled}
      type={type}
      onInput={(e: any) => setCurrent(e.detail?.value ?? '')}
    />
  )
}

export interface TextareaProps extends InputProps {
  rows?: number
}

export function Textarea({ value, defaultValue = '', placeholder, disabled, className, onValueChange }: TextareaProps) {
  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  return (
    <TaroTextarea
      className={cn(
        'h-28 w-full rounded-md border border-input bg-background p-3 text-base text-foreground',
        disabled && 'opacity-50',
        className
      )}
      value={current}
      placeholder={placeholder}
      placeholderClass='text-muted-foreground'
      disabled={disabled}
      onInput={(e: any) => setCurrent(e.detail?.value ?? '')}
    />
  )
}

export interface LabelProps {
  className?: string
  children?: any
}

export function Label({ className, children }: LabelProps) {
  return (
    <Text className={cn('block text-sm font-medium text-foreground', className)}>
      {children}
    </Text>
  )
}
