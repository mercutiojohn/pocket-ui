import { createContext, useCallback, useContext, useMemo } from 'react'
import { useControllableState } from '@pocket-ui/core'

export interface ToggleGroupStateValue {
  isPressed: (value: string) => boolean
  toggle: (value: string) => void
}

const ToggleGroupContext = createContext<ToggleGroupStateValue | null>(null)

export type ToggleGroupRootProps =
  | {
      type: 'single'
      value?: string
      defaultValue?: string
      onValueChange?: (value: string) => void
      children?: any
    }
  | {
      type: 'multiple'
      value?: string[]
      defaultValue?: string[]
      onValueChange?: (value: string[]) => void
      children?: any
    }

export function ToggleGroupRoot(props: ToggleGroupRootProps) {
  const single = useControllableState<string>({
    value: props.type === 'single' ? props.value : undefined,
    defaultValue: props.type === 'single' ? props.defaultValue ?? '' : '',
    onChange: props.type === 'single' ? props.onValueChange : undefined,
  })
  const multiple = useControllableState<string[]>({
    value: props.type === 'multiple' ? props.value : undefined,
    defaultValue: props.type === 'multiple' ? props.defaultValue ?? [] : [],
    onChange: props.type === 'multiple' ? props.onValueChange : undefined,
  })
  const singleVal = single[0]
  const setSingle = single[1]
  const multipleVal = multiple[0]
  const setMultiple = multiple[1]
  const type = props.type
  const isPressed = useCallback(
    (v: string) => (type === 'single' ? singleVal === v : multipleVal.includes(v)),
    [type, singleVal, multipleVal]
  )
  const toggle = useCallback(
    (v: string) => {
      if (type === 'single') {
        setSingle(singleVal === v ? '' : v)
      } else {
        setMultiple(multipleVal.includes(v) ? multipleVal.filter((x) => x !== v) : [...multipleVal, v])
      }
    },
    [type, singleVal, setSingle, multipleVal, setMultiple]
  )
  const ctx = useMemo(() => ({ isPressed, toggle }), [isPressed, toggle])
  return <ToggleGroupContext.Provider value={ctx}>{props.children}</ToggleGroupContext.Provider>
}

export function useToggleGroup(): ToggleGroupStateValue {
  const ctx = useContext(ToggleGroupContext)
  if (!ctx) throw new Error('useToggleGroup must be used within <ToggleGroupRoot>')
  return ctx
}

export function useToggleGroupItem(value: string, itemDisabled?: boolean) {
  const ctx = useToggleGroup()
  return {
    pressed: ctx.isPressed(value),
    toggle: () => {
      if (!itemDisabled) ctx.toggle(value)
    },
  }
}
