import { Text, View } from '@tarojs/components'

import { Dialog } from './dialog.js'
import { cn } from './cn.js'

export interface AlertDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  className?: string
  children?: any
  /** 操作按钮（纵向堆叠，通栏） */
  actions?: any
}

/** AlertDialog：需要用户响应的打断式弹窗（Dialog 的移动端变体，操作区纵向通栏） */
export function AlertDialog({ open, onOpenChange, title, description, className, children, actions }: AlertDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      className={cn(className)}
      footer={actions ? <View className='flex w-full flex-col gap-2'>{actions}</View> : undefined}
    >
      {children}
    </Dialog>
  )
}

export function AlertDialogTitle({ children, className }: { children?: any; className?: string }) {
  return <Text className={cn('block text-base font-semibold', className)}>{children}</Text>
}
