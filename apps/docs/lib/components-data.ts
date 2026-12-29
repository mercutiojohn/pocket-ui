import componentsJson from '../data/components.json'

export interface PropMember {
  name: string
  type: string
  optional: boolean
  description: string
  kind: 'prop' | 'event' | 'slot'
}

export interface TypeInfo {
  name: string
  kind: string
  members: PropMember[]
}

export interface VariantInfo {
  options: string[]
  default?: string
}

export interface ComponentEntry {
  slug: string
  title: string
  description: string
  category: string
  demo: boolean
  hasPreview: boolean
  previewSlug: string
  installCommand: string
  installNote: string | null
  usage: string
  types: TypeInfo[]
  variants: Record<string, VariantInfo>
  themeVars: string[]
  sourcePath: string | null
  sourceUrl: string | null
  source: string
}

export const components = componentsJson as ComponentEntry[]

export function getComponent(slug: string): ComponentEntry | undefined {
  return components.find((c) => c.slug === slug)
}

/** 根据源码特征生成手势 / 触控说明 */
export function behaviorNotes(entry: ComponentEntry): string[] {
  const src = entry.source
  const notes: string[] = []
  if (/RootPortal/.test(src)) notes.push('浮层通过 RootPortal 挂载到页面根节点，根节点已用 useThemeClassName() 挂主题类，深浅模式下样式一致。')
  if (/useOverlay/.test(src)) notes.push('浮层开关由 primitives 的 useOverlay 管理：挂载/退场动效（presence）、滚动锁（catchMove 阻止穿透）、遮罩关闭。')
  if (/catchMove/.test(src) && !/useOverlay/.test(src)) notes.push('根节点/手势区使用 catchMove 阻止滚动穿透。')
  if (/useDragGesture|onTouchStart|onTouchMove/.test(src)) notes.push('包含 JS 触摸手势（跟手拖拽 / 方向锁 / 节流），详见源码 touch 处理。')
  if (/pocket-sheet|<pocket-sheet/.test(src) || /BottomSheet/.test(src)) notes.push('BottomSheet 在微信端走原生 pocket-sheet 自定义组件，由 WXS 渲染层驱动拖拽与 snap 吸附（ADR-0001）；需在页面 usingComponents 注册 pocket-sheet。')
  if (/onLongPress|useLongPress|bindlongpress/.test(src)) notes.push('支持长按触发：原生 longpress ≈350ms，跨端一致场景用 core useLongPress({ threshold: 300, moveThreshold: 8 })。')
  if (/useWheel/.test(src)) notes.push('滚轮由 core useWheel 驱动：拖动跟手 + 速度采样 + 惯性投影吸附。')
  if (/Canvas/.test(src)) notes.push('Canvas 2D 绘制（小程序无 DOM/SVG），按 dpr 缩放，尺寸由 createSelectorQuery 量取。')
  if (/Swiper/.test(src)) notes.push('基于 Taro Swiper 原生滑动容器。')
  if (/ScrollView/.test(src)) notes.push('基于 Taro ScrollView，滚动区域与页面滚动隔离。')
  notes.push('触控目标：可点击元素最小 44×44px（88rpx）；按压反馈使用 hover-class 底色变化（pp-btn-* / pp-row / pp-menu-item），不做缩放。')
  return notes
}
