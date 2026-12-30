import { Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { ThemeProvider } from '@pocket-ui/adapter-taro'
import { List, ListItem } from '@pocket-ui/ui'

import { DEMO_CATEGORIES, DEMOS } from '../../showcase/demos.js'

function ListContent() {
  const slugs = Object.keys(DEMOS)
  return (
    <View className='min-h-screen bg-background p-4'>
      <Text className='block text-xl font-bold text-foreground'>组件</Text>
      <Text className='mt-1 block text-sm text-muted-foreground'>
        共 {slugs.length} 个组件
      </Text>
      {DEMO_CATEGORIES.map((cat) => {
        const items = slugs.filter((s) => DEMOS[s].category === cat)
        if (!items.length) return null
        return (
          <View key={cat} className='mt-4'>
            <Text className='block px-1 pb-2 text-xs font-medium text-muted-foreground'>{cat}</Text>
            <List className='mt-2'>
              {items.map((slug) => (
                <ListItem
                  key={slug}
                  title={DEMOS[slug].title}
                  description={DEMOS[slug].description}
                  showArrow
                  onClick={() => Taro.navigateTo({ url: `/pages/components/${slug}/index` })}
                />
              ))}
            </List>
          </View>
        )
      })}
    </View>
  )
}

export default function Components() {
  return (
    <ThemeProvider>
      <ListContent />
    </ThemeProvider>
  )
}
