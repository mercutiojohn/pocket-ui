import { View } from '@tarojs/components'
import { useControllableState } from '@pocket-ui/core'

import { cn } from './cn.js'

export interface SwitchProps {
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  className?: string
  onCheckedChange?: (checked: boolean) => void
}

export function Switch({ checked, defaultChecked = false, disabled, className, onCheckedChange }: SwitchProps) {
  const [on, setOn] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  })
  return (
    <View
      className={cn('flex h-11 items-center', disabled && 'opacity-50', className)}
      onClick={() => {
        if (!disabled) setOn(!on)
      }}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
    >
      <View
        className={cn(
          'flex h-7 w-12 items-center rounded-full px-0.5 transition-colors',
          on ? 'bg-primary' : 'bg-muted'
        )}
      >
        <View
          className={cn(
            'h-6 w-6 rounded-full bg-background shadow-sm transition-transform',
            on ? 'translate-x-5' : 'translate-x-0'
          )}
        />
      </View>
    </View>
  )
}
