import { Text, View } from '@tarojs/components'
import { useControllableState } from '@pocket-ui/core'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

export interface CheckboxProps {
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  className?: string
  children?: any
  onCheckedChange?: (checked: boolean) => void
}

export function Checkbox({ checked, defaultChecked = false, disabled, className, children, onCheckedChange }: CheckboxProps) {
  const [on, setOn] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  })
  return (
    <View
      className={cn('flex h-11 items-center gap-2', disabled && 'opacity-50', className)}
      onClick={() => {
        if (!disabled) setOn(!on)
      }}
      hoverClass='pocket-pressed'
      hoverStartTime={10}
      hoverStayTime={60}
    >
      <View
        className={cn(
          'flex h-6 w-6 items-center justify-center rounded-sm border',
          on ? 'border-primary bg-primary' : 'border-input bg-background'
        )}
      >
        {on ? <Icon name='check' size={14} strokeWidth={3} className='text-primary-foreground' /> : null}
      </View>
      {children ? <Text className='text-sm text-foreground'>{children}</Text> : null}
    </View>
  )
}
