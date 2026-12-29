import { ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { Icon } from '@pocket-ui/icons'

import { cn } from './cn.js'

export interface CodeBlockProps {
  code: string
  title?: string
  language?: string
  showLineNumbers?: boolean
  className?: string
}

/** Code Block：等宽代码块 + 复制按钮（无语法高亮，后续可选） */
export function CodeBlock({ code, title, language, showLineNumbers, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const lines = code.replace(/\n$/, '').split('\n')
  const copy = () => {
    Taro.setClipboardData({ data: code })
      .then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      })
      .catch(() => {})
  }
  return (
    <View className={cn('w-full overflow-hidden rounded-lg border border-border bg-muted', className)}>
      <View className='flex h-10 items-center justify-between border-b border-border px-3'>
        <Text className='text-xs text-muted-foreground'>{title ?? language ?? 'code'}</Text>
        <View
          className='flex h-11 items-center gap-1 rounded-md px-2'
          hoverClass='pp-menu-item'
          hoverStartTime={10}
          hoverStayTime={60}
          onClick={copy}
        >
          <Icon name={copied ? 'check' : 'copy'} size={14} className={copied ? 'text-primary' : 'text-muted-foreground'} />
          <Text className='text-xs text-muted-foreground'>{copied ? '已复制' : '复制'}</Text>
        </View>
      </View>
      <ScrollView scrollX className='w-full'>
        <View className='p-3'>
          {lines.map((line, i) => (
            <View key={i} className='flex'>
              {showLineNumbers ? (
                <Text className='w-6 shrink-0 text-right text-xs text-muted-foreground'>{i + 1}</Text>
              ) : null}
              <Text className={cn('text-xs text-foreground', showLineNumbers ? 'ml-3' : '')} style='font-family:Menlo,Consolas,monospace'>
                {line || ' '}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  )
}
