import { Text, View } from '@tarojs/components'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

export interface PaginationProps {
  /** 当前页（1-based） */
  page: number
  pageCount: number
  onPageChange?: (page: number) => void
  className?: string
}

function pageNumbers(page: number, pageCount: number): (number | '...')[] {
  if (pageCount <= 5) return Array.from({ length: pageCount }, (_, i) => i + 1)
  const list: (number | '...')[] = []
  const push = (v: number | '...') => {
    if (list[list.length - 1] !== v) list.push(v)
  }
  push(1)
  const start = Math.max(2, page - 1)
  const end = Math.min(pageCount - 1, page + 1)
  if (start > 2) push('...')
  for (let i = start; i <= end; i++) push(i)
  if (end < pageCount - 1) push('...')
  push(pageCount)
  return list
}

/** Pagination（移动端精简：上一页 / 页码（省略号）/ 下一页；44px 触控按钮） */
export function Pagination({ page, pageCount, onPageChange, className }: PaginationProps) {
  const total = Math.max(1, pageCount)
  const go = (p: number) => {
    const next = Math.max(1, Math.min(total, p))
    if (next !== page) onPageChange?.(next)
  }
  const nums = pageNumbers(Math.min(Math.max(page, 1), total), total)
  return (
    <View className={cn('flex w-full items-center justify-center gap-1', className)}>
      <View
        className={cn(
          'flex h-11 w-11 items-center justify-center rounded-md border border-input',
          page <= 1 && 'opacity-40'
        )}
        hoverClass={page <= 1 ? 'none' : 'pp-btn-outline'}
        hoverStartTime={10}
        hoverStayTime={60}
        onClick={() => go(page - 1)}
      >
        <Icon name='chevron-left' size={16} className='text-foreground' />
      </View>
      {nums.map((n, i) =>
        n === '...' ? (
          <View key={`e-${i}`} className='flex h-11 w-6 items-center justify-center'>
            <Text className='text-sm text-muted-foreground'>…</Text>
          </View>
        ) : (
          <View
            key={n}
            className={cn(
              'flex h-11 min-w-11 items-center justify-center rounded-md border px-2',
              n === page ? 'border-primary bg-primary' : 'border-input'
            )}
            hoverClass={n === page ? 'none' : 'pp-btn-outline'}
            hoverStartTime={10}
            hoverStayTime={60}
            onClick={() => go(n)}
          >
            <Text className={cn('text-sm', n === page ? 'font-medium text-primary-foreground' : 'text-foreground')}>
              {n}
            </Text>
          </View>
        )
      )}
      <View
        className={cn(
          'flex h-11 w-11 items-center justify-center rounded-md border border-input',
          page >= total && 'opacity-40'
        )}
        hoverClass={page >= total ? 'none' : 'pp-btn-outline'}
        hoverStartTime={10}
        hoverStayTime={60}
        onClick={() => go(page + 1)}
      >
        <Icon name='chevron-right' size={16} className='text-foreground' />
      </View>
    </View>
  )
}
