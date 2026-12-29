import { View } from '@tarojs/components'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'

import { cn } from './cn.js'

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md font-medium transition-colors active:brightness-90',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground active:bg-primary/90',
        secondary: 'bg-secondary text-secondary-foreground active:bg-secondary/80',
        outline: 'border border-input bg-background text-foreground active:bg-accent active:text-accent-foreground',
        ghost: 'text-foreground active:bg-accent active:text-accent-foreground',
        destructive: 'bg-destructive text-destructive-foreground active:bg-destructive/90',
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

const PRESSED_CLASS: Record<string, string> = {
  default: 'pp-btn-default',
  secondary: 'pp-btn-secondary',
  outline: 'pp-btn-outline',
  ghost: 'pp-btn-ghost',
  destructive: 'pp-btn-destructive',
}

export function Button({ variant, size, className, disabled, onClick, children }: ButtonProps) {
  return (
    <View
      className={cn(buttonVariants({ variant, size }), disabled ? 'opacity-50' : undefined, className)}
      hoverClass={PRESSED_CLASS[variant ?? 'default'] ?? 'pp-btn-default'}
      hoverStartTime={10}
      hoverStayTime={80}
      onClick={disabled ? undefined : onClick}
    >
      {children}
    </View>
  )
}
