import { Text, View } from '@tarojs/components'
import { useMemo, useState } from 'react'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

export interface DateRange {
  from?: string
  to?: string
}

const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`)
const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const parseISO = (s: string) => {
  const parts = s.split('-')
  const y = Number(parts[0] ?? 2020)
  const m = Number(parts[1] ?? 1)
  const d = Number(parts[2] ?? 1)
  return new Date(y, m - 1, d)
}
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

type CommonProps = {
  className?: string
  /** 禁用某天（ISO YYYY-MM-DD） */
  disabledDate?: (iso: string) => boolean
  minDate?: string
  maxDate?: string
}

export type CalendarProps = CommonProps &
  (
    | {
        mode?: 'single'
        value?: string
        defaultValue?: string
        onValueChange?: (value: string) => void
      }
    | {
        mode: 'range'
        value?: DateRange
        defaultValue?: DateRange
        onValueChange?: (value: DateRange) => void
      }
  )

/**
 * 日历（touch-first）：单选或区间选择。
 * 单元格 44px 触控高度；默认今天所在月；禁用日 min/max 或 disabledDate。
 */
export function Calendar(props: CalendarProps) {
  const { className, disabledDate, minDate, maxDate } = props
  const mode = props.mode ?? 'single'
  const initialValue = props.value ?? props.defaultValue
  const initialAnchor = mode === 'single' ? (initialValue as string | undefined) : (initialValue as DateRange | undefined)?.from
  const initDate = initialAnchor ? parseISO(initialAnchor) : new Date()
  const [view, setView] = useState({ y: initDate.getFullYear(), m: initDate.getMonth() })

  const [single, setSingle] = useState<string>(mode === 'single' ? ((props.value as string) ?? (props.defaultValue as string) ?? '') : '')
  const [range, setRange] = useState<DateRange>(mode === 'range' ? ((props.value as DateRange) ?? (props.defaultValue as DateRange) ?? {}) : {})

  const currentSingle = mode === 'single' ? ((props.value as string) ?? single) : ''
  const currentRange = mode === 'range' ? ((props.value as DateRange) ?? range) : {}

  const cells = useMemo(() => {
    const first = new Date(view.y, view.m, 1)
    const offset = first.getDay()
    const list: { iso: string; day: number; outside: boolean }[] = []
    for (let i = 0; i < 42; i++) {
      const d = addDays(first, i - offset)
      list.push({ iso: toISO(d), day: d.getDate(), outside: d.getMonth() !== view.m })
    }
    return list
  }, [view])

  const isDisabled = (iso: string) => {
    if (minDate && iso < minDate) return true
    if (maxDate && iso > maxDate) return true
    return disabledDate ? disabledDate(iso) : false
  }

  const goMonth = (delta: number) => {
    setView((v) => {
      const d = new Date(v.y, v.m + delta, 1)
      return { y: d.getFullYear(), m: d.getMonth() }
    })
  }

  const select = (iso: string) => {
    if (isDisabled(iso)) return
    if (mode === 'single') {
      if (props.value === undefined) setSingle(iso)
      ;(props.onValueChange as ((v: string) => void) | undefined)?.(iso)
    } else {
      const { from, to } = currentRange
      let next: DateRange
      if (!from || (from && to)) next = { from: iso }
      else if (iso < from) next = { from: iso, to: from }
      else next = { from, to: iso }
      if (props.value === undefined) setRange(next)
      ;(props.onValueChange as ((v: DateRange) => void) | undefined)?.(next)
    }
  }

  const today = toISO(new Date())

  return (
    <View className={cn('w-full select-none', className)}>
      <View className='flex items-center justify-between'>
        <View
          className='flex h-11 w-11 items-center justify-center rounded-md'
          hoverClass='pp-btn-ghost'
          hoverStartTime={10}
          hoverStayTime={60}
          onClick={() => goMonth(-1)}
        >
          <Icon name='chevron-left' size={18} className='text-foreground' />
        </View>
        <Text className='text-sm font-medium text-foreground'>
          {view.y}年{view.m + 1}月
        </Text>
        <View
          className='flex h-11 w-11 items-center justify-center rounded-md'
          hoverClass='pp-btn-ghost'
          hoverStartTime={10}
          hoverStayTime={60}
          onClick={() => goMonth(1)}
        >
          <Icon name='chevron-right' size={18} className='text-foreground' />
        </View>
      </View>

      <View className='mt-1 flex w-full'>
        {WEEKDAYS.map((w) => (
          <View key={w} className='flex h-8 items-center justify-center' style='width:14.2857%'>
            <Text className='text-xs text-muted-foreground'>{w}</Text>
          </View>
        ))}
      </View>

      <View className='flex w-full flex-wrap'>
        {cells.map((c) => {
          const disabled = isDisabled(c.iso)
          const isToday = c.iso === today
          const hasRange =
            mode === 'range' && !!currentRange.from && !!currentRange.to && currentRange.from !== currentRange.to
          const isStart = mode === 'single' ? c.iso === currentSingle : c.iso === currentRange.from
          const isEnd = mode === 'range' && !!currentRange.to && c.iso === currentRange.to
          const isMiddle =
            hasRange &&
            !!currentRange.from &&
            !!currentRange.to &&
            c.iso > currentRange.from &&
            c.iso < currentRange.to
          const endpoint = mode === 'single' ? isStart : isStart || isEnd
          return (
            <View
              key={c.iso}
              className='flex h-11 items-center justify-center'
              style='width:14.2857%'
              hoverClass={disabled ? 'none' : 'pp-row'}
              hoverStartTime={10}
              hoverStayTime={60}
              onClick={() => select(c.iso)}
            >
              <View className='relative flex h-10 w-full items-center justify-center'>
                {hasRange && isMiddle ? <View className='absolute inset-0 h-10 bg-accent' /> : null}
                {hasRange && isStart ? (
                  <View className='absolute bottom-0 left-1/2 right-0 top-0 bg-accent' />
                ) : null}
                {hasRange && isEnd ? (
                  <View className='absolute bottom-0 left-0 right-1/2 top-0 bg-accent' />
                ) : null}
                <View
                  className={cn(
                    'relative z-10 flex h-10 w-10 items-center justify-center rounded-full',
                    endpoint ? 'bg-primary' : '',
                    isToday && !endpoint ? 'border border-primary' : ''
                  )}
                >
                  <Text
                    className={cn(
                      'text-sm',
                      endpoint
                        ? 'font-medium text-primary-foreground'
                        : disabled
                          ? 'text-muted-foreground opacity-40'
                          : c.outside
                            ? 'text-muted-foreground opacity-60'
                            : 'text-foreground'
                    )}
                  >
                    {c.day}
                  </Text>
                </View>
              </View>
            </View>
          )
        })}
      </View>
    </View>
  )
}
