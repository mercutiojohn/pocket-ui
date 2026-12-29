import { ScrollView, Text, View } from '@tarojs/components'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

export interface BreadcrumbItem {
  label: string
  onClick?: () => void
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[]
  className?: string
}

/** Breadcrumb（移动端形态：横向可滚动路径，末级为当前页不可点） */
export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <ScrollView scrollX className={cn('w-full', className)}>
      <View className='flex items-center gap-1'>
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <View key={`${item.label}-${i}`} className='flex shrink-0 items-center gap-1'>
              {i > 0 ? <Icon name='chevron-right' size={14} className='text-muted-foreground' /> : null}
              <View
                className={cn('flex h-11 items-center rounded-md px-1')}
                hoverClass={!last && item.onClick ? 'pp-btn-ghost' : 'none'}
                hoverStartTime={10}
                hoverStayTime={60}
                onClick={() => {
                  if (!last) item.onClick?.()
                }}
              >
                <Text className={cn('text-sm', last ? 'font-medium text-foreground' : 'text-muted-foreground')}>
                  {item.label}
                </Text>
              </View>
            </View>
          )
        })}
      </View>
    </ScrollView>
  )
}
