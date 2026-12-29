import { Text, View } from '@tarojs/components'
import { ThemeProvider } from '@pocket-ui/adapter-taro'
import { ToastProvider } from '@pocket-ui/ui'

import { DEMOS } from './demos.js'

export interface ComponentDemoProps {
  slug: string
}

export function ComponentDemo({ slug }: ComponentDemoProps) {
  const entry = DEMOS[slug]
  if (!entry) {
    return (
      <View className='min-h-screen bg-background p-4'>
        <Text className='text-sm text-muted-foreground'>未找到组件：{slug}</Text>
      </View>
    )
  }
  const Demo = entry.Demo
  return (
    <ThemeProvider defaultTheme='frost'>
      <ToastProvider>
        <View className='min-h-screen bg-background p-4'>
          <Text className='block text-xl font-bold text-foreground'>{entry.title}</Text>
          <Text className='mt-1 block text-sm text-muted-foreground'>{entry.description}</Text>
          <View className='mt-4 rounded-lg border border-border bg-card p-4'>
            <Demo />
          </View>
        </View>
      </ToastProvider>
    </ThemeProvider>
  )
}
