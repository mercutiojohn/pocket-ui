import { Canvas, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useMemo, useRef } from 'react'
import { tokens } from '@pocket-ui/tokens'
import { useThemeState } from '@pocket-ui/adapter-taro'

import { cn } from './cn.js'

export interface ChartDatum {
  label: string
  value: number
}

/** 兼容旧用法：{ label, value } 单系列数据 */
export type ChartRow = Record<string, string | number>

export interface ChartConfigEntry {
  label: string
  color: string
}

/** shadcn ChartConfig 语义：系列/类目 key → { label, color } 映射 */
export type ChartConfig = Record<string, ChartConfigEntry>

export type ChartType = 'bar' | 'line' | 'area' | 'pie' | 'radar'

export interface ChartProps {
  type?: ChartType
  data: ChartRow[]
  /** 类目字段，默认 'label'（兼容 {label,value}） */
  labelKey?: string
  /** 数值系列字段（不传 = 数据里除 labelKey 外的数值字段，按列顺序） */
  series?: string[]
  /** 系列/类目 → 标签与颜色映射（不传用内部 chart-1..5 调色板） */
  config?: ChartConfig
  /** bar 堆叠 */
  stacked?: boolean
  height?: number
  /** 单系列快捷色（兼容旧用法） */
  color?: string
  showLegend?: boolean
  showGrid?: boolean
  className?: string
}

const paletteOf = (palette: Record<string, string>): string[] =>
  ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5'].map((k) => palette[k] ?? '#2563eb')

/** 默认调色板 = tokens 里的 chart-1..5（Frost 浅色 / 深色两套） */
export const CHART_COLORS: string[] = paletteOf(tokens.themes.frost.light as unknown as Record<string, string>)
export const CHART_COLORS_DARK: string[] = paletteOf(tokens.themes.frost.dark as unknown as Record<string, string>)

interface ChartPalette {
  colors: string[]
  grid: string
  axis: string
  background: string
}
const PALETTE_LIGHT: ChartPalette = { colors: CHART_COLORS, grid: '#e4e4e7', axis: '#71717a', background: '#ffffff' }
const PALETTE_DARK: ChartPalette = { colors: CHART_COLORS_DARK, grid: '#1e293b', axis: '#94a3b8', background: '#0b1220' }

function toRgba(hex: string, alpha: number): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim())
  if (!m) return hex
  const h = m[1]!
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

/**
 * Chart（轻量 Canvas 2D）：bar / line / area / pie / radar。
 * - config 对齐 shadcn ChartConfig（key → {label, color}），未配置走 tokens chart-1..5 调色板
 * - 兼容旧数据 {label, value}[] 单系列用法；多系列为行数据 { label, a: 1, b: 2 }
 * - 小程序无 Recharts（DOM/SVG），这里手绘常用图形；legend 用原生 View 渲染
 */
