import { View } from '@tarojs/components'

import { cn } from './cn.js'

export interface SlidingIndicatorProps {
  /** 等分份数（= 选项数量） */
  count: number
  /** 当前选中项下标（0-based） */
  index: number
  /**
   * pill：白色胶囊块（Segmented / pill Tabs）
   * line：底部滑动下划线（默认 Tabs 形态）
   */
  variant?: 'pill' | 'line'
  /** pill 时与容器边缘的内边距 px（对应 p-1 = 4px） */
  inset?: number
  className?: string
}

/**
 * 等分滑动指示器（Segmented / Tabs 共用）：
 * 宽度 = 等分一格，translateX(index * 100%) 平滑过渡。
 */
export function SlidingIndicator({ count, index, variant = 'pill', inset = 4, className }: SlidingIndicatorProps) {
  const n = Math.max(count, 1)
  const move = `transform:translateX(${Math.max(index, 0) * 100}%)`
  const transition = 'transition:transform 200ms cubic-bezier(0.32,0.72,0,1)'
  const style =
    variant === 'line'
      ? ['position:absolute', 'bottom:0', 'left:0', `width:calc(100% / ${n})`, move, transition].join(';')
      : [
          'position:absolute',
          `top:${inset}px`,
          `bottom:${inset}px`,
          `left:${inset}px`,
          `width:calc((100% - ${inset * 2}px) / ${n})`,
          move,
          transition,
        ].join(';')
  return (
    <View
      className={cn(
        variant === 'line' ? 'h-0.5 rounded-full bg-primary' : 'rounded-md bg-background shadow-sm',
        className
      )}
      style={style}
    />
  )
}
