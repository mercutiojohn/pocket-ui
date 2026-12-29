import { useState } from 'react'
import { Text, View } from '@tarojs/components'
import Taro, { useLoad } from '@tarojs/taro'
import { ThemeProvider, useTheme } from '@pocket-ui/adapter-taro'
import { Disclosure } from '@pocket-ui/primitives'
import { BottomSheet, Button } from '@pocket-ui/ui'

function HomeContent() {
  const { theme, setTheme, mode, setMode, resolvedMode } = useTheme()
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <View className='min-h-screen bg-background p-4'>
      <View className='rounded-lg border border-border bg-card p-4 text-card-foreground'>
        <Text className='block text-2xl font-bold'>pocket-ui</Text>
        <Text className='mt-1 block text-sm text-muted-foreground'>
          headless primitives · Tailwind + shadcn tokens
        </Text>

        <View className='mt-4 flex flex-col gap-2'>
          <Button className='toggle-theme' onClick={() => setTheme(theme === 'frost' ? 'graphite' : 'frost')}>
            切换主题：{theme === 'frost' ? 'Frost' : 'Graphite'}
          </Button>
          <Button
            className='toggle-mode'
            variant='outline'
            onClick={() => setMode(mode === 'light' ? 'dark' : mode === 'dark' ? 'system' : 'light')}
          >
            深浅模式：{mode === 'system' ? `跟随系统（${resolvedMode === 'dark' ? '深色' : '浅色'}）` : resolvedMode === 'dark' ? '深色' : '浅色'}
          </Button>
          <Button variant='secondary'>secondary</Button>
          <Button variant='outline'>outline</Button>
          <Button variant='destructive'>destructive</Button>
        </View>

        <Disclosure defaultOpen>
          {({ isOpen, onToggle }) => (
            <View className='mt-4'>
              <Button variant='ghost' size='sm' onClick={onToggle}>
                {isOpen ? '收起' : '展开'} Disclosure
              </Button>
              {isOpen && (
                <View className='mt-2 rounded-md border border-border p-3'>
                  <Text className='text-sm'>无头 Disclosure 原语：只管状态，样式由使用者接管。</Text>
                </View>
              )}
            </View>
          )}
        </Disclosure>
      </View>

      <View className='mt-4 flex flex-col gap-2'>
        <Button className='open-sheet' size='sm' onClick={() => setSheetOpen(true)}>
          打开 BottomSheet
        </Button>
        <Button
          className='nav-components'
          size='sm'
          variant='outline'
          onClick={() => Taro.navigateTo({ url: '/pages/components/index' })}
        >
          组件列表 →
        </Button>
        <Button
          className='nav-portal'
          size='sm'
          variant='ghost'
          onClick={() => Taro.navigateTo({ url: '/pages/portal/index' })}
        >
          弹层挂载 Spike →
        </Button>
      </View>
      <BottomSheet open={sheetOpen} onOpenChange={setSheetOpen} title='底部弹层（WXS 拖拽）'>
        <Text className='mt-1 block text-sm text-muted-foreground'>下拉把手关闭，或点遮罩关闭</Text>
        <Button className='mt-3' size='sm' variant='outline' onClick={() => setSheetOpen(false)}>
          关闭
        </Button>
      </BottomSheet>
    </View>
  )
}

export default function Index() {
  useLoad(() => {
    console.log('Page loaded.')
  })

  return (
    <ThemeProvider>
      <HomeContent />
    </ThemeProvider>
  )
}
