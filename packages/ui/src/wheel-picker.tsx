import { Text, View } from '@tarojs/components'
import { useControllableState, useWheel } from '@pocket-ui/core'

import { cn } from './cn.js'

export type WheelItem = string | { label: string; value?: string; disabled?: boolean }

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
  /** 是否画外边框/底色（默认 true；放进弹层内用 false） */
  bordered?: boolean
  className?: string
}

export const itemLabel = (it: WheelItem) => (typeof it === 'string' ? it : it.label)
export const itemDisabled = (it: WheelItem | undefined) => !!it && typeof it !== 'string' && !!it.disabled

/** WeUI.js 默认值：选中间项并跳过 disabled */
export function defaultWheelIndex(items: WheelItem[]): number {
  if (!items.length) return 0
  let i = Math.floor(items.length / 2)
  let count = 0
  while (items[i] && itemDisabled(items[i])) {
    i = (i + 1) % items.length
    if (++count > items.length) return 0
  }
  return i
}

// WeUI picker 列：上下 112px 渐隐遮罩（card 95% → 60%），纯 Tailwind 任意值
const PICKER_MASK =
  'pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(180deg,hsl(var(--card)/0.95),hsl(var(--card)/0.6)),linear-gradient(0deg,hsl(var(--card)/0.95),hsl(var(--card)/0.6))] bg-[length:100%_7rem] bg-[position:top,bottom] bg-no-repeat'

function WheelColumnView({
  items,
  index,
  itemHeight,
  visibleCount,
  first,
  last,
  onSelect,
}: {
  items: WheelItem[]
  index: number
  itemHeight: number
  visibleCount: number
  first: boolean
  last: boolean
  onSelect: (index: number) => void
}) {
  const wheel = useWheel({ count: items.length, itemHeight, value: index, onChange: onSelect })
  const paddingCount = (visibleCount - 1) / 2
  const indicatorTop = paddingCount * itemHeight
  const translateY = indicatorTop - wheel.offset
  return (
    <View className='relative h-full flex-1 overflow-hidden' style='touch-action:none' catchMove {...wheel.bind}>
      <View className={PICKER_MASK} style={`background-size:100% ${itemHeight * 2}px`} />
      <View
        className={cn(
          'absolute left-0 right-0 z-[1] bg-muted',
          first && 'left-2 rounded-l-lg',
          last && 'right-2 rounded-r-lg'
        )}
        style={`top:${indicatorTop}px;height:${itemHeight}px`}
      />
      <View
        className='absolute left-0 top-0 z-[2] w-full'
        style={`transform:translate3d(0,${translateY}px,0);transition:${wheel.dragging ? 'none' : 'transform 300ms ease'}`}
      >
        {items.map((it, i) => {
          const disabled = itemDisabled(it)
          return (
            <View
              key={i}
              className={cn(
                'flex items-center justify-center overflow-hidden text-ellipsis whitespace-nowrap text-center',
                disabled ? 'text-muted-foreground' : 'text-foreground'
              )}
              style={`height:${itemHeight}px`}
              onClick={() => {
                if (!wheel.dragging && !disabled) onSelect(i)
              }}
            >
              <Text
                className={cn('text-base', disabled ? 'text-muted-foreground' : 'text-foreground')}
                style={`line-height:${itemHeight}px`}
              >
                {itemLabel(it)}
              </Text>
            </View>
          )
        })}
      </View>
    </View>
  )
}

/**
 * WheelPicker（WeUI picker 滚轮形态）：
 * 5 行 × 56px 视窗、中间 56px 指示条（首列左缩 8 / 末列右缩 8 圆角 8，bg-muted）、
 * 上下 112px 渐隐遮罩、17px 文字、300ms ease 吸附；useWheel 惯性投影 + 跳过 disabled。
 */
export function WheelPicker({
  columns,
  value,
  defaultValue,
  onChange,
  title,
  itemHeight = 56,
  visibleCount = 5,
  showHeader = false,
  cancelText = '取消',
  confirmText = '确定',
  onCancel,
  onConfirm,
  bordered = true,
  className,
}: WheelPickerProps) {
  const fallback = columns.map((c) => defaultWheelIndex(c.items))
  const [current, setCurrent] = useControllableState<number[]>({
    value,
    defaultValue: defaultValue ?? fallback,
    onChange: undefined,
  })
  const indexes = columns.map((c, i) => Math.max(0, Math.min(c.items.length - 1, current[i] ?? 0)))
  const labels = columns.map((c, i) => itemLabel(c.items[indexes[i] ?? 0] ?? ''))

  const emit = (next: number[]) => {
    setCurrent(next)
    onChange?.(next, columns.map((c, i) => itemLabel(c.items[next[i] ?? 0] ?? '')))
  }

  const selectColumn = (col: number, idx: number) => {
    const items = columns[col]?.items ?? []
    let target = idx
    if (itemDisabled(items[target])) {
      // 对齐 WeUI.js：吸附落点跳过 disabled
      let t = target
      while (t < items.length && itemDisabled(items[t])) t++
      if (t >= items.length) {
        t = target
        while (t >= 0 && itemDisabled(items[t])) t--
      }
      if (t < 0) return
      target = t
    }
    if (target === indexes[col]) return
    const next = indexes.slice()
    next[col] = target
    emit(next)
  }

  return (
    <View
      className={cn(
        'w-full overflow-hidden',
        bordered ? 'rounded-lg border border-border bg-card' : '',
        className
      )}
    >
      {showHeader ? (
        <View className='relative flex h-12 items-center justify-between border-b border-border px-2'>
          <View
            className='flex h-11 items-center rounded-md px-3'
            hoverClass='pp-btn-ghost'
            hoverStartTime={10}
            hoverStayTime={60}
            onClick={() => onCancel?.()}
          >
            <Text className='text-base text-muted-foreground'>{cancelText}</Text>
          </View>
          {title ? <Text className='text-base font-medium text-card-foreground'>{title}</Text> : <View />}
          <View
            className='flex h-11 items-center rounded-md px-3'
            hoverClass='pp-btn-ghost'
            hoverStartTime={10}
            hoverStayTime={60}
            onClick={() => onConfirm?.(indexes, labels)}
          >
            <Text className='text-base font-medium text-primary'>{confirmText}</Text>
          </View>
        </View>
      ) : null}
      <View className='relative flex w-full overflow-hidden bg-card' style={`height:${itemHeight * visibleCount}px`}>
        {columns.map((c, i) => (
          <WheelColumnView
            key={i}
            items={c.items}
            index={indexes[i] ?? 0}
            itemHeight={itemHeight}
            visibleCount={visibleCount}
            first={i === 0}
            last={i === columns.length - 1}
            onSelect={(idx) => selectColumn(i, idx)}
          />
        ))}
      </View>
    </View>
  )
}
