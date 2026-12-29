import { useCallback } from 'react'

import { useControllableState } from './useControllableState.js'

export interface UseRovingIndexOptions {
  count: number
  value?: number
  defaultValue?: number
  onChange?: (index: number) => void
  loop?: boolean
}

export interface UseRovingIndexReturn {
  index: number
  setIndex: (i: number) => void
  next: () => void
  prev: () => void
}

/** 列表 / Tabs 的选中项管理，带环绕与边界处理 */
export function useRovingIndex({
  count,
  value,
  defaultValue = 0,
  onChange,
  loop = true,
}: UseRovingIndexOptions): UseRovingIndexReturn {
  const [index, setIndex] = useControllableState({ value, defaultValue, onChange })
  const safeCount = Math.max(count, 1)
  const next = useCallback(() => {
    setIndex(loop ? (index + 1) % safeCount : Math.min(index + 1, safeCount - 1))
  }, [index, safeCount, loop, setIndex])
  const prev = useCallback(() => {
    setIndex(loop ? (index - 1 + safeCount) % safeCount : Math.max(index - 1, 0))
  }, [index, safeCount, loop, setIndex])
  return { index, setIndex, next, prev }
}
