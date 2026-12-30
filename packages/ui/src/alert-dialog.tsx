import { Text, View } from '@tarojs/components'

import { Dialog } from './dialog.js'
import type { DialogAction } from './dialog.js'
import { cn } from './cn.js'

export interface AlertDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  className?: string
  children?: any
  /** 操作按钮（2 个并排 / 3 个及以上纵向堆叠） */
  actions?: DialogAction[]
}

/** AlertDialog：需要用户响应的打断式弹窗（Dialog 变体，危险操作使用 destructive） */
export function AlertDialog({ open, onOpenChange, title, description, className, children, actions }: AlertDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      className={cn(className)}
      actions={actions}
    >
      {children}
    </Dialog>
  )
}

export function AlertDialogTitle({ children, className }: { children?: any; className?: string }) {
  return <Text className={cn('block text-base font-semibold', className)}>{children}</Text>
}
