import { RootPortal, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { createContext, useContext, useMemo, useRef, useState } from 'react'
import { useControllableState } from '@pocket-ui/core'
import { useOverlay } from '@pocket-ui/primitives'
import { useThemeClassName } from '@pocket-ui/adapter-taro'

import { cn } from './cn.js'

const isWeapp = Taro.getEnv() === Taro.ENV_TYPE.WEAPP

export interface AnchorRect {
  left: number
  top: number
  width: number
  height: number
}

interface PopoverContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  anchor: AnchorRect | null
  setAnchor: (rect: AnchorRect) => void
}

const PopoverContext = createContext<PopoverContextValue | null>(null)

export interface PopoverProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children?: any
}

/** Popover：点触发器 → 锚定浮层（触屏用点按代替 hover） */
export function Popover({ open, defaultOpen = false, onOpenChange, children }: PopoverProps) {
  const [isOpen, setOpen] = useControllableState<boolean>({ value: open, defaultValue: defaultOpen, onChange: onOpenChange })
  const [anchor, setAnchor] = useState<AnchorRect | null>(null)
  const value = useMemo(() => ({ open: isOpen, setOpen, anchor, setAnchor }), [isOpen, setOpen, anchor])
  return <PopoverContext.Provider value={value}>{children}</PopoverContext.Provider>
}

function usePopover(): PopoverContextValue {
  const ctx = useContext(PopoverContext)
  if (!ctx) throw new Error('Popover components must be used within <Popover>')
  return ctx
}

export function PopoverTrigger({ className, children }: { className?: string; children?: any }) {
  const { open, setOpen, setAnchor } = usePopover()
  const idRef = useRef(`p-pop-${Math.random().toString(36).slice(2, 8)}`)
  const toggle = () => {
    if (open) {
      setOpen(false)
      return
    }
    Taro.createSelectorQuery()
      .select(`#${idRef.current}`)
      .boundingClientRect((r: any) => {
        if (r) setAnchor({ left: r.left, top: r.top, width: r.width, height: r.height })
        setOpen(true)
      })
      .exec()
  }
  return (
    <View id={idRef.current} className={className} onClick={toggle}>
      {children}
    </View>
  )
}

export interface PopoverContentProps {
  side?: 'bottom' | 'top' | 'auto'
  align?: 'start' | 'center'
  className?: string
  children?: any
}

export function PopoverContent({ side = 'bottom', align = 'start', className, children }: PopoverContentProps) {
  const { open, setOpen, anchor } = usePopover()
  const { mounted, exiting, catchMove, close } = useOverlay({ open, onOpenChange: setOpen, motionMs: 160 })
  const themeCls = useThemeClassName()
  if (!mounted || !anchor) return null
  const sys = Taro.getSystemInfoSync()
  const winW = sys.windowWidth || 375
  const winH = sys.windowHeight || 667
  const above = side === 'top' || (side === 'auto' && anchor.top > winH / 2)
  const width = 256
  const rawLeft = align === 'center' ? anchor.left + anchor.width / 2 - width / 2 : anchor.left
  const left = Math.max(8, Math.min(rawLeft, winW - width - 8))
  const top = above ? anchor.top - 8 : anchor.top + anchor.height + 8
  const panel = (
    <View className={cn(themeCls, 'fixed inset-0 z-50')}>
      <View className='absolute inset-0' catchMove={catchMove} onClick={close} />
      <View
        className={cn(
          'absolute w-64 rounded-md border border-border bg-popover p-3 text-popover-foreground shadow-lg',
          exiting ? 'pocket-dialog-exit' : 'pocket-dialog-enter',
          className
        )}
        style={`left:${left}px;top:${top}px${above ? ';margin-top:-100%' : ''}`}
      >
        {children}
      </View>
    </View>
  )
  return isWeapp ? <RootPortal>{panel}</RootPortal> : panel
}
