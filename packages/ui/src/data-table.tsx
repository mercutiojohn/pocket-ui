import { Text, View } from '@tarojs/components'
import { useMemo, useState } from 'react'
import { Icon } from '@pocket-ui/icons'

import { InputGroup, InputGroupInput } from './input-group.js'
import { cn } from './cn.js'

export interface DataTableColumn<T> {
  key: keyof T & string
  title: string
  sortable?: boolean
  /** 作为卡片标题显示的主列（默认第一列） */
  primary?: boolean
  render?: (row: T) => any
  className?: string
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[]
  data: T[]
  searchable?: boolean
  searchPlaceholder?: string
  emptyText?: string
  className?: string
}

/**
 * Data Table（移动端形态）：不搬 TanStack 桌面表格，改为搜索 + 可排序 + 卡片行。
 * 主列做标题，其余列 key-value 展示；支持 render 自定义单元格。
 */
export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  searchable = true,
  searchPlaceholder = '搜索…',
  emptyText = '暂无数据',
  className,
}: DataTableProps<T>) {
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState('')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    let arr = data.filter((row) => !q || columns.some((c) => String(row[c.key] ?? '').toLowerCase().includes(q)))
    if (sortKey) {
      arr = [...arr].sort((a, b) => {
        const va = a[sortKey]
        const vb = b[sortKey]
        const r =
          typeof va === 'number' && typeof vb === 'number' ? va - vb : String(va).localeCompare(String(vb))
        return sortDir === 'asc' ? r : -r
      })
    }
    return arr
  }, [data, columns, query, sortKey, sortDir])

  const primaryCol = columns.find((c) => c.primary) ?? columns[0]
  if (!primaryCol) return null
  const rest = columns.filter((c) => c !== primaryCol)
  const sortable = columns.filter((c) => c.sortable)

  const toggleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const cell = (c: DataTableColumn<T>, row: T, kind: 'primary' | 'value') => {
    if (c.render) return c.render(row)
    return (
      <Text
        className={cn(
          kind === 'primary' ? 'text-sm font-medium text-card-foreground' : 'text-xs text-card-foreground',
          c.className
        )}
      >
        {String(row[c.key] ?? '')}
      </Text>
    )
  }

  return (
    <View className={cn('flex w-full flex-col gap-3', className)}>
      {searchable ? (
        <InputGroup icon='search'>
          <InputGroupInput placeholder={searchPlaceholder} onValueChange={setQuery} />
        </InputGroup>
      ) : null}
      {sortable.length ? (
        <View className='flex flex-wrap items-center gap-2'>
          <Text className='text-xs text-muted-foreground'>排序</Text>
          {sortable.map((c) => {
            const active = sortKey === c.key
            return (
              <View
                key={c.key}
                className={cn(
                  'flex h-9 items-center gap-1 rounded-md border px-2',
                  active ? 'border-primary bg-primary' : 'border-input'
                )}
                hoverClass={active ? 'none' : 'pp-btn-outline'}
                hoverStartTime={10}
                hoverStayTime={60}
                onClick={() => toggleSort(c.key)}
              >
                <Text className={cn('text-xs', active ? 'text-primary-foreground' : 'text-foreground')}>{c.title}</Text>
                {active ? (
                  <Icon name={sortDir === 'asc' ? 'chevron-up' : 'chevron-down'} size={12} className='text-primary-foreground' />
                ) : null}
              </View>
            )
          })}
        </View>
      ) : null}
      {rows.length === 0 ? (
        <View className='flex h-24 items-center justify-center rounded-lg border border-border bg-card'>
          <Text className='text-sm text-muted-foreground'>{emptyText}</Text>
        </View>
      ) : (
        rows.map((row, i) => (
          <View key={i} className='flex flex-col gap-1.5 rounded-lg border border-border bg-card p-3'>
            <View>{cell(primaryCol, row, 'primary')}</View>
            {rest.map((c) => (
              <View key={c.key} className='flex items-center justify-between'>
                <Text className='text-xs text-muted-foreground'>{c.title}</Text>
                <View>{cell(c, row, 'value')}</View>
              </View>
            ))}
          </View>
        ))
      )}
    </View>
  )
}
