import { RootPortal, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useRef, useState } from 'react'
import { useOverlay } from '@pocket-ui/primitives'
import { useThemeClassName } from '@pocket-ui/adapter-taro'

import { cn } from './cn.js'
import type { AnchorRect } from './popover.js'

const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP

export interface TooltipProps {
  content: any
  className?: string
  /** 显示后自动隐藏时长 ms（默认 2000） */
  duration?: number
  children?: any
}

/** Tooltip（移动端形态：长按触发，气泡显示在触发元素上方，自动隐藏） */
export function Tooltip({ content, className, duration = 2000, children }: TooltipProps) {
  const [open, setOpen] = useState(false)
  const [anchor, setAnchor] = useState<AnchorRect | null>(null)
  const idRef = useRef(`p-tip-${Math.random().toString(36).slice(2, 8)}`)
  const { mounted, exiting, catchMove, close } = useOverlay({ open, onOpenChange: setOpen, motionMs: 150 })
  const themeCls = useThemeClassName()

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => setOpen(false), duration)
    return () => clearTimeout(t)
  }, [open, duration])

  const show = () => {
    Taro.createSelectorQuery()
      .select(`#${idRef.current}`)
      .boundingClientRect((r: any) => {
        if (r) setAnchor({ left: r.left, top: r.top, width: r.width, height: r.height })
        setOpen(true)
      })
      .exec()
  }

  const sys = Taro.getSystemInfoSync()
  const winW = sys.windowWidth || 375
  const bubble = (() => {
    if (!mounted || !anchor) return null
    const cx = Math.max(72, Math.min(anchor.left + anchor.width / 2, winW - 72))
    const top = Math.max(48, anchor.top - 8)
    return (
      <View className={cn(themeCls, 'fixed inset-0 z-50')}>
        <View className='absolute inset-0' catchMove={catchMove} onClick={close} />
        <View
          className={cn(
            'absolute max-w-60 rounded-md bg-primary px-3 py-1.5 shadow-md',
            exiting ? 'pocket-toast-exit' : 'pocket-toast-enter'
          )}
          style={`left:${cx}px;top:${top}px;transform:translate(-50%,-100%)`}
        >
          <Text className='text-xs text-primary-foreground'>{content}</Text>
        </View>
      </View>
    )
  })()

  return (
    <View id={idRef.current} className={className} onLongPress={show}>
      {children}
      {bubble ? (isWeapp ? <RootPortal>{bubble}</RootPortal> : bubble) : null}
    </View>
  )
}
