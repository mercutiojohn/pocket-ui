import { View } from '@tarojs/components'
import { createContext, useContext, useMemo } from 'react'
import { useControllableState } from '@pocket-ui/core'

import { toggleVariants } from './toggle.js'
import type { VariantProps } from 'class-variance-authority'
import { cn } from './cn.js'

type SingleGroupProps = {
  type: 'single'
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}
type MultipleGroupProps = {
  type: 'multiple'
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

interface ToggleGroupContextValue {
  isPressed: (value: string) => boolean
  toggle: (value: string) => void
  variant?: 'default' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null)

export type ToggleGroupProps = (SingleGroupProps | MultipleGroupProps) & {
  variant?: 'default' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children?: any
}

export function ToggleGroup(props: ToggleGroupProps) {
  const { className, children, variant, size } = props
  const single = useControllableState<string>({
    value: props.type === 'single' ? props.value : undefined,
    defaultValue: props.type === 'single' ? props.defaultValue ?? '' : '',
    onChange: props.type === 'single' ? props.onValueChange : undefined,
  })
  const multiple = useControllableState<string[]>({
    value: props.type === 'multiple' ? props.value : undefined,
    defaultValue: props.type === 'multiple' ? props.defaultValue ?? [] : [],
    onChange: props.type === 'multiple' ? props.onValueChange : undefined,
  })
  const ctx = useMemo<ToggleGroupContextValue>(
    () => ({
      isPressed: (v) => (props.type === 'single' ? single[0] === v : multiple[0].includes(v)),
      toggle: (v) => {
        if (props.type === 'single') {
          single[1](single[0] === v ? '' : v)
        } else {
          const cur = multiple[0]
          multiple[1](cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v])
        }
      },
      variant,
      size,
    }),
    [props.type, single, multiple, variant, size]
  )
  return (
    <ToggleGroupContext.Provider value={ctx}>
      <View className={cn('inline-flex items-center gap-1', className)}>{children}</View>
    </ToggleGroupContext.Provider>
  )
}

export interface ToggleGroupItemProps extends VariantProps<typeof toggleVariants> {
  value: string
  disabled?: boolean
  className?: string
  children?: any
}

export function ToggleGroupItem({ value, variant, size, disabled, className, children }: ToggleGroupItemProps) {
  const ctx = useContext(ToggleGroupContext)
  if (!ctx) throw new Error('ToggleGroupItem must be used within <ToggleGroup>')
  const pressed = ctx.isPressed(value)
  return (
    <View
      className={cn(
        toggleVariants({ variant: variant ?? ctx.variant, size: size ?? ctx.size }),
        pressed ? 'bg-accent text-accent-foreground' : 'text-muted-foreground',
        disabled && 'opacity-50',
        className
      )}
      onClick={() => {
        if (!disabled) ctx.toggle(value)
      }}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
    >
      {children}
    </View>
  )
}
