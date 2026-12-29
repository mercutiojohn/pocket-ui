import { Text } from '@tarojs/components'

import { cn } from './cn.js'

export function Kbd({ className, children }: { className?: string; children?: any }) {
  return (
    <Text
      className={cn(
        'inline-flex h-6 items-center rounded border border-border bg-muted px-1.5 text-xs font-medium text-muted-foreground',
        className
      )}
    >
      {children}
    </Text>
  )
}
