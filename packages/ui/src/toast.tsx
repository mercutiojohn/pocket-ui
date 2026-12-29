import { Text, View } from '@tarojs/components'
import { createContext, useContext, useMemo } from 'react'
import type { ReactNode } from 'react'
import { useToastQueue } from '@pocket-ui/core'
import type { ToastOptions } from '@pocket-ui/core'

import { cn } from './cn.js'

interface ToastContextValue {
  toast: (options: ToastOptions) => string
  dismiss: (id?: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export interface ToastProviderProps {
  children?: ReactNode
  /** 同屏最多条数（默认 3） */
  limit?: number
}

/** Toast 宿主：context + 顶部居中的 toast 视口（队列/替换/自动消失由 core useToastQueue 提供） */
export function ToastProvider({ children, limit = 3 }: ToastProviderProps) {
  const { toasts, toast, dismiss } = useToastQueue({ limit })
  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss])
  return (
    <ToastContext.Provider value={value}>
      {children}
      <View
        className='pointer-events-none fixed inset-x-0 z-[100] flex flex-col items-center gap-2 px-4'
        style='bottom:calc(env(safe-area-inset-bottom) + 24px)'
      >
        {toasts.map((t) => (
          <View
            key={t.id}
            className={cn(
              'pointer-events-auto w-full max-w-xs rounded-lg border px-4 py-3 shadow-lg',
              t.leaving ? 'pocket-toast-exit' : 'pocket-toast-enter',
              t.variant === 'destructive'
                ? 'border-destructive bg-destructive text-destructive-foreground'
                : 'border-border bg-popover text-popover-foreground'
            )}
            onClick={() => dismiss(t.id)}
          >
            {t.title ? <Text className='block text-sm font-semibold'>{t.title}</Text> : null}
            {t.description ? (
              <Text
                className={cn(
                  'mt-0.5 block text-xs',
                  t.variant === 'destructive' ? 'text-destructive-foreground' : 'text-muted-foreground'
                )}
              >
                {t.description}
              </Text>
            ) : null}
          </View>
        ))}
      </View>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within <ToastProvider>')
  return ctx
}
