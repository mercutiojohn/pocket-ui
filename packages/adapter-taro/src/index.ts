import Taro from '@tarojs/taro'

export type PocketPlatform = 'weapp' | 'h5' | 'alipay' | 'tt' | 'unknown'

export function getPlatform(): PocketPlatform {
  const env = Taro.getEnv()
  if (env === Taro.ENV_TYPE.WEAPP) return 'weapp'
  if (env === Taro.ENV_TYPE.WEB) return 'h5'
  if (env === Taro.ENV_TYPE.ALIPAY) return 'alipay'
  if (env === Taro.ENV_TYPE.TT) return 'tt'
  return 'unknown'
}

export const isWeapp = (): boolean => getPlatform() === 'weapp'

export { ThemeProvider, useTheme } from './theme.js'
export type { ThemeProviderProps, ThemeContextValue } from './theme.js'
export {
  getThemeState,
  refreshSystemTheme,
  getThemeClassName,
  setThemeName,
  setColorMode,
  subscribeTheme,
  syncNavigationBar,
  themeClassName,
  useThemeState,
  useThemeClassName,
} from './theme-store.js'
export type { ColorMode, ResolvedMode, ThemeState } from './theme-store.js'
