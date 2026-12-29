import { View } from '@tarojs/components'
import { useState } from 'react'

import { BottomSheet } from './bottom-sheet.js'
import { WheelPicker } from './wheel-picker.js'
import type { WheelColumn } from './wheel-picker.js'

export interface WheelPickerSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  columns: WheelColumn[]
  value?: number[]
  defaultValue?: number[]
  onConfirm?: (indexes: number[], labels: string[]) => void
  onCancel?: () => void
  confirmText?: string
  cancelText?: string
  itemHeight?: number
  visibleCount?: number
  className?: string
}

/**
 * WheelPickerSheet：BottomSheet + WheelPicker 组合（移动端选择器标准形态）。
 * 使用页面的 usingComponents 需要注册：'pocket-sheet': '<path>/native/pocket-sheet/index'。
 */
export function WheelPickerSheet({
  open,
  onOpenChange,
  title,
  columns,
  value,
  defaultValue,
  onConfirm,
  onCancel,
  confirmText = '确定',
  cancelText = '取消',
  itemHeight,
  visibleCount,
  className,
}: WheelPickerSheetProps) {
  const [innerIdx, setInnerIdx] = useState<number[]>(defaultValue ?? columns.map(() => 0))
  const [innerLabels, setInnerLabels] = useState<string[]>([])
  const current = value ?? innerIdx

  return (
    <BottomSheet open={open} onOpenChange={onOpenChange}>
      <View className={className}>
        <WheelPicker
          showHeader
          bordered={false}
          title={title ?? '请选择'}
          columns={columns}
          value={current}
          itemHeight={itemHeight}
          visibleCount={visibleCount}
          confirmText={confirmText}
          cancelText={cancelText}
          onChange={(idx, labels) => {
            if (value === undefined) setInnerIdx(idx)
            setInnerLabels(labels)
          }}
          onCancel={() => {
            onCancel?.()
            onOpenChange(false)
          }}
          onConfirm={(idx, labels) => {
            onConfirm?.(idx, labels.length ? labels : innerLabels)
            onOpenChange(false)
          }}
        />
      </View>
    </BottomSheet>
  )
}
