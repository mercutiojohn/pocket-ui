import { Text, View } from '@tarojs/components'
import { useState } from 'react'
import { Icon } from '@pocket-ui/icons'

import { BottomSheet } from './bottom-sheet.js'
import { Calendar } from './calendar.js'
import type { DateRange } from './calendar.js'
import { cn } from './cn.js'

type CommonProps = {
  placeholder?: string
  title?: string
  disabledDate?: (iso: string) => boolean
  minDate?: string
  maxDate?: string
  bordered?: boolean
  className?: string
}

export type DatePickerProps = CommonProps &
  (
    | { mode?: 'single'; value?: string; onValueChange?: (value: string) => void }
    | { mode: 'range'; value?: DateRange; onValueChange?: (value: DateRange) => void }
  )

/**
 * DatePicker（移动端形态）：触发器 + BottomSheet 内 Calendar。
 * 使用页面的 usingComponents 需要注册：'pocket-sheet': '<path>/native/pocket-sheet/index'。
 */
export function DatePicker(props: DatePickerProps) {
  const { placeholder = '选择日期', title = '选择日期', disabledDate, minDate, maxDate, bordered = true, className } = props
  const mode = props.mode ?? 'single'
  const [open, setOpen] = useState(false)

  const label =
    mode === 'single'
      ? (props.value as string | undefined) || ''
      : (props.value as DateRange | undefined)?.from
        ? `${(props.value as DateRange).from}${(props.value as DateRange).to ? ` ~ ${(props.value as DateRange).to}` : ''}`
        : ''

  return (
    <View>
      <View
        className={cn(
          'flex h-12 w-full items-center justify-between rounded-md bg-background px-3',
          bordered ? 'border border-input' : '',
          className
        )}
        hoverClass='pp-btn-outline'
        hoverStartTime={10}
        hoverStayTime={60}
        onClick={() => setOpen(true)}
      >
        <Text className={cn('text-base', label ? 'text-foreground' : 'text-muted-foreground')}>
          {label || placeholder}
        </Text>
        <Icon name='calendar' size={18} className='text-muted-foreground' />
      </View>
      <BottomSheet open={open} onOpenChange={setOpen} title={title}>
        {mode === 'single' ? (
          <Calendar
            mode='single'
            value={props.value as string | undefined}
            disabledDate={disabledDate}
            minDate={minDate}
            maxDate={maxDate}
            onValueChange={(v) => {
              ;(props.onValueChange as ((v: string) => void) | undefined)?.(v)
              setOpen(false)
            }}
          />
        ) : (
          <Calendar
            mode='range'
            value={props.value as DateRange | undefined}
            disabledDate={disabledDate}
            minDate={minDate}
            maxDate={maxDate}
            onValueChange={(v) => {
              ;(props.onValueChange as ((v: DateRange) => void) | undefined)?.(v)
              if (v.to) setOpen(false)
            }}
          />
        )}
      </BottomSheet>
    </View>
  )
}
