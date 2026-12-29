import { View } from '@tarojs/components'
import { cva, type VariantProps } from 'class-variance-authority'
import { useControllableState } from '@pocket-ui/core'

import { cn } from './cn.js'

export const toggleVariants = cva(
  'inline-flex items-center justify-center gap-1 rounded-md transition-colors',
  {
    variants: {
      variant: {
        default: '',
        outline: 'border border-input bg-background',
      },
      size: {
        sm: 'h-10 px-2.5 text-sm',
        md: 'h-11 px-3 text-sm',
        lg: 'h-12 px-4 text-base',
      },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  }
)

export interface ToggleProps extends VariantProps<typeof toggleVariants> {
  pressed?: boolean
  defaultPressed?: boolean
  disabled?: boolean
  className?: string
  onPressedChange?: (pressed: boolean) => void
  children?: any
}

export function Toggle({ variant, size, pressed, defaultPressed = false, disabled, className, onPressedChange, children }: ToggleProps) {
  const [on, setOn] = useControllableState<boolean>({
    value: pressed,
    defaultValue: defaultPressed,
    onChange: onPressedChange,
  })
  return (
    <View
      className={cn(
        toggleVariants({ variant, size }),
        on ? 'bg-accent text-accent-foreground' : 'text-muted-foreground',
        disabled && 'opacity-50',
        className
      )}
      onClick={() => {
        if (!disabled) setOn(!on)
      }}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
    >
      {children}
    </View>
  )
}
