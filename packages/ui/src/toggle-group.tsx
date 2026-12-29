import { View } from '@tarojs/components'
import { createContext, useContext } from 'react'
import { ToggleGroupRoot, useToggleGroupItem } from '@pocket-ui/primitives'

import { toggleVariants } from './toggle.js'
import type { VariantProps } from 'class-variance-authority'
import { cn } from './cn.js'

type ToggleStyleValue = { variant?: 'default' | 'outline'; size?: 'sm' | 'md' | 'lg' }
const ToggleStyleContext = createContext<ToggleStyleValue>({})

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

export type ToggleGroupProps = (SingleGroupProps | MultipleGroupProps) & {
  variant?: 'default' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children?: any
}

/** 样式层：状态来自 @pocket-ui/primitives 的 ToggleGroupRoot */
export function ToggleGroup(props: ToggleGroupProps) {
  const { className, children, variant, size } = props
  const rootProps = props.type === 'single'
    ? { type: 'single' as const, value: props.value, defaultValue: props.defaultValue, onValueChange: props.onValueChange }
    : { type: 'multiple' as const, value: props.value, defaultValue: props.defaultValue, onValueChange: props.onValueChange }
  return (
    <ToggleStyleContext.Provider value={{ variant, size }}>
      <ToggleGroupRoot {...rootProps}>
        <View className={cn('inline-flex items-center gap-1', className)}>{children}</View>
      </ToggleGroupRoot>
    </ToggleStyleContext.Provider>
  )
}

export interface ToggleGroupItemProps extends VariantProps<typeof toggleVariants> {
  value: string
  disabled?: boolean
  className?: string
  children?: any
}

export function ToggleGroupItem({ value, variant, size, disabled, className, children }: ToggleGroupItemProps) {
  const style = useContext(ToggleStyleContext)
  const { pressed, toggle } = useToggleGroupItem(value, disabled)
  return (
    <View
      className={cn(
        toggleVariants({ variant: variant ?? style.variant, size: size ?? style.size }),
        pressed ? 'bg-accent text-accent-foreground' : 'text-muted-foreground',
        disabled && 'opacity-50',
        className
      )}
      onClick={toggle}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
    >
      {children}
    </View>
  )
}
