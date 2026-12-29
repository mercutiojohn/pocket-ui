import { ScrollView, View } from '@tarojs/components'
import { useEffect, useRef, useState } from 'react'

import { cn } from './cn.js'

export interface MessageScrollerProps {
  /** 容器高度 px（默认 320） */
  height?: number
  /** 内容变化时自动滚到底部（默认 true） */
  autoScroll?: boolean
  className?: string
  children?: any
}

/** Message Scroller：聊天滚动容器（固定高度、内部滚动、内容更新自动锚定到底部） */
export function MessageScroller({ height = 320, autoScroll = true, className, children }: MessageScrollerProps) {
  const anchorId = useRef(`p-ms-bottom-${Math.random().toString(36).slice(2, 8)}`).current
  const [intoView, setIntoView] = useState('')
  useEffect(() => {
    if (!autoScroll) return
    setIntoView('')
    const t = setTimeout(() => setIntoView(anchorId), 60)
    return () => clearTimeout(t)
  }, [children, autoScroll, anchorId])
  return (
    <ScrollView
      scrollY
      scrollIntoView={intoView}
      scrollWithAnimation
      className={cn('w-full rounded-lg border border-border bg-background p-3', className)}
      style={`height:${height}px`}
    >
      <View className='flex flex-col gap-3'>
        {children}
        <View id={anchorId} />
      </View>
    </ScrollView>
  )
}
