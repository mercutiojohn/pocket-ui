import { Text, View } from '@tarojs/components'
import { useControllableState } from '@pocket-ui/core'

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
 * - 选中指示块用 transform 滑动过渡（200ms）
 */
export function Segmented({ options, value, defaultValue, className, onValueChange }: SegmentedProps) {
  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue: defaultValue ?? options[0]?.value ?? '',
    onChange: onValueChange,
  })
  const count = options.length || 1
  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === current))
  const indicatorStyle = [
    'position:absolute',
    'top:4px',
    'bottom:4px',
    'left:4px',
    `width:calc((100% - 8px) / ${count})`,
    `transform:translateX(${selectedIndex * 100}%)`,
    'transition:transform 200ms cubic-bezier(0.32,0.72,0,1)',
  ].join(';')

  return (
    <View className={cn('relative inline-flex rounded-lg bg-muted p-1', className)}>
      <View className='rounded-md bg-background shadow-sm' style={indicatorStyle} />
      {options.map((o) => {
        const active = o.value === current
        return (
          <View
            key={o.value}
            className={cn(
              'relative flex h-11 flex-1 items-center justify-center rounded-md px-4 transition-colors',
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
