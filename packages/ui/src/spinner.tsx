import { View } from '@tarojs/components'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

export interface SpinnerProps {
  size?: number
  className?: string
}

export function Spinner({ size = 20, className }: SpinnerProps) {
  return (
    <View className={cn('inline-flex items-center justify-center', className)}>
      <Icon name='loader-circle' size={size} className='animate-spin text-muted-foreground' />
    </View>
  )
}
