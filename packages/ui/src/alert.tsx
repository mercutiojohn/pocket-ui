import { Text, View } from '@tarojs/components'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from './cn.js'

export const alertVariants = cva('flex w-full flex-col gap-1 rounded-lg border p-3', {
  variants: {
    variant: {
      default: 'border-border bg-card text-card-foreground',
      destructive: 'border-destructive bg-destructive text-destructive-foreground',
    },
  },
  defaultVariants: { variant: 'default' },
})

export interface AlertProps extends VariantProps<typeof alertVariants> {
  className?: string
  children?: any
}

export function Alert({ variant, className, children }: AlertProps) {
  return <View className={cn(alertVariants({ variant }), className)}>{children}</View>
}

export function AlertTitle({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('block text-sm font-semibold', className)}>{children}</Text>
}

export function AlertDescription({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('block text-sm opacity-90', className)}>{children}</Text>
}
