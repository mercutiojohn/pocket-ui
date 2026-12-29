import { Input as TaroInput, Text, View } from '@tarojs/components'
import { useControllableState } from '@pocket-ui/core'

import { cn } from './cn.js'

export interface InputOTPProps {
  length?: number
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  /** 是否显示每格边框（默认 true） */
  bordered?: boolean
  className?: string
}

/** Input OTP：6 格验证码（数字过滤 + 受控序列；真实输入框透明覆盖，点击即聚焦） */
export function InputOTP({ length = 6, value, defaultValue = '', onValueChange, disabled, bordered = true, className }: InputOTPProps) {
  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  const chars = current.slice(0, length).split('')
  return (
    <View className={cn('relative w-full', className)}>
      <View className='flex items-center gap-2'>
        {Array.from({ length }).map((_, i) => (
          <View
            key={i}
            className={cn(
              'flex h-12 w-11 items-center justify-center rounded-md border bg-background',
              !bordered ? 'border-transparent' : i === chars.length ? 'border-primary' : 'border-input',
              disabled && 'opacity-50'
            )}
          >
            <Text className='text-lg font-medium text-foreground'>{chars[i] ?? ''}</Text>
          </View>
        ))}
      </View>
      <TaroInput
        className='absolute inset-0 opacity-0'
        type='number'
        maxlength={length}
        value={current}
        disabled={disabled}
        onInput={(e: any) => setCurrent(String(e.detail?.value ?? '').replace(/\D/g, '').slice(0, length))}
      />
    </View>
  )
}
