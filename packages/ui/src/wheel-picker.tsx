import { Text, View } from '@tarojs/components'
import { useCallback, useMemo } from 'react'
import { useControllableState, useWheel } from '@pocket-ui/core'

import { cn } from './cn.js'

export type WheelItem = string | { label: string; value?: string }

export interface WheelColumn {
  items: WheelItem[]
}

export interface WheelPickerProps {
  columns: WheelColumn[]
  /** 各列选中下标 */
  value?: number[]
  defaultValue?: number[]
  onChange?: (indexes: number[], labels: string[]) => void
  title?: string
  itemHeight?: number
  visibleCount?: number
  showHeader?: boolean
  cancelText?: string
  confirmText?: string
  onCancel?: () => void
  onConfirm?: (indexes: number[], labels: string[]) => void
  /** 是否画外边框/底色（默认 true；放进 BottomSheet 内用 false） */
  bordered?: boolean
  className?: string
}

const itemLabel = (it: WheelItem) => (typeof it === 'string' ? it : it.label)

function WheelColumnView({
  items,
  index,
  itemHeight,
  visibleCount,
  onSelect,
}: {
  items: WheelItem[]
  index: number
  itemHeight: number
  visibleCount: number
  onSelect: (index: number) => void
}) {
  const pad = ((visibleCount - 1) / 2) * itemHeight
  const wheel = useWheel({ count: items.length, itemHeight, value: index, onChange: onSelect })
  return (
    <View className='relative h-full flex-1 overflow-hidden' style='touch-action:none' catchMove {...wheel.bind}>
      <View
        style={`transform:translateY(${-wheel.offset}px);transition:${
          wheel.dragging ? 'none' : 'transform 280ms cubic-bezier(0.22,1,0.36,1)'
        }`}
      >
        <View style={`height:${pad}px`} />
        {items.map((it, i) => (
          <View key={i} className='flex items-center justify-center' style={`height:${itemHeight}px`}>
            <Text
              className={cn(
                'text-base',
                i === wheel.index ? 'font-medium text-foreground' : 'text-muted-foreground'
              )}
            >
              {itemLabel(it)}
            </Text>
          </View>
        ))}
        <View style={`height:${pad}px`} />
      </View>
    </View>
  )
}

/**
 * Wheel Picker：滚轮选择器（useWheel 惯性 + 吸附；支持多列，列可由外部状态联动实现级联）。
 * 命中区 44px/项；松手按速度投影吸附。
 */
export function WheelPicker({
  columns,
  value,
  defaultValue,
  onChange,
  title,
  itemHeight = 44,
  visibleCount = 5,
  showHeader = false,
  cancelText = '取消',
  confirmText = '确定',
  onCancel,
  onConfirm,
  bordered = true,
  className,
}: WheelPickerProps) {
  const [current, setCurrent] = useControllableState<number[]>({
    value,
    defaultValue: defaultValue ?? columns.map(() => 0),
    onChange: undefined,
  })
  const indexes = useMemo(
    () => columns.map((c, i) => Math.max(0, Math.min(c.items.length - 1, current[i] ?? 0))),
    [columns, current]
  )
  const labels = useMemo(() => columns.map((c, i) => itemLabel(c.items[indexes[i] ?? 0] ?? '')), [columns, indexes])

  const emit = useCallback(
    (next: number[]) => {
      setCurrent(next)
      onChange?.(next, columns.map((c, i) => itemLabel(c.items[next[i] ?? 0] ?? '')))
    },
    [columns, onChange, setCurrent]
  )

  const selectColumn = (col: number, idx: number) => {
    const next = indexes.slice()
    next[col] = idx
    emit(next)
  }

  return (
    <View className={cn('w-full overflow-hidden', bordered ? 'rounded-lg border border-border bg-card' : '', className)}>
      {showHeader ? (
        <View className='flex h-12 items-center justify-between border-b border-border px-2'>
          <View
            className='flex h-11 items-center rounded-md px-3'
            hoverClass='pp-btn-ghost'
            hoverStartTime={10}
            hoverStayTime={60}
            onClick={() => onCancel?.()}
          >
            <Text className='text-sm text-muted-foreground'>{cancelText}</Text>
          </View>
          {title ? <Text className='text-sm font-medium text-card-foreground'>{title}</Text> : <View />}
          <View
            className='flex h-11 items-center rounded-md px-3'
            hoverClass='pp-btn-ghost'
            hoverStartTime={10}
            hoverStayTime={60}
            onClick={() => onConfirm?.(indexes, labels)}
          >
            <Text className='text-sm font-medium text-primary'>{confirmText}</Text>
          </View>
        </View>
      ) : null}
      <View className='relative w-full' style={`height:${itemHeight * visibleCount}px`}>
        {/* 中间命中带 */}
        <View
          className='pointer-events-none absolute left-0 right-0 z-10 border-y border-border'
          style={`top:${((visibleCount - 1) / 2) * itemHeight}px;height:${itemHeight}px`}
        />
        <View className='flex h-full w-full'>
          {columns.map((c, i) => (
            <WheelColumnView
              key={i}
              items={c.items}
              index={indexes[i] ?? 0}
              itemHeight={itemHeight}
              visibleCount={visibleCount}
              onSelect={(idx) => selectColumn(i, idx)}
            />
          ))}
        </View>
      </View>
    </View>
  )
}
