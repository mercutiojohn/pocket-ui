import { Image, Text, View } from '@tarojs/components'
import { Icon } from '@pocket-ui/icons'
import type { IconName } from '@pocket-ui/icons'

import { cn } from './cn.js'

export type AttachmentState = 'idle' | 'uploading' | 'done' | 'error'

export interface AttachmentProps {
  name: string
  /** 例如 "1.2 MB" */
  size?: string
  type?: 'image' | 'file' | 'video' | 'audio'
  /** 图片缩略图 */
  src?: string
  state?: AttachmentState
  /** 上传中进度 0-100 */
  progress?: number
  onRemove?: () => void
  className?: string
}

const TYPE_ICON: Record<string, IconName> = {
  image: 'image',
  file: 'file-text',
  video: 'video',
  audio: 'audio-lines',
}

const STATE_TEXT: Record<AttachmentState, string> = {
  idle: '',
  uploading: '上传中',
  done: '已完成',
  error: '上传失败',
}

/** Attachment：附件卡片（缩略图/文件图标 + 名称/大小 + 上传状态进度 + 移除） */
export function Attachment({ name, size, type = 'file', src, state = 'idle', progress = 0, onRemove, className }: AttachmentProps) {
  return (
    <View className={cn('flex w-full items-center gap-3 rounded-lg border border-border bg-card p-2', className)}>
      <View className='flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted'>
        {src && type === 'image' ? (
          <Image className='h-full w-full' src={src} mode='aspectFill' />
        ) : (
          <Icon name={TYPE_ICON[type] ?? 'file-text'} size={20} className='text-muted-foreground' />
        )}
      </View>
      <View className='flex min-w-0 flex-1 flex-col gap-1'>
        <Text className='truncate text-sm font-medium text-card-foreground'>{name}</Text>
        <View className='flex items-center gap-2'>
          {size ? <Text className='text-xs text-muted-foreground'>{size}</Text> : null}
          {state !== 'idle' ? (
            <Text className={cn('text-xs', state === 'error' ? 'text-destructive' : 'text-muted-foreground')}>
              {state === 'uploading' ? `${STATE_TEXT.uploading} ${Math.round(Math.max(0, Math.min(100, progress)))}%` : STATE_TEXT[state]}
            </Text>
          ) : null}
        </View>
        {state === 'uploading' ? (
          <View className='h-1 w-full overflow-hidden rounded-full bg-muted'>
            <View className='h-full rounded-full bg-primary' style={`width:${Math.max(0, Math.min(100, progress))}%`} />
          </View>
        ) : null}
      </View>
      {onRemove ? (
        <View
          className='flex h-11 w-11 items-center justify-center'
          hoverClass='pp-menu-item'
          hoverStartTime={10}
          hoverStayTime={60}
          onClick={onRemove}
        >
          <Icon name='x' size={16} className='text-muted-foreground' />
        </View>
      ) : null}
    </View>
  )
}
