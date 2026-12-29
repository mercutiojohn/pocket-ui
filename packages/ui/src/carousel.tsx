import { Swiper, SwiperItem, View } from '@tarojs/components'
import { useState } from 'react'

import { cn } from './cn.js'

export interface CarouselProps {
  items: any[]
  /** 自动轮播（默认 true） */
  autoplay?: boolean
  interval?: number
  circular?: boolean
  className?: string
  onIndexChange?: (index: number) => void
}

/** Carousel：Taro Swiper（原生手势滑动/循环/自动播放）+ 自绘指示点（当前点加宽） */
export function Carousel({ items, autoplay = true, interval = 3000, circular = true, className, onIndexChange }: CarouselProps) {
  const [current, setCurrent] = useState(0)
  return (
    <View className={cn('w-full', className)}>
      <Swiper
        className='h-40 w-full overflow-hidden rounded-lg'
        autoplay={autoplay}
        interval={interval}
        circular={circular}
        indicatorDots={false}
        onChange={(e: any) => {
          const i = Number(e.detail?.current ?? 0)
          setCurrent(i)
          onIndexChange?.(i)
        }}
      >
        {items.map((node, i) => (
          <SwiperItem key={i}>{node}</SwiperItem>
        ))}
      </Swiper>
      <View className='mt-2 flex items-center justify-center gap-1.5'>
        {items.map((_, i) => (
          <View
            key={i}
            className={cn('h-1.5 rounded-full transition-all', i === current ? 'w-5 bg-primary' : 'w-1.5 bg-muted')}
          />
        ))}
      </View>
    </View>
  )
}
