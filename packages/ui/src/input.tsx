import { Input as TaroInput, Text, Textarea as TaroTextarea, View } from '@tarojs/components'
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
  /** 是否绘制外边框（默认 true；InputGroup 内部用 false） */
  bordered?: boolean
  onValueChange?: (value: string) => void
}

/**
 * Input：外层 View 负责边框/高度（与 Select/DatePicker 触发器一致），
 * 内层 Taro Input 透明无边框（原生 input 的边框样式在小程序端不稳定）。
 */
export function Input({ value, defaultValue = '', placeholder, disabled, className, type, bordered = true, onValueChange }: InputProps) {
  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  return (
    <View
      className={cn(
        'flex h-12 w-full items-center',
        bordered && 'rounded-md border border-input bg-background px-3',
        disabled && 'opacity-50',
        className
      )}
    >
      <TaroInput
        className='h-11 w-full min-w-0 flex-1 bg-transparent text-base text-foreground'
        value={current}
        placeholder={placeholder}
        placeholderClass='text-muted-foreground'
        disabled={disabled}
        type={type}
        onInput={(e: any) => setCurrent(e.detail?.value ?? '')}
      />
    </View>
  )
}

export interface TextareaProps extends InputProps {
  rows?: number
}

export function Textarea({ value, defaultValue = '', placeholder, disabled, className, bordered = true, onValueChange }: TextareaProps) {
  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  return (
    <View
      className={cn(
        'w-full',
        bordered && 'rounded-md border border-input bg-background',
        disabled && 'opacity-50',
        className
      )}
    >
      <TaroTextarea
        className='h-28 w-full bg-transparent p-3 text-base text-foreground'
        value={current}
        placeholder={placeholder}
        placeholderClass='text-muted-foreground'
        disabled={disabled}
        onInput={(e: any) => setCurrent(e.detail?.value ?? '')}
      />
    </View>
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
