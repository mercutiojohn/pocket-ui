import { Text, View } from '@tarojs/components'

import { Label } from './input.js'
import { cn } from './cn.js'

export interface FieldProps {
  label?: string
  description?: string
  error?: string
  required?: boolean
  className?: string
  children?: any
}

/** Field：Label + 控件 + 描述/错误信息（Form 地基，对齐 shadcn Field 语义） */
export function Field({ label, description, error, required, className, children }: FieldProps) {
  return (
    <View className={cn('flex flex-col gap-1.5', className)}>
      {label ? (
        <Label>
          {label}
          {required ? <Text className='text-destructive'> *</Text> : null}
        </Label>
      ) : null}
      {children}
      {error ? (
        <Text className='text-xs text-destructive'>{error}</Text>
      ) : description ? (
        <Text className='text-xs text-muted-foreground'>{description}</Text>
      ) : null}
    </View>
  )
}
