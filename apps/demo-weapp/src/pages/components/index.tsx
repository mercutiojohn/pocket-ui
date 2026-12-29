import { useState } from 'react'
import { Text, View } from '@tarojs/components'
import { ThemeProvider } from '@pocket-ui/adapter-taro'
import { Icon } from '@pocket-ui/icons'
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Segmented,
  Separator,
  Skeleton,
  Switch,
  Textarea,
} from '@pocket-ui/ui'

function Content() {
  const [name, setName] = useState('')
  const [switchOn, setSwitchOn] = useState(false)
  const [checked, setChecked] = useState(false)
  const [radio, setRadio] = useState('a')
  const [seg, setSeg] = useState('day')
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <View className='flex flex-col gap-4 bg-background p-4'>
      <Text className='block text-xl font-bold text-foreground'>组件展台（shadcn 搬运 + 触屏适配）</Text>

      <Card>
        <CardHeader>
          <CardTitle>表单类</CardTitle>
          <CardDescription>Input / Textarea / Switch / Checkbox / RadioGroup / Segmented</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-3'>
          <Label>昵称（当前：{name || '空'}）</Label>
          <Input placeholder='请输入昵称' onValueChange={setName} />
          <Textarea placeholder='备注' />
          <View className='flex h-11 items-center justify-between'>
            <Text className='text-sm text-foreground'>开关：{switchOn ? '开' : '关'}</Text>
            <Switch className='demo-switch' onCheckedChange={setSwitchOn} />
          </View>
          <Checkbox className='demo-check' onCheckedChange={setChecked}>
            勾选项：{checked ? '已选' : '未选'}
          </Checkbox>
          <RadioGroup value={radio} onValueChange={setRadio}>
            <RadioGroupItem value='a' className='demo-radio-a'>
              选项 A
            </RadioGroupItem>
            <RadioGroupItem value='b' className='demo-radio-b'>
              选项 B
            </RadioGroupItem>
          </RadioGroup>
          <Text className='text-sm text-muted-foreground'>当前单选：{radio}</Text>
          <Segmented
            options={[
              { label: '日', value: 'day' },
              { label: '周', value: 'week' },
              { label: '月', value: 'month' },
            ]}
            value={seg}
            onValueChange={setSeg}
            className='demo-seg'
          />
          <Text className='text-sm text-muted-foreground'>当前分段：{seg}</Text>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>展示类</CardTitle>
          <CardDescription>Badge / Skeleton / Avatar / Separator</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-3'>
          <View className='flex items-center gap-2'>
            <Badge>default</Badge>
            <Badge variant='secondary'>secondary</Badge>
            <Badge variant='outline'>outline</Badge>
            <Badge variant='destructive'>destructive</Badge>
          </View>
          <View className='flex items-center gap-3'>
            <Avatar fallback='A' />
            <Avatar fallback='张' />
            <Skeleton className='h-11 w-11 rounded-full' />
            <Skeleton className='h-4 w-24' />
          </View>
          <Separator />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>图标（lucide）</CardTitle>
          <CardDescription>lucide-static SVG → mask 图标，颜色跟随 text-* / currentColor</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-3'>
          <View className='flex items-center gap-3 text-foreground'>
            <Icon name='check' size={20} />
            <Icon name='x' size={20} />
            <Icon name='chevron-down' size={20} />
            <Icon name='chevron-right' size={20} />
            <Icon name='search' size={20} />
            <Icon name='settings' size={20} />
            <Icon name='star' size={20} />
            <Icon name='heart' size={20} />
            <Icon name='bell' size={20} />
            <Icon name='house' size={20} />
          </View>
          <View className='flex items-center gap-3'>
            <Icon name='search' size={24} className='text-primary' />
            <Icon name='calendar' size={24} className='text-muted-foreground' />
            <Icon name='trash' size={24} className='text-destructive' />
            <Icon name='sun' size={24} className='text-foreground' />
            <Icon name='moon' size={24} className='text-foreground' />
            <Icon name='user' size={24} className='text-foreground' />
            <Icon name='lock' size={24} className='text-foreground' />
            <Icon name='qr-code' size={24} className='text-foreground' />
          </View>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>弹层</CardTitle>
          <CardDescription>Dialog（RootPortal + 淡入缩放 + 滚动锁）</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className='demo-dialog-open' onClick={() => setDialogOpen(true)}>
            打开 Dialog
          </Button>
        </CardContent>
      </Card>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title='确认操作'
        description='Dialog 使用 RootPortal 挂载，带淡入缩放与退场动画。'
        className='demo-dialog'
        footer={
          <>
            <Button variant='outline' size='sm' className='demo-dialog-cancel w-full' onClick={() => setDialogOpen(false)}>
              取消
            </Button>
            <Button size='sm' className='demo-dialog-ok w-full' onClick={() => setDialogOpen(false)}>
              确定
            </Button>
          </>
        }
      />
    </View>
  )
}

export default function Components() {
  return (
    <ThemeProvider defaultTheme='frost'>
      <Content />
    </ThemeProvider>
  )
}
