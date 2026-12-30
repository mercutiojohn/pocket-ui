import { Text, View } from '@tarojs/components'
import { useControllableState } from '@pocket-ui/core'

import { SlidingIndicator } from './sliding-indicator.js'
import { cn } from './cn.js'

export interface SegmentedOption {
  label: string
  value: string
  disabled?: boolean
}

export interface SegmentedProps {
  options: SegmentedOption[]
  value?: string
  defaultValue?: string
  className?: string
  onValueChange?: (value: string) => void
}

/**
 * 分段控制（touch-first）。
 * - 子项 flex-1 等分：容器被拉伸时自动占满；inline 使用内容宽度
 * - 选中指示块用 SlidingIndicator 滑动过渡（200ms）
 */
export function Segmented({ options, value, defaultValue, className, onValueChange }: SegmentedProps) {
  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue: defaultValue ?? options[0]?.value ?? '',
    onChange: onValueChange,
  })
  const count = options.length || 1
  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === current))
  return (
    <View className={cn('relative inline-flex rounded-lg bg-muted p-0.5', className)}>
      <SlidingIndicator count={count} index={selectedIndex} inset={2} />
      {options.map((o) => {
        const active = o.value === current
        return (
          <View
            key={o.value}
            className={cn(
              'relative flex h-9 flex-1 items-center justify-center rounded-md px-3 transition-colors',
              o.disabled && 'opacity-50'
            )}
            onClick={() => {
              if (!o.disabled) setCurrent(o.value)
            }}
            hoverClass='pocket-pressed'
            hoverStartTime={10}
            hoverStayTime={60}
          >
            <Text className={cn('text-sm', active ? 'font-medium text-foreground' : 'text-muted-foreground')}>
              {o.label}
            </Text>
          </View>
        )
      })}
    </View>
  )
}
