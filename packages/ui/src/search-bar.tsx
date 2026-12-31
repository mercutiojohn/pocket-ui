import { Input, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { useControllableState } from '@pocket-ui/core'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

export type SearchBarVariant = 'default' | 'grey' | 'outlined' | 'homepage'

export interface SearchBarProps {
  value?: string
  defaultValue?: string
  placeholder?: string
  cancelText?: string
  /** default（灰底 + 居中标签）· grey（白底条 + 灰输入框）· outlined（描边，取消常显）· homepage（首页大圆角） */
  variant?: SearchBarVariant
  disabled?: boolean
  className?: string
  onChange?: (value: string) => void
  onSearch?: (value: string) => void
  onClear?: () => void
  onCancel?: () => void
  onFocus?: () => void
  onBlur?: () => void
}

/**
 * SearchBar（WeUI 搜索栏交互 + shadcn 语义 token / Tailwind 刻度）：
 * - 收起态：居中搜索图标 + 「搜索」文字（bg-card / bg-muted 圆角输入框，rounded-md · h-10）
 * - 点击聚焦：文字渐隐缩小；图标 300ms 飞到左侧（left 43% → left-3）；
 *   右侧取消按钮 scale-75/opacity-0/max-w-0 → scale-100/opacity-100/max-w-20 渐显并挤压输入框
 * - 字号 text-base / text-sm，图标 16px，颜色与边框全部走 shadcn token（bg-muted / bg-card / border-input / text-primary / text-muted-foreground）
 */
export function SearchBar({
  value,
  defaultValue = '',
  placeholder = '搜索',
  cancelText = '取消',
  variant = 'default',
  disabled = false,
  className,
  onChange,
  onSearch,
  onClear,
  onCancel,
  onFocus,
  onBlur,
}: SearchBarProps) {
  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue,
    onChange: undefined,
  })
  const [focused, setFocused] = useState(false)

  const isOutlined = variant === 'outlined'
  const isHomepage = variant === 'homepage'
  const isGrey = variant === 'grey'
  const expanded = focused || isOutlined || isHomepage
  const showLabelText = !expanded

  const barCls =
    variant === 'outlined'
      ? 'bg-card px-4 py-2'
      : variant === 'homepage'
        ? 'bg-muted px-4 py-3'
        : isGrey
          ? 'bg-card px-3 py-2'
          : 'bg-muted px-3 py-2'
  const formCls =
    variant === 'outlined'
      ? 'h-10 rounded-md border border-input bg-transparent'
      : variant === 'homepage'
        ? 'h-12 rounded-lg bg-card'
        : isGrey
          ? 'h-10 rounded-md bg-muted'
          : 'h-10 rounded-md bg-card'

  const update = (next: string) => {
    setCurrent(next)
    onChange?.(next)
  }

  const handleCancel = () => {
    setFocused(false)
    if (current) update('')
    onCancel?.()
    try {
      const api = Taro as any
      if (typeof api.hideKeyboard === 'function') api.hideKeyboard()
    } catch {
      /* ignore */
    }
  }

  const clear = () => {
    update('')
    onClear?.()
  }

  const showCancelSlot = !isHomepage
  const cancelActive = focused || isOutlined

  return (
    <View className={cn('relative box-border flex w-full items-center', barCls, className)}>
      <View className={cn('relative flex min-w-0 flex-1 items-center transition-all duration-300 ease-out', formCls)}>
        {/* 展开态：左侧搜索图标（淡入并左移到位） */}
        <View
          className={cn(
            'pointer-events-none absolute left-3 top-0 z-[3] flex h-full items-center transition-all duration-300 ease-out',
            expanded ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
          )}
        >
          <Icon name='search' size={16} className='text-muted-foreground' />
        </View>

        {/* 收起态：图标 + 占位文字作为整体居中（任意文本长度都不会错位）；展开时渐隐左移 */}
        <View
          className={cn(
            'absolute inset-0 z-[2] flex items-center justify-center transition-all duration-200 ease-out',
            expanded
              ? 'pointer-events-none -translate-x-6 scale-95 opacity-0'
              : 'translate-x-0 scale-100 opacity-100'
          )}
          onClick={() => {
            if (!expanded && !disabled) setFocused(true)
          }}
        >
          <View className='flex min-w-0 items-center px-3'>
            <Icon name='search' size={16} className='mr-1.5 shrink-0 text-muted-foreground' />
            <Text className='truncate text-base leading-[1.4] text-muted-foreground'>{placeholder}</Text>
          </View>
        </View>

        <View
          className={cn(
            'flex h-full min-w-0 flex-1 items-center pl-9 transition-opacity duration-200 ease-out',
            expanded ? 'opacity-100' : 'pointer-events-none opacity-0'
          )}
        >
          <Input
            className={cn(
              'h-full min-w-0 flex-1 bg-transparent py-0 text-base leading-[1.4] text-foreground',
              isHomepage ? 'h-12' : 'h-10'
            )}
            value={current}
            placeholder={isHomepage ? placeholder : ''}
            placeholderClass='text-muted-foreground'
            disabled={disabled}
            focus={focused}
            confirmType='search'
            onInput={(e: any) => update(e.detail?.value ?? '')}
            onConfirm={() => onSearch?.(current)}
            onFocus={() => onFocus?.()}
            onBlur={() => onBlur?.()}
          />
          {current && expanded && !disabled ? (
            <View className='flex h-full shrink-0 items-center pl-1.5 pr-3' onClick={clear}>
              <View className='flex h-4 w-4 items-center justify-center rounded-full bg-muted-foreground/40'>
                <Icon name='x' size={10} strokeWidth={2.5} className='text-background' />
              </View>
            </View>
          ) : null}
        </View>
      </View>

      {showCancelSlot ? (
        <View
          className={cn(
            'flex h-10 shrink-0 origin-right items-center overflow-hidden ease-out',
            'transition-all duration-300',
            cancelActive
              ? 'ml-3 max-w-20 scale-100 opacity-100'
              : 'pointer-events-none ml-0 max-w-0 scale-75 opacity-0'
          )}
          onClick={cancelActive ? handleCancel : undefined}
        >
          <Text className={cn('pl-0.5 leading-[1.4] text-primary', isOutlined ? 'text-sm' : 'text-base')}>{cancelText}</Text>
        </View>
      ) : null}
    </View>
  )
}
