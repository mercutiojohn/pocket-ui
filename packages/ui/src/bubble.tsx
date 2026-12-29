import { Text, View } from '@tarojs/components'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from './cn.js'

export const bubbleVariants = cva('max-w-full rounded-2xl px-3 py-2', {
  variants: {
    variant: {
      default: 'bg-muted text-foreground',
      primary: 'bg-primary text-primary-foreground',
      secondary: 'bg-secondary text-secondary-foreground',
      outline: 'border border-border bg-background text-foreground',
      destructive: 'bg-destructive text-destructive-foreground',
    },
  },
  defaultVariants: { variant: 'default' },
})

export interface BubbleProps extends VariantProps<typeof bubbleVariants> {
  /** end = 右对齐（用户气泡）；start = 左对齐 */
  align?: 'start' | 'end'
  className?: string
  children?: any
}

/** Bubble：对话气泡（默认左对齐 bg-muted；用户侧 align=end + variant=primary） */
export function Bubble({ variant, align = 'start', className, children }: BubbleProps) {
  return (
    <View className={cn('flex w-full', align === 'end' ? 'justify-end' : 'justify-start')}>
      <View className={cn(bubbleVariants({ variant }), 'max-w-[82%]', className)}>
        {typeof children === 'string' ? <Text className='text-sm'>{children}</Text> : children}
      </View>
    </View>
  )
}
