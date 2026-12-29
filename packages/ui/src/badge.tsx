import { Text, View } from '@tarojs/components'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from './cn.js'

export const badgeVariants = cva('inline-flex items-center rounded-full border px-2 py-0.5', {
  variants: {
    variant: {
      default: 'border-transparent bg-primary',
      secondary: 'border-transparent bg-secondary',
      outline: 'border-border',
      destructive: 'border-transparent bg-destructive',
    },
  },
  defaultVariants: { variant: 'default' },
})

const textVariant: Record<string, string> = {
  default: 'text-primary-foreground',
  secondary: 'text-secondary-foreground',
  outline: 'text-foreground',
  destructive: 'text-destructive-foreground',
}

export interface BadgeProps extends VariantProps<typeof badgeVariants> {
  className?: string
  children?: any
}

export function Badge({ variant, className, children }: BadgeProps) {
  const v = variant ?? 'default'
  return (
    <View className={cn(badgeVariants({ variant }), className)}>
      <Text className={cn('text-xs font-medium', textVariant[v])}>{children}</Text>
    </View>
  )
}
