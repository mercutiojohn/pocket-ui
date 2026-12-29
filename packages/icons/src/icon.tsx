import { View } from '@tarojs/components'

import { icons, type IconName } from './icons.generated.js'

export interface IconProps {
  name: IconName
  /** 尺寸（CSS px，默认 16） */
  size?: number
  /** 线宽（默认 2） */
  strokeWidth?: number
  /** 用 className 的 text-* 控制颜色（走 currentColor）；也可直接传 color */
  color?: string
  className?: string
}

/**
 * lucide 图标（小程序可用）：把 lucide SVG 转成 data-URI，用 CSS mask + currentColor 着色。
 * 颜色跟随 className（如 text-foreground / text-muted-foreground / text-primary）。
 */
export function Icon({ name, size = 16, strokeWidth = 2, color, className }: IconProps) {
  const inner = icons[name]
  if (!inner) return null
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`
  const uri = `url('data:image/svg+xml,${encodeURIComponent(svg)}')`
  const style = [
    'display:inline-block',
    `width:${size}px`,
    `height:${size}px`,
    'flex-shrink:0',
    `background-color:${color ?? 'currentColor'}`,
    `-webkit-mask-image:${uri}`,
    `mask-image:${uri}`,
    '-webkit-mask-repeat:no-repeat',
    'mask-repeat:no-repeat',
    '-webkit-mask-size:100% 100%',
    'mask-size:100% 100%',
  ].join(';')
  return <View className={className} style={style} />
}
