import Taro from '@tarojs/taro'
import { useSyncExternalStore } from 'react'

export type ColorMode = 'light' | 'dark' | 'system'
export type ResolvedMode = 'light' | 'dark'

export interface ThemeState {
  theme: string
  mode: ColorMode
  resolvedMode: ResolvedMode
}

const STORAGE_KEY = 'pocket-ui:theme'
const DEFAULT_STATE: ThemeState = { theme: 'frost', mode: 'system', resolvedMode: 'light' }

let systemListenerBound = false
const listenerSet = new Set<() => void>()

function readSystemTheme(): ResolvedMode {
  try {
    const api = Taro as any
    // 小程序需在 app.json 开启 darkmode 才会返回真实系统主题；H5 走 prefers-color-scheme
    const base = typeof api.getAppBaseInfo === 'function' ? api.getAppBaseInfo() : null
    const info = base || api.getSystemInfoSync()
    if (info && (info.theme === 'dark' || info.theme === 'light')) return info.theme
  } catch {
    /* ignore */
  }
  try {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
  } catch {
    /* ignore */
  }
  return 'light'
}

function readStored(): { theme?: string; mode?: ColorMode } {
  try {
    const raw = Taro.getStorageSync(STORAGE_KEY)
    if (raw && typeof raw === 'object') return raw
  } catch {
    /* storage unavailable */
  }
  return {}
}

function resolve(theme: string, mode: ColorMode): ThemeState {
  return { theme, mode, resolvedMode: mode === 'system' ? readSystemTheme() : mode }
}

const stored = readStored()
let state: ThemeState = resolve(
  stored.theme || DEFAULT_STATE.theme,
  stored.mode === 'dark' || stored.mode === 'system' || stored.mode === 'light' ? stored.mode : DEFAULT_STATE.mode
)

export function subscribeTheme(listener: () => void): () => void {
  listenerSet.add(listener)
  if (!systemListenerBound) {
    systemListenerBound = true
    try {
      const api = Taro as any
      if (typeof api.onThemeChange === 'function') {
        api.onThemeChange(refreshSystemTheme)
      }
    } catch {
      /* platform has no system theme change event */
    }
    try {
      if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', refreshSystemTheme)
      }
    } catch {
      /* ignore */
    }
  }
  return () => listenerSet.delete(listener)
}

function persist() {
  try {
    Taro.setStorageSync(STORAGE_KEY, { theme: state.theme, mode: state.mode })
  } catch {
    /* ignore */
  }
}

function notify() {
  listenerSet.forEach((l) => l())
  syncNavigationBar()
}

/** 重新读取系统深浅色（app 启动后系统信息才就绪、或从后台回来时调用） */
export function refreshSystemTheme() {
  if (state.mode !== 'system') return
  const next = readSystemTheme()
  if (next !== state.resolvedMode) {
    state = { ...state, resolvedMode: next }
    notify()
  }
}

export function getThemeState(): ThemeState {
  return state
}

export function setThemeName(theme: string) {
  if (state.theme === theme) return
  state = resolve(theme, state.mode)
  persist()
  notify()
}

export function setColorMode(mode: ColorMode) {
  if (state.mode === mode) return
  state = resolve(state.theme, mode)
  persist()
  notify()
}

/** 主题 class：`theme-<name>` + 深色模式时的 `dark`（可直接挂到 RootPortal/原生组件等逃出作用域的浮层根节点） */
export function themeClassName(theme = state.theme, resolvedMode: ResolvedMode = state.resolvedMode): string {
  return `theme-${theme}${resolvedMode === 'dark' ? ' dark' : ''}`
}

export function getThemeClassName(): string {
  return themeClassName()
}

/** 订阅全局主题状态（不依赖 Provider，可在浮层组件里直接用） */
export function useThemeState(): ThemeState {
  return useSyncExternalStore(subscribeTheme, getThemeState, getThemeState)
}

/** 当前浮层/Portal 根节点应挂的主题 class（随主题/模式变化重渲染） */
export function useThemeClassName(): string {
  const s = useThemeState()
  return themeClassName(s.theme, s.resolvedMode)
}

/** 同步原生导航栏颜色（weapp）；页面切浅/深色时同时通知导航栏与窗口底色 */
export function syncNavigationBar() {
  try {
    const dark = state.resolvedMode === 'dark'
    const nav: any = Taro as any
    if (typeof nav.setNavigationBarColor === 'function') {
      nav.setNavigationBarColor({
        frontColor: dark ? '#ffffff' : '#000000',
        backgroundColor: dark ? '#0E0E0F' : '#FFFFFF',
        animation: { duration: 0, timingFunc: 'linear' },
      })
    }
  } catch {
    /* h5 or unsupported */
  }
}
