import { Input as TaroInput, Text, View } from '@tarojs/components'
import { useEffect, useRef, useState } from 'react'
import { useControllableState } from '@pocket-ui/core'

import { NumberKeyboard } from './number-keyboard.js'
import { cn } from './cn.js'

export interface InputOTPProps {
  length?: number
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  /** 是否显示每格边框（默认 true） */
  bordered?: boolean
  /**
   * 输入方式：
   * - native（默认）：隐藏原生输入框 + 系统键盘
   * - numpad：点按弹出 NumberKeyboard（不走系统键盘，输满自动收起；金额/验证码常见形态）
   */
  numpad?: boolean
  /** numpad 模式下输满后的回调 */
  onComplete?: (value: string) => void
  className?: string
}

/** Input OTP：验证码格（数字过滤 + 受控序列；可选 numpad 自定义键盘模式） */
export function InputOTP({
  length = 6,
  value,
  defaultValue = '',
  onValueChange,
  disabled,
  bordered = true,
  numpad = false,
  onComplete,
  className,
}: InputOTPProps) {
  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  const [focused, setFocused] = useState(false)
  // 记录「打开时已是输满状态」：允许已输满后再点开编辑（删除/修改），只有新输满才自动收起
  const completeRef = useRef(false)
  const chars = current.slice(0, length).split('')

  useEffect(() => {
    if (current.length < length) completeRef.current = false
    if (numpad && focused && current.length >= length && !completeRef.current) {
      completeRef.current = true
      setFocused(false)
      onComplete?.(current.slice(0, length))
    }
  }, [numpad, focused, current, length, onComplete])

  const append = (key: string) => {
    const digits = String(key).replace(/\D/g, '')
    if (!digits) return
    setCurrent((current + digits).replace(/\D/g, '').slice(0, length))
  }

  return (
    <View className={cn('relative w-full', className)}>
      <View
        className='flex items-center gap-2'
        onClick={() => {
          if (!disabled && numpad) {
            completeRef.current = current.length >= length
            setFocused(true)
          }
        }}
      >
        {Array.from({ length }).map((_, i) => {
          const active = numpad ? focused && i === chars.length : i === chars.length
          return (
            <View
              key={i}
              className={cn(
                'flex h-12 w-11 items-center justify-center rounded-md border bg-background',
                !bordered ? 'border-transparent' : active ? 'border-primary' : 'border-input',
                disabled && 'opacity-50'
              )}
            >
              <Text className='text-lg font-medium text-foreground'>{chars[i] ?? ''}</Text>
            </View>
          )
        })}
      </View>
      {numpad ? (
        <NumberKeyboard
          visible={focused && !disabled}
          title='输入验证码'
          extraKey=''
          showOverlay={false}
          onClose={() => setFocused(false)}
          onInput={append}
          onDelete={() => setCurrent(current.slice(0, -1))}
        />
      ) : (
        <TaroInput
          className='absolute inset-0 opacity-0'
          type='number'
          maxlength={length}
          value={current}
          disabled={disabled}
          onInput={(e: any) => setCurrent(String(e.detail?.value ?? '').replace(/\D/g, '').slice(0, length))}
        />
      )}
    </View>
  )
}
