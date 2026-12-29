import { useState } from 'react'
import { Text, View } from '@tarojs/components'
import { ThemeProvider } from '@pocket-ui/adapter-taro'
import { Icon } from '@pocket-ui/icons'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  AspectRatio,
  Avatar,
  Badge,
  Blockquote,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Dialog,
  Empty,
  H3,
  InlineCode,
  Kbd,
  Muted,
  P,
  Progress,
  ScrollArea,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Segmented,
  Separator,
  Skeleton,
  Switch,
  Textarea,
  ToastProvider,
  useToast,
} from '@pocket-ui/ui'

function Content() {
  const { toast } = useToast()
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
        <CardContent className='flex flex-col gap-2'>
          <Button className='demo-dialog-open' onClick={() => setDialogOpen(true)}>
            打开 Dialog
          </Button>
          <Button variant='outline' size='sm' className='demo-toast' onClick={() => toast({ title: '已保存', description: '设置已更新' })}>
            显示 Toast
          </Button>
          <Button
            variant='destructive'
            size='sm'
            className='demo-toast-error'
            onClick={() => toast({ variant: 'destructive', title: '操作失败', description: '网络异常，请重试' })}
          >
            错误 Toast
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>折叠与导航</CardTitle>
          <CardDescription>Accordion / Collapsible / Tabs / Toggle / ToggleGroup / ButtonGroup</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-3'>
          <Accordion type='single' defaultValue={['a']}>
            <AccordionItem value='a'>
              <AccordionTrigger>Accordion 标题一</AccordionTrigger>
              <AccordionContent>
                <Text className='text-sm text-muted-foreground'>手风琴内容一</Text>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value='b'>
              <AccordionTrigger>Accordion 标题二</AccordionTrigger>
              <AccordionContent>
                <Text className='text-sm text-muted-foreground'>手风琴内容二</Text>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Collapsible>
            <CollapsibleTrigger className='w-full'>
              <Text className='text-sm font-medium text-foreground'>Collapsible 展开/收起</Text>
              <Icon name='chevron-down' size={16} className='text-muted-foreground' />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <Text className='block py-2 text-sm text-muted-foreground'>Collapsible 内容</Text>
            </CollapsibleContent>
          </Collapsible>
          <Tabs defaultValue='one'>
            <TabsList>
              <TabsTrigger value='one'>标签一</TabsTrigger>
              <TabsTrigger value='two'>标签二</TabsTrigger>
              <TabsTrigger value='three'>标签三</TabsTrigger>
            </TabsList>
            <TabsContent value='one'>
              <Text className='text-sm text-muted-foreground'>标签一的内容</Text>
            </TabsContent>
            <TabsContent value='two'>
              <Text className='text-sm text-muted-foreground'>标签二的内容</Text>
            </TabsContent>
            <TabsContent value='three'>
              <Text className='text-sm text-muted-foreground'>标签三的内容</Text>
            </TabsContent>
          </Tabs>
          <View className='flex items-center gap-2'>
            <Toggle variant='outline'>
              <Icon name='star' size={16} />
              <Text className='text-sm'>Toggle</Text>
            </Toggle>
            <ToggleGroup type='single' defaultValue='left' variant='outline'>
              <ToggleGroupItem value='left'>
                <Text className='text-sm'>左</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value='center'>
                <Text className='text-sm'>中</Text>
              </ToggleGroupItem>
              <ToggleGroupItem value='right'>
                <Text className='text-sm'>右</Text>
              </ToggleGroupItem>
            </ToggleGroup>
          </View>
          <ButtonGroup>
            <Button size='sm'>确定</Button>
            <Button size='sm' variant='outline'>
              取消
            </Button>
          </ButtonGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>反馈与状态</CardTitle>
          <CardDescription>Alert / Progress / Spinner / Kbd / Empty</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-3'>
          <Alert>
            <AlertTitle>提示</AlertTitle>
            <AlertDescription>这是一条默认提示。</AlertDescription>
          </Alert>
          <Alert variant='destructive'>
            <AlertTitle>错误</AlertTitle>
            <AlertDescription>操作失败，请稍后重试。</AlertDescription>
          </Alert>
          <Progress value={40} />
          <Progress value={70} />
          <View className='flex items-center gap-3'>
            <Spinner />
            <Text className='text-sm text-muted-foreground'>加载中…</Text>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </View>
          <Empty description='没有找到相关内容' />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>容器与排版</CardTitle>
          <CardDescription>AspectRatio / Typography / Table / ScrollArea</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-3'>
          <AspectRatio ratio={16 / 9}>
            <View className='flex h-full w-full items-center justify-center rounded-md bg-muted'>
              <Text className='text-sm text-muted-foreground'>16 : 9</Text>
            </View>
          </AspectRatio>
          <H3>Typography 标题</H3>
          <P>正文段落文字示例。</P>
          <Muted>弱化说明文字。</Muted>
          <Blockquote>引用风格的说明。</Blockquote>
          <P>
            行内代码：<InlineCode>pnpm dev:h5</InlineCode>
          </P>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>名称</TableHead>
                <TableHead>状态</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>美式</TableCell>
                <TableCell>在售</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>拿铁</TableCell>
                <TableCell>在售</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <ScrollArea className='h-24 rounded-md border border-border p-2'>
            <View className='flex flex-col gap-1'>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Text key={i} className='text-sm text-muted-foreground'>
                  滚动项 {i}
                </Text>
              ))}
            </View>
          </ScrollArea>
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
      <ToastProvider>
        <Content />
      </ToastProvider>
    </ThemeProvider>
  )
}
