import { Canvas, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useRef } from 'react'

import { cn } from './cn.js'

export interface ChartDatum {
  label: string
  value: number
}

export interface ChartProps {
  type?: 'bar' | 'line'
  data: ChartDatum[]
  height?: number
  /** 主色（Canvas 2D 画布内无法直接读 CSS 变量，默认取 Frost primary） */
  color?: string
  className?: string
}

/**
 * Chart（轻量 Canvas 2D）：柱状 / 折线，网格 + 刻度 + 标签。
 * 小程序没有 Recharts；这里手绘最常用的两类图，够用于门店看板。
 */
export function Chart({ type = 'bar', data, height = 180, color = '#2563eb', className }: ChartProps) {
  const idRef = useRef(`p-chart-${Math.random().toString(36).slice(2, 8)}`)

  useEffect(() => {
    let cancelled = false
    const timer = setTimeout(() => {
      Taro.createSelectorQuery()
        .select(`#${idRef.current}`)
        .fields({ node: true, size: true })
        .exec((res: any) => {
          if (cancelled) return
          const info = res && res[0]
          if (!info || !info.node) return
          const canvas = info.node
          const ctx = canvas.getContext('2d')
          const dpr = Taro.getSystemInfoSync().pixelRatio || 2
          const width = info.width
          const h = info.height
          canvas.width = width * dpr
          canvas.height = h * dpr
          ctx.scale(dpr, dpr)
          ctx.clearRect(0, 0, width, h)
          if (!data.length) return

          const pad = { l: 30, r: 12, t: 12, b: 24 }
          const cw = width - pad.l - pad.r
          const ch = h - pad.t - pad.b
          const max = Math.max(...data.map((d) => d.value), 1)

          // 网格 + y 轴刻度
          ctx.strokeStyle = '#e4e4e7'
          ctx.lineWidth = 1
          ctx.fillStyle = '#71717a'
          ctx.font = '10px sans-serif'
          for (let i = 0; i <= 3; i++) {
            const y = pad.t + (ch * i) / 3
            ctx.beginPath()
            ctx.moveTo(pad.l, y)
            ctx.lineTo(width - pad.r, y)
            ctx.stroke()
            ctx.fillText(String(Math.round(max * (1 - i / 3))), 2, y + 3)
          }

          const n = data.length
          const step = cw / n
          const labelEvery = n <= 8 ? 1 : Math.ceil(n / 6)

          if (type === 'bar') {
            const barW = Math.min(24, step * 0.55)
            data.forEach((d, i) => {
              const bh = (d.value / max) * ch
              const x = pad.l + step * i + (step - barW) / 2
              const y = pad.t + ch - bh
              ctx.fillStyle = color
              ctx.fillRect(x, y, barW, bh)
              if (i % labelEvery === 0) {
                ctx.fillStyle = '#71717a'
                ctx.fillText(d.label, x - 2, h - 8)
              }
            })
          } else {
            ctx.strokeStyle = color
            ctx.lineWidth = 2
            ctx.beginPath()
            data.forEach((d, i) => {
              const x = pad.l + step * i + step / 2
              const y = pad.t + ch - (d.value / max) * ch
              if (i === 0) ctx.moveTo(x, y)
              else ctx.lineTo(x, y)
            })
            ctx.stroke()
            data.forEach((d, i) => {
              const x = pad.l + step * i + step / 2
              const y = pad.t + ch - (d.value / max) * ch
              ctx.fillStyle = color
              ctx.beginPath()
              ctx.arc(x, y, 2.5, 0, Math.PI * 2)
              ctx.fill()
              if (i % labelEvery === 0) {
                ctx.fillStyle = '#71717a'
                ctx.fillText(d.label, x - 6, h - 8)
              }
            })
          }
        })
    }, 60)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [type, data, color])

  return (
    <View className={cn('w-full', className)}>
      <Canvas type='2d' id={idRef.current} canvasId={idRef.current} className='w-full' style={`height:${height}px`} />
    </View>
  )
}