export function Chart({
  type = 'bar',
  data,
  labelKey = 'label',
  series,
  config,
  stacked = false,
  height = 180,
  color,
  showLegend,
  showGrid = true,
  className,
}: ChartProps) {
  const idRef = useRef(`p-chart-${Math.random().toString(36).slice(2, 8)}`)
  const { resolvedMode } = useThemeState()
  const pal = resolvedMode === 'dark' ? PALETTE_DARK : PALETTE_LIGHT
  const palette = pal.colors

  const model = useMemo(() => {
    const labels = data.map((r) => String(r[labelKey] ?? ''))
    let seriesKeys = series
    if (!seriesKeys) {
      const keys = new Set<string>()
      for (const row of data) {
        for (const k of Object.keys(row)) {
          if (k !== labelKey && typeof row[k] === 'number') keys.add(k)
        }
      }
      seriesKeys = Array.from(keys)
    }
    const resolved = seriesKeys.map((key, i) => ({
      key,
      label: config?.[key]?.label ?? key,
      color: config?.[key]?.color ?? (seriesKeys!.length === 1 && color ? color : palette[i % palette.length]!),
    }))
    const values = (sKey: string) => data.map((r) => Number(r[sKey] ?? 0))
    return { labels, resolved, values }
  }, [data, labelKey, series, config, color, palette])

  const legendItems = useMemo(() => {
    if (type === 'pie') {
      return model.labels.map((l, i) => ({
        label: config?.[l]?.label ?? l,
        color: config?.[l]?.color ?? palette[i % palette.length]!,
      }))
    }
    return model.resolved.map((s) => ({ label: s.label, color: s.color }))
  }, [type, model, config, palette])

  const withLegend = showLegend ?? (type === 'pie' ? true : model.resolved.length > 1)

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
          const { labels, resolved, values } = model
          if (!labels.length) return
          ctx.font = '10px sans-serif'

          if (type === 'pie') {
            const s = resolved[0]
            if (!s) return
            const vals = values(s.key)
            const total = vals.reduce((a, b) => a + b, 0) || 1
            const cx = width / 2
            const cy = h / 2
            const r = Math.max(10, Math.min(width, h) / 2 - 6)
            let start = -Math.PI / 2
            vals.forEach((v, i) => {
              const angle = (v / total) * Math.PI * 2
              const sliceColor = config?.[labels[i]!]?.color ?? palette[i % palette.length]!
              ctx.beginPath()
              ctx.moveTo(cx, cy)
              ctx.arc(cx, cy, r, start, start + angle)
              ctx.closePath()
              ctx.fillStyle = sliceColor
              ctx.fill()
              start += angle
            })
            // donut 中心
            ctx.beginPath()
            ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2)
            ctx.fillStyle = pal.background
            ctx.fill()
            return
          }

          if (type === 'radar') {
            const axes = labels.length
            const maxVal = Math.max(...resolved.flatMap((s) => values(s.key)), 1)
            const cx = width / 2
            const cy = h / 2
            const r = Math.max(12, Math.min(width, h) / 2 - 22)
            const pt = (i: number, ratio: number): [number, number] => {
              const a = -Math.PI / 2 + (i * Math.PI * 2) / axes
              return [cx + Math.cos(a) * r * ratio, cy + Math.sin(a) * r * ratio]
            }
            // 网格环 + 轴线
            ctx.strokeStyle = pal.grid
            ctx.lineWidth = 1
            for (let ring = 1; ring <= 4; ring++) {
              ctx.beginPath()
              for (let i = 0; i < axes; i++) {
                const [x, y] = pt(i, ring / 4)
                if (i === 0) ctx.moveTo(x, y)
                else ctx.lineTo(x, y)
              }
              ctx.closePath()
              ctx.stroke()
            }
            for (let i = 0; i < axes; i++) {
              const [x, y] = pt(i, 1)
              ctx.beginPath()
              ctx.moveTo(cx, cy)
              ctx.lineTo(x, y)
              ctx.stroke()
            }
            ctx.fillStyle = pal.axis
            for (let i = 0; i < axes; i++) {
              const [x, y] = pt(i, 1.15)
              const label = labels[i] ?? ''
              ctx.fillText(label, x - label.length * 5, y + 3)
            }
            resolved.forEach((s) => {
              const vals = values(s.key)
              ctx.beginPath()
              vals.forEach((v, i) => {
                const [x, y] = pt(i, v / maxVal)
                if (i === 0) ctx.moveTo(x, y)
                else ctx.lineTo(x, y)
              })
              ctx.closePath()
              ctx.fillStyle = toRgba(s.color, 0.16)
              ctx.fill()
              ctx.strokeStyle = s.color
              ctx.lineWidth = 2
              ctx.stroke()
            })
            return
          }

          // 直角坐标：bar / line / area
          const pad = { l: 32, r: 10, t: 10, b: 24 }
          const cw = width - pad.l - pad.r
          const ch = h - pad.t - pad.b
          const n = labels.length
          let yMax = 1
          if (stacked && type === 'bar') {
            for (let i = 0; i < n; i++) {
              yMax = Math.max(yMax, resolved.reduce((sum, s) => sum + Number(values(s.key)[i] ?? 0), 0))
            }
          } else {
            for (const s of resolved) for (const v of values(s.key)) yMax = Math.max(yMax, v)
          }

          if (showGrid) {
            ctx.strokeStyle = pal.grid
            ctx.lineWidth = 1
            ctx.fillStyle = pal.axis
            for (let i = 0; i <= 3; i++) {
              const y = pad.t + (ch * i) / 3
              ctx.beginPath()
              ctx.moveTo(pad.l, y)
              ctx.lineTo(width - pad.r, y)
              ctx.stroke()
              ctx.fillText(String(Math.round(yMax * (1 - i / 3))), 2, y + 3)
            }
          }

          const step = cw / n
          const labelEvery = n <= 8 ? 1 : Math.ceil(n / 6)
          const xAt = (i: number) => pad.l + step * i + step / 2
          labels.forEach((l, i) => {
            if (i % labelEvery === 0) {
              ctx.fillStyle = pal.axis
              ctx.fillText(l, xAt(i) - String(l).length * 3, h - 8)
            }
          })

          if (type === 'bar') {
            const groupW = step * 0.7
            const barW = stacked ? groupW : groupW / Math.max(resolved.length, 1)
            for (let i = 0; i < n; i++) {
              let acc = 0
              resolved.forEach((s, j) => {
                const v = Number(values(s.key)[i] ?? 0)
                const bh = (v / yMax) * ch
                const x = stacked ? pad.l + step * i + (step - groupW) / 2 : pad.l + step * i + (step - groupW) / 2 + j * barW
                const y = stacked ? pad.t + ch - ((acc + v) / yMax) * ch : pad.t + ch - bh
                ctx.fillStyle = s.color
                ctx.fillRect(x, y, barW, bh)
                acc += v
              })
            }
            return
          }

          // line / area
          resolved.forEach((s) => {
            const vals = values(s.key)
            const pts = vals.map((v, i) => [xAt(i), pad.t + ch - (v / yMax) * ch] as [number, number])
            if (type === 'area') {
              ctx.beginPath()
              ctx.moveTo(pts[0]![0], pad.t + ch)
              pts.forEach(([x, y]) => ctx.lineTo(x, y))
              ctx.lineTo(pts[pts.length - 1]![0], pad.t + ch)
              ctx.closePath()
              ctx.fillStyle = toRgba(s.color, 0.16)
              ctx.fill()
            }
            ctx.beginPath()
            pts.forEach(([x, y], i) => {
              if (i === 0) ctx.moveTo(x, y)
              else ctx.lineTo(x, y)
            })
            ctx.strokeStyle = s.color
            ctx.lineWidth = 2
            ctx.stroke()
            ctx.fillStyle = s.color
            pts.forEach(([x, y]) => {
              ctx.beginPath()
              ctx.arc(x, y, 2.5, 0, Math.PI * 2)
              ctx.fill()
            })
          })
        })
    }, 60)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [type, model, stacked, showGrid, config, height, pal, palette])

  return (
    <View className={cn('w-full', className)}>
      <Canvas type='2d' id={idRef.current} canvasId={idRef.current} className='w-full' style={`height:${height}px`} />
      {withLegend ? (
        <View className='mt-2 flex flex-wrap items-center gap-x-3 gap-y-1'>
          {legendItems.map((it, i) => (
            <View key={`${it.label}-${i}`} className='flex items-center gap-1'>
              <View
                className='rounded-full'
                style={`width:8px;height:8px;background-color:${it.color}`}
              />
              <Text className='text-xs text-muted-foreground'>{it.label}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  )
}
