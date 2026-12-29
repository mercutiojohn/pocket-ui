import { Text, View } from '@tarojs/components'

import { cn } from './cn.js'

export function Card({ className, children }: { className?: string; children?: any }) {
  return (
    <View className={cn('rounded-lg border border-border bg-card text-card-foreground', className)}>{children}</View>
  )
}

export function CardHeader({ className, children }: { className?: string; children?: any }) {
  return <View className={cn('flex flex-col gap-1 p-4', className)}>{children}</View>
}

export function CardTitle({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('block text-base font-semibold', className)}>{children}</Text>
}

export function CardDescription({ className, children }: { className?: string; children?: any }) {
  return <Text className={cn('block text-sm text-muted-foreground', className)}>{children}</Text>
}

export function CardContent({ className, children }: { className?: string; children?: any }) {
  return <View className={cn('p-4 pt-0', className)}>{children}</View>
}

export function CardFooter({ className, children }: { className?: string; children?: any }) {
  return <View className={cn('flex items-center p-4 pt-0', className)}>{children}</View>
}
