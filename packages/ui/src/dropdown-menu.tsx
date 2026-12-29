import { ContextMenu } from './context-menu.js'
import type { ContextMenuItem } from './context-menu.js'

export interface DropdownMenuProps {
  items: ContextMenuItem[]
  onSelect?: (value: string) => void
  disabled?: boolean
  /** 位置：bottom 底部菜单（默认）/ anchor 贴触发器弹出（shadcn 风格） */
  placement?: 'bottom' | 'anchor'
  className?: string
  children?: any
}

/**
 * Dropdown Menu（移动端形态）：点击触发器弹出底部菜单（复用 ContextMenu 的浮层/菜单项）。
 * 桌面右键/悬停菜单在触屏上改为点击触发。
 */
export function DropdownMenu({ items, onSelect, disabled, placement = 'bottom', className, children }: DropdownMenuProps) {
  return (
    <ContextMenu items={items} onSelect={onSelect} disabled={disabled} trigger='click' placement={placement} className={className}>
      {children}
    </ContextMenu>
  )
}

export type DropdownMenuItem = ContextMenuItem
