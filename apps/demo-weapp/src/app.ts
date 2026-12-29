import { PropsWithChildren } from 'react'
import Taro, { useLaunch } from '@tarojs/taro'
import { setColorMode, setThemeName } from '@pocket-ui/adapter-taro'

import '@pocket-ui/tokens/tokens.css'
import '@pocket-ui/ui/pressed.css'
import '@pocket-ui/ui/motion.css'
import './app.css'
import './app.scss'

function App({ children }: PropsWithChildren<any>) {
  useLaunch(() => {
    const app = Taro.getApp() as any
    if (app) {
      app.globalData = app.globalData || {}
      // 调试 / 自动化测试入口：驱动全局主题 store
      app.globalData.pocketTheme = { setThemeName, setColorMode }
    }
  })

  // children 是将要会渲染的页面
  return children
}

export default App
