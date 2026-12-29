import { Text, View } from '@tarojs/components'

import { cn } from './cn.js'

export function H1({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('block text-2xl font-extrabold tracking-tight text-foreground', className)}>{children}</Text>
}
export function H2({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('block text-xl font-semibold tracking-tight text-foreground', className)}>{children}</Text>
}
export function H3({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('block text-lg font-semibold text-foreground', className)}>{children}</Text>
}
export function H4({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('block text-base font-semibold text-foreground', className)}>{children}</Text>
}
export function P({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('block text-sm text-foreground', className)}>{children}</Text>
}
export function Lead({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('block text-base text-muted-foreground', className)}>{children}</Text>
}
export function Muted({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('block text-sm text-muted-foreground', className)}>{children}</Text>
}
export function Blockquote({ className, children }: { className?: string; children?: any }) {
  return (
    <View className={cn('border-l-2 border-border pl-3', className)}>
      <Text className='block text-sm text-muted-foreground'>{children}</Text>
    </View>
  )
}
export function InlineCode({ className, children }: { className?: string; children?: any }) {
  return (
    <Text className={cn('rounded bg-muted px-1 py-0.5 text-xs text-foreground', className)}>{children}</Text>
  )
}
