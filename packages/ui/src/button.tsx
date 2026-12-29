import { View } from '@tarojs/components'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'

import { cn } from './cn.js'

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md font-medium transition-all active:scale-95 active:opacity-80',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        outline: 'border border-input bg-background text-foreground',
        ghost: 'text-foreground',
        destructive: 'bg-destructive text-destructive-foreground',
      },
      size: {
        sm: 'h-11 px-3 text-sm',
        md: 'h-12 px-4 text-base',
        lg: 'h-14 px-6 text-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

export interface ButtonProps extends VariantProps<typeof buttonVariants> {
  className?: string
  disabled?: boolean
  onClick?: () => void
  children?: ReactNode
}

export function Button({ variant, size, className, disabled, onClick, children }: ButtonProps) {
  return (
    <View
      className={cn(buttonVariants({ variant, size }), disabled ? 'opacity-50' : undefined, className)}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={80}
      onClick={disabled ? undefined : onClick}
    >
      {children}
    </View>
  )
}
