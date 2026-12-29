import { useState } from 'react'
import { PageContainer, RootPortal, Text, View } from '@tarojs/components'
import { Button } from '@pocket-ui/ui'

export default function Portal() {
  const [portalOpen, setPortalOpen] = useState(false)
  const [pcOpen, setPcOpen] = useState(false)

  return (
    <View className='min-h-screen bg-background p-4 text-foreground'>
      <Text className='block text-xl font-bold'>弹层挂载 Spike（RootPortal / PageContainer）</Text>

      <View className='mt-4 rounded-lg border border-border bg-card p-3'>
        <Text className='block text-sm text-muted-foreground'>
          1) RootPortal：父容器 overflow:hidden + transform，普通绝对定位会被裁剪，RootPortal 子树脱离页面层级
        </Text>
        <View className='clip-box relative mt-3 overflow-hidden rounded-md border border-destructive'>
          <View className='absolute left-0 top-0 flex h-full w-full items-center justify-center'>
            <Text className='text-xs text-muted-foreground'>clip area</Text>
          </View>
          {portalOpen && (
            <RootPortal>
              <View className='fixed bottom-0 left-0 right-0 z-50 bg-primary p-4'>
                <Text className='text-primary-foreground'>RootPortal 弹层：应盖在页面底部，不受裁剪</Text>
              </View>
            </RootPortal>
          )}
        </View>
        <Button className='mt-3' size='sm' variant='secondary' onClick={() => setPortalOpen(!portalOpen)}>
          {portalOpen ? '关闭' : '打开'} RootPortal 弹层
        </Button>
      </View>

      <View className='mt-4 rounded-lg border border-border bg-card p-3'>
        <Text className='block text-sm text-muted-foreground'>
          2) PageContainer：原生半屏容器（遮罩/圆角/下滑关闭/返回键）
        </Text>
        <Button className='mt-3' size='sm' onClick={() => setPcOpen(true)}>
          打开 PageContainer
        </Button>
      </View>

      <PageContainer
        show={pcOpen}
        position='bottom'
        round
        overlay
        closeOnSlideDown
        duration={240}
        zIndex={100}
        onClickOverlay={() => setPcOpen(false)}
        onAfterLeave={() => setPcOpen(false)}
      >
        <View className='p-4'>
          <Text className='block text-base font-semibold'>PageContainer 内容</Text>
          <Text className='block text-sm text-muted-foreground'>原生容器自带定位与安全区</Text>
          <Button className='mt-4' size='sm' variant='outline' onClick={() => setPcOpen(false)}>
            关闭
          </Button>
        </View>
      </PageContainer>
    </View>
  )
}
