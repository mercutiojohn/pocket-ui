import { Popover, PopoverContent, PopoverTrigger } from './popover.js'

export interface HoverCardProps {
  content: any
  className?: string
  children?: any
}

/** Hover Card（移动端形态：点按触发卡片浮层，复用 Popover 锚定逻辑） */
export function HoverCard({ content, className, children }: HoverCardProps) {
  return (
    <Popover>
      <PopoverTrigger className={className}>{children}</PopoverTrigger>
      <PopoverContent align='center' className='w-64'>
        {content}
      </PopoverContent>
    </Popover>
  )
}
