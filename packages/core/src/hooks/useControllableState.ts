import { useCallback, useRef, useState } from 'react'

export interface UseControllableStateOptions<T> {
  /** 受控值；传入即受控 */
  value?: T
  defaultValue: T
  onChange?: (value: T) => void
}

/**
 * 受控 / 非受控统一。受控时只上报 onChange，不改内部状态。
 */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T>): [T, (next: T) => void] {
  const isControlled = value !== undefined
  const [uncontrolled, setUncontrolled] = useState<T>(defaultValue)
  const current = isControlled ? (value as T) : uncontrolled

  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) setUncontrolled(next)
      onChangeRef.current?.(next)
    },
    [isControlled]
  )

  return [current, setValue]
}
