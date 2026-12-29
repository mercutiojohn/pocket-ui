import { Text, View } from '@tarojs/components'
import { Icon } from '@pocket-ui/icons'
import type { IconName } from '@pocket-ui/icons'

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible.js'
import { Spinner } from './spinner.js'
import { cn } from './cn.js'

export type TraceStepStatus = 'pending' | 'running' | 'done' | 'error'

export interface TraceStep {
  id?: string
  title: string
  status?: TraceStepStatus
  detail?: string
  duration?: string
  icon?: IconName
}

export interface TraceProps {
  /** 折叠标题（默认「思考过程」） */
  title?: string
  steps: TraceStep[]
  defaultOpen?: boolean
  className?: string
}

function StatusIcon({ status }: { status: TraceStepStatus }) {
  if (status === 'running') return <Spinner size={14} />
  if (status === 'done') return <Icon name='check' size={14} className='text-primary' />
  if (status === 'error') return <Icon name='x' size={14} className='text-destructive' />
  return <Icon name='circle' size={14} className='text-muted-foreground' />
}

/** Trace：AI 思考/工具调用折叠块（基于 Collapsible；步骤状态 + 详情 + 耗时） */
export function Trace({ title = '思考过程', steps, defaultOpen = false, className }: TraceProps) {
  const done = steps.filter((s) => s.status === 'done').length
  const running = steps.some((s) => s.status === 'running')
  return (
    <Collapsible defaultOpen={defaultOpen} className={cn('w-full overflow-hidden rounded-lg border border-border bg-card', className)}>
      <CollapsibleTrigger className='w-full px-3'>
        <View className='flex items-center gap-2'>
          <Icon name='sparkles' size={14} className='text-muted-foreground' />
          <Text className='text-xs font-medium text-card-foreground'>{title}</Text>
          {running ? <Spinner size={12} /> : null}
        </View>
        <View className='flex items-center gap-2 pr-2'>
          <Text className='text-xs text-muted-foreground'>
            {done}/{steps.length}
          </Text>
        </View>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <View className='flex flex-col gap-2 border-t border-border px-3 pb-3 pt-2'>
          {steps.map((s, i) => (
            <View key={s.id ?? i} className='flex items-start gap-2'>
              <View className='mt-0.5 flex h-4 w-4 items-center justify-center'>
                <StatusIcon status={s.status ?? 'pending'} />
              </View>
              <View className='flex min-w-0 flex-1 flex-col'>
                <View className='flex items-center justify-between gap-2'>
                  <Text className='text-xs font-medium text-card-foreground'>{s.title}</Text>
                  {s.duration ? <Text className='text-xs text-muted-foreground'>{s.duration}</Text> : null}
                </View>
                {s.detail ? <Text className='text-xs text-muted-foreground'>{s.detail}</Text> : null}
              </View>
            </View>
          ))}
        </View>
      </CollapsibleContent>
    </Collapsible>
  )
}
