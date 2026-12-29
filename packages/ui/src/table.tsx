import { Text, View } from '@tarojs/components'

import { cn } from './cn.js'

export function Table({ className, children }: { className?: string; children?: any }) {
  return <View className={cn('w-full', className)}>{children}</View>
}
export function TableHeader({ className, children }: { className?: string; children?: any }) {
  return <View className={cn('border-b border-border', className)}>{children}</View>
}
export function TableBody({ className, children }: { className?: string; children?: any }) {
  return <View className={className}>{children}</View>
}
export function TableRow({ className, children }: { className?: string; children?: any }) {
  return (
    <View className={cn('flex items-center border-b border-border py-2', className)}>{children}</View>
  )
}
export function TableHead({ className, children, style }: { className?: string; children?: any; style?: any }) {
  return (
    <View className={cn('flex-1 px-2', className)} style={style}>
      <Text className='text-xs font-medium text-muted-foreground'>{children}</Text>
    </View>
  )
}
export function TableCell({ className, children, style }: { className?: string; children?: any; style?: any }) {
  return (
    <View className={cn('flex-1 px-2', className)} style={style}>
      <Text className='text-sm text-foreground'>{children}</Text>
    </View>
  )
}
export function TableCaption({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('mt-2 block text-xs text-muted-foreground', className)}>{children}</Text>
}
