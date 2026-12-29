import { useState } from 'react'
import { Text, View } from '@tarojs/components'
import { Icon } from '@pocket-ui/icons'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertDialog,
  AlertTitle,
  AspectRatio,
  Avatar,
  Badge,
  Blockquote,
  BottomSheet,
  Breadcrumb,
  Button,
  Carousel,
  ButtonGroup,
  Calendar,
  Chart,
  CodeBlock,
  Combobox,
  Command,
  DatePicker,
  type DateRange,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Collapsible,
  ContextMenu,
  CollapsibleContent,
  CollapsibleTrigger,
  DataTable,
  Dialog,
  DropdownMenu,
  Empty,
  H3,
  HoverCard,
  InlineCode,
  Field,
  Input,
  InputGroup,
  InputGroupInput,
  InputOTP,
  Kbd,
  Label,
  List,
  ListItem,
  Muted,
  NativeSelect,
  P,
  Pagination,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioGroupItem,
  ScrollArea,
  Segmented,
  Select,
  Separator,
  Sidebar,
  Skeleton,
  Slider,
  Spinner,
  Switch,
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
  Textarea,
  useToast,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
} from '@pocket-ui/ui'

type DemoComponent = () => any

function ButtonDemo() {
  return (
    <View className='flex flex-col gap-2'>
      <Button>default</Button>
      <Button variant='secondary'>secondary</Button>
      <Button variant='outline'>outline</Button>
      <Button variant='ghost'>ghost</Button>
      <Button variant='destructive'>destructive</Button>
      <View className='flex items-center gap-2'>
        <Button size='sm'>sm</Button>
        <Button size='md'>md</Button>
        <Button size='lg'>lg</Button>
      </View>
      <Button disabled>disabled</Button>
    </View>
  )
}

function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button size='sm'>确定</Button>
      <Button size='sm' variant='outline'>
        取消
      </Button>
      <Button size='sm' variant='ghost'>
        更多
      </Button>
    </ButtonGroup>
  )
}

function InputDemo() {
  const [value, setValue] = useState('')
  return (
    <View className='flex flex-col gap-3'>
      <Label>昵称</Label>
      <Input placeholder='请输入昵称' onValueChange={setValue} />
      <Input placeholder='禁用态' disabled />
      <Text className='text-sm text-muted-foreground'>当前值：{value || '空'}</Text>
    </View>
  )
}

function TextareaDemo() {
  const [value, setValue] = useState('')
  return (
    <View className='flex flex-col gap-3'>
      <Label>备注</Label>
      <Textarea placeholder='请输入备注' onValueChange={setValue} />
      <Text className='text-sm text-muted-foreground'>当前值：{value || '空'}</Text>
    </View>
  )
}

function LabelDemo() {
  return (
    <View className='flex flex-col gap-2'>
      <Label>表单标签</Label>
      <Muted>Label 用于标注表单控件（text-sm font-medium）</Muted>
    </View>
  )
}

function SwitchDemo() {
  const [on, setOn] = useState(false)
  return (
    <View className='flex items-center justify-between'>
      <Text className='text-sm text-foreground'>接收通知：{on ? '开' : '关'}</Text>
      <Switch onCheckedChange={setOn} />
    </View>
  )
}

function CheckboxDemo() {
  const [checked, setChecked] = useState(false)
  return (
    <Checkbox onCheckedChange={setChecked}>
      记住我（{checked ? '已选' : '未选'}）
    </Checkbox>
  )
}

function RadioGroupDemo() {
  const [value, setValue] = useState('a')
  return (
    <View className='flex flex-col gap-1'>
      <RadioGroup value={value} onValueChange={setValue}>
        <RadioGroupItem value='a'>选项 A</RadioGroupItem>
        <RadioGroupItem value='b'>选项 B</RadioGroupItem>
        <RadioGroupItem value='c'>选项 C</RadioGroupItem>
      </RadioGroup>
      <Text className='text-sm text-muted-foreground'>当前：{value}</Text>
    </View>
  )
}

function CalendarDemo() {
  const [single, setSingle] = useState('2026-12-29')
  const [range, setRange] = useState<DateRange>({ from: '2026-12-10', to: '2026-12-14' })
  return (
    <View className='flex flex-col gap-6'>
      <View>
        <View className='mb-2 flex items-center justify-between'>
          <Text className='text-sm font-medium text-foreground'>单选</Text>
          <Text className='text-xs text-muted-foreground'>当前：{single || '-'}</Text>
        </View>
        <Calendar mode='single' value={single} onValueChange={setSingle} disabledDate={(iso) => iso < '2026-12-01'} />
      </View>
      <View>
        <View className='mb-2 flex items-center justify-between'>
          <Text className='text-sm font-medium text-foreground'>区间</Text>
          <Text className='text-xs text-muted-foreground'>
            当前：{range.from || '-'} ~ {range.to || '-'}
          </Text>
        </View>
        <Calendar mode='range' value={range} onValueChange={setRange} />
      </View>
    </View>
  )
}

function DatePickerDemo() {
  const [single, setSingle] = useState('')
  const [range, setRange] = useState<DateRange>({})
  return (
    <View className='flex flex-col gap-4'>
      <View>
        <Label className='mb-2'>单选日期</Label>
        <DatePicker className='demo-datepicker-trigger' value={single} onValueChange={setSingle} />
      </View>
      <View>
        <Label className='mb-2'>日期区间</Label>
        <DatePicker mode='range' value={range} onValueChange={setRange} title='选择日期区间' />
      </View>
    </View>
  )
}

function SelectDemo() {
  const [value, setValue] = useState('m')
  return (
    <View className='flex flex-col gap-3'>
      <Select
        className='demo-select-trigger'
        value={value}
        onValueChange={setValue}
        options={[
          { label: '美式', value: 'm', description: '¥18' },
          { label: '拿铁', value: 'l', description: '¥24' },
          { label: '生椰拿铁', value: 'c', description: '¥28' },
          { label: '售罄项', value: 'x', disabled: true },
        ]}
      />
      <Text className='text-sm text-muted-foreground'>当前：{value}</Text>
    </View>
  )
}

function NativeSelectDemo() {
  const [value, setValue] = useState('m')
  return (
    <View className='flex flex-col gap-3'>
      <NativeSelect
        value={value}
        onValueChange={setValue}
        options={[
          { label: '美式', value: 'm' },
          { label: '拿铁', value: 'l' },
          { label: '生椰拿铁', value: 'c' },
        ]}
      />
      <Text className='text-sm text-muted-foreground'>当前：{value}</Text>
    </View>
  )
}

function FieldDemo() {
  return (
    <View className='flex flex-col gap-4'>
      <Field label='昵称' description='用于展示在个人主页' required>
        <Input placeholder='请输入昵称' />
      </Field>
      <Field label='手机号' error='手机号格式不正确'>
        <Input placeholder='请输入手机号' />
      </Field>
    </View>
  )
}

function InputOTPDemo() {
  const [value, setValue] = useState('')
  return (
    <View className='flex flex-col gap-3'>
      <InputOTP value={value} onValueChange={setValue} />
      <Text className='text-sm text-muted-foreground'>当前：{value || '空'}</Text>
    </View>
  )
}

function InputGroupDemo() {
  return (
    <View className='flex flex-col gap-3'>
      <InputGroup icon='search'>
        <InputGroupInput placeholder='搜索商品' />
      </InputGroup>
      <InputGroup prefix={<Text className='text-sm text-muted-foreground'>¥</Text>} suffix={<Text className='text-sm text-muted-foreground'>元</Text>}>
        <InputGroupInput type='digit' placeholder='金额' />
      </InputGroup>
    </View>
  )
}

function SliderDemo() {
  const [value, setValue] = useState(40)
  return (
    <View className='flex flex-col gap-3'>
      <Slider value={value} onValueChange={setValue} />
      <Slider defaultValue={70} disabled />
      <Text className='text-sm text-muted-foreground'>当前：{value}</Text>
    </View>
  )
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger>
        <Button variant='outline' className='demo-popover-trigger'>
          打开 Popover
        </Button>
      </PopoverTrigger>
      <PopoverContent align='center'>
        <Text className='block text-sm font-medium text-popover-foreground'>Popover 内容</Text>
        <Text className='mt-1 block text-xs text-muted-foreground'>点空白处关闭；自动锚定在触发器下方/上方。</Text>
      </PopoverContent>
    </Popover>
  )
}

function TooltipDemo() {
  return (
    <View className='flex items-center gap-4'>
      <Tooltip content='长按显示提示文案' className='demo-tooltip-target'>
        <View className='flex h-11 items-center rounded-md border border-input px-3'>
          <Text className='text-sm text-foreground'>长按我看提示</Text>
        </View>
      </Tooltip>
      <Tooltip content='另一条提示'>
        <Icon name='circle-question-mark' size={20} className='text-muted-foreground' />
      </Tooltip>
    </View>
  )
}

function DropdownMenuDemo() {
  const [last, setLast] = useState('-')
  return (
    <View className='flex flex-col gap-3'>
      <DropdownMenu
        items={[
          { label: '编辑', value: 'edit', icon: 'pencil' },
          { label: '复制', value: 'copy', icon: 'copy' },
          { label: '删除', value: 'delete', destructive: true, separatorBefore: true },
        ]}
        onSelect={setLast}
      >
        <Button variant='outline' className='demo-dropdown-trigger'>
          更多操作
        </Button>
      </DropdownMenu>
      <Text className='text-sm text-muted-foreground'>上次选择：{last}</Text>
    </View>
  )
}

function BreadcrumbDemo() {
  const [last, setLast] = useState('-')
  return (
    <View className='flex flex-col gap-2'>
      <Breadcrumb
        items={[
          { label: '首页', onClick: () => setLast('首页') },
          { label: '组件', onClick: () => setLast('组件') },
          { label: 'Breadcrumb', onClick: () => setLast('Breadcrumb') },
          { label: '当前页面' },
        ]}
      />
      <Text className='text-sm text-muted-foreground'>上次点击：{last}</Text>
    </View>
  )
}

function PaginationDemo() {
  const [page, setPage] = useState(3)
  const [page2, setPage2] = useState(1)
  return (
    <View className='flex flex-col gap-4'>
      <Pagination page={page} pageCount={10} onPageChange={setPage} />
      <Text className='text-center text-sm text-muted-foreground'>当前页：{page} / 10</Text>
      <Pagination page={page2} pageCount={4} onPageChange={setPage2} />
    </View>
  )
}

function CarouselDemo() {
  const [idx, setIdx] = useState(0)
  return (
    <View className='flex flex-col gap-2'>
      <Carousel
        onIndexChange={setIdx}
        items={[
          <View key='1' className='flex h-full w-full items-center justify-center bg-primary'>
            <Text className='text-lg font-semibold text-primary-foreground'>Slide 1</Text>
          </View>,
          <View key='2' className='flex h-full w-full items-center justify-center bg-accent'>
            <Text className='text-lg font-semibold text-accent-foreground'>Slide 2</Text>
          </View>,
          <View key='3' className='flex h-full w-full items-center justify-center bg-muted'>
            <Text className='text-lg font-semibold text-foreground'>Slide 3</Text>
          </View>,
        ]}
      />
      <Text className='text-center text-sm text-muted-foreground'>当前：{idx + 1} / 3</Text>
    </View>
  )
}

function CommandDemo() {
  const [last, setLast] = useState('-')
  return (
    <View className='flex flex-col gap-3'>
      <Command
        onSelect={(v) => setLast(v)}
        items={[
          { value: 'new-order', label: '新建订单', icon: 'plus', group: '推荐', shortcut: '⌘N' },
          { value: 'search-goods', label: '搜索商品', icon: 'search', group: '推荐', shortcut: '/' },
          { value: 'theme', label: '切换主题', icon: 'sun', group: '设置', keywords: 'theme dark light' },
          { value: 'settings', label: '打开设置', icon: 'settings', group: '设置', shortcut: '⌘,' },
          { value: 'locked', label: '不可用命令', icon: 'lock', group: '设置', disabled: true },
        ]}
      />
      <Text className='text-sm text-muted-foreground'>上次执行：{last}</Text>
    </View>
  )
}

function ComboboxDemo() {
  const [value, setValue] = useState('latte')
  const options = [
    { label: '美式', value: 'americano', description: '¥18' },
    { label: '拿铁', value: 'latte', description: '¥24' },
    { label: '生椰拿铁', value: 'coconut-latte', description: '¥28' },
    { label: '摩卡', value: 'mocha', description: '¥26' },
    { label: '冷萃', value: 'cold-brew', description: '¥22', disabled: true },
  ]
  return (
    <View className='flex flex-col gap-3'>
      <Combobox options={options} value={value} onValueChange={setValue} placeholder='搜索饮品…' />
      <Text className='text-sm text-muted-foreground'>当前：{value}</Text>
    </View>
  )
}

function SidebarDemo() {
  const [value, setValue] = useState('home')
  return (
    <View className='flex flex-col gap-3'>
      <Sidebar
        value={value}
        onValueChange={setValue}
        items={[
          { label: '首页', value: 'home', icon: 'house' },
          { label: '订单', value: 'orders', icon: 'shopping-cart', badge: '3' },
          { label: '会员', value: 'members', icon: 'user' },
          { label: '设置', value: 'settings', icon: 'settings' },
        ]}
      />
      <Text className='text-sm text-muted-foreground'>当前导航：{value}</Text>
    </View>
  )
}

function HoverCardDemo() {
  return (
    <HoverCard
      className='inline-flex'
      content={
        <View className='flex items-center gap-3'>
          <Avatar fallback='张' />
          <View className='flex flex-col'>
            <Text className='text-sm font-medium text-popover-foreground'>张小丘</Text>
            <Text className='text-xs text-muted-foreground'>pocket-ui 作者 · 咖啡店店主</Text>
          </View>
        </View>
      }
    >
      <Text className='text-sm font-medium text-primary'>点我查看用户卡片</Text>
    </HoverCard>
  )
}

function CodeBlockDemo() {
  return (
    <CodeBlock
      title='安装组件'
      language='bash'
      showLineNumbers
      code={`pnpm add @pocket-ui/ui

// 在页面 usingComponents 注册
<pocket-sheet>
  <Button>确定</Button>
</pocket-sheet>`}
    />
  )
}

function ChartDemo() {
  const [bar] = useState([
    { label: '周一', value: 32 },
    { label: '周二', value: 45 },
    { label: '周三', value: 38 },
    { label: '周四', value: 52 },
    { label: '周五', value: 61 },
    { label: '周六', value: 78 },
    { label: '周日', value: 66 },
  ])
  const [line] = useState([
    { label: '1月', value: 12 },
    { label: '2月', value: 18 },
    { label: '3月', value: 15 },
    { label: '4月', value: 24 },
    { label: '5月', value: 31 },
    { label: '6月', value: 28 },
  ])
  return (
    <View className='flex flex-col gap-6'>
      <View>
        <Text className='mb-2 block text-sm font-medium text-foreground'>周销量（柱状）</Text>
        <Chart type='bar' data={bar} />
      </View>
      <View>
        <Text className='mb-2 block text-sm font-medium text-foreground'>月访问（折线）</Text>
        <Chart type='line' data={line} color='#16a34a' />
      </View>
    </View>
  )
}

function DataTableDemo() {
  const data = [
    { name: '美式', price: 18, stock: 120, status: '在售' },
    { name: '拿铁', price: 24, stock: 6, status: '紧张' },
    { name: '生椰拿铁', price: 28, stock: 0, status: '售罄' },
    { name: '摩卡', price: 26, stock: 40, status: '在售' },
  ]
  const columns = [
    { key: 'name' as const, title: '商品', primary: true },
    { key: 'price' as const, title: '价格', sortable: true, render: (row: any) => <Text className='text-xs text-card-foreground'>¥{row.price}</Text> },
    { key: 'stock' as const, title: '库存', sortable: true },
    { key: 'status' as const, title: '状态' },
  ]
  return <DataTable columns={columns} data={data} searchPlaceholder='搜索商品…' />
}

function SegmentedDemo() {
  const [value, setValue] = useState('day')
  return (
    <View className='flex flex-col gap-3'>
      <Segmented
        options={[
          { label: '日', value: 'day' },
          { label: '周', value: 'week' },
          { label: '月', value: 'month' },
        ]}
        value={value}
        onValueChange={setValue}
      />
      <Text className='text-sm text-muted-foreground'>当前：{value}</Text>
      <View>
        <Segmented
          options={[
            { label: '今日', value: 'today' },
            { label: '本周', value: 'week' },
          ]}
        />
      </View>
    </View>
  )
}

function ContextMenuDemo() {
  const [last, setLast] = useState('-')
  return (
    <View className='flex flex-col gap-3'>
      <ContextMenu
        className='demo-ctx-target'
        items={[
          { label: '复制', value: 'copy', icon: 'copy' },
          { label: '收藏', value: 'star', icon: 'star' },
          { label: '分享', value: 'share', icon: 'share' },
          { label: '删除', value: 'delete', destructive: true, separatorBefore: true },
          { label: '不可用项', value: 'disabled', disabled: true },
        ]}
        onSelect={setLast}
      >
        <View className='flex h-24 items-center justify-center rounded-lg border border-dashed border-border bg-muted'>
          <Text className='text-sm text-muted-foreground'>长按此区域打开 Context Menu</Text>
        </View>
      </ContextMenu>
      <ContextMenu
        items={[
          { label: '编辑', value: 'edit', icon: 'pencil' },
          { label: '复制', value: 'copy', icon: 'copy' },
          { label: '删除', value: 'delete', destructive: true, separatorBefore: true },
        ]}
        trigger='click'
        onSelect={setLast}
      >
        <View className='flex min-h-14 items-center justify-between rounded-lg border border-border bg-card px-4'>
          <Text className='text-sm text-foreground'>点击右侧 ⋯ 弹出菜单</Text>
          <View className='flex h-11 w-11 items-center justify-center'>
            <Icon name='ellipsis' size={20} className='text-muted-foreground' />
          </View>
        </View>
      </ContextMenu>
      <Text className='text-sm text-muted-foreground'>上次选择：{last}</Text>
    </View>
  )
}

function DialogDemo() {
  const [open, setOpen] = useState(false)
  return (
    <View>
      <Button className='demo-dialog-open' onClick={() => setOpen(true)}>
        打开 Dialog
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title='确认操作'
        description='Dialog 使用 RootPortal 挂载，带淡入缩放与退场动画。'
        footer={
          <>
            <Button variant='outline' size='sm' className='w-full' onClick={() => setOpen(false)}>
              取消
            </Button>
            <Button size='sm' className='w-full' onClick={() => setOpen(false)}>
              确定
            </Button>
          </>
        }
      />
    </View>
  )
}

function AlertDialogDemo() {
  const [open, setOpen] = useState(false)
  return (
    <View>
      <Button variant='destructive' className='demo-alert-dialog-open' onClick={() => setOpen(true)}>
        删除数据
      </Button>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        title='确认删除？'
        description='删除后将无法恢复，请谨慎操作。'
        actions={
          <>
            <Button variant='destructive' size='sm' className='w-full' onClick={() => setOpen(false)}>
              删除
            </Button>
            <Button variant='outline' size='sm' className='w-full' onClick={() => setOpen(false)}>
              取消
            </Button>
          </>
        }
      />
    </View>
  )
}

function BottomSheetDemo() {
  const [open, setOpen] = useState(false)
  return (
    <View>
      <Button className='demo-bottom-sheet-open' onClick={() => setOpen(true)}>
        打开 BottomSheet
      </Button>
      <BottomSheet open={open} onOpenChange={setOpen} title='底部弹层（WXS 拖拽）'>
        <Text className='mt-1 block text-sm text-muted-foreground'>下拉把手关闭，或点遮罩关闭</Text>
        <Button className='mt-3' size='sm' variant='outline' onClick={() => setOpen(false)}>
          关闭
        </Button>
      </BottomSheet>
    </View>
  )
}

function ToastDemo() {
  const { toast } = useToast()
  return (
    <View className='flex flex-col gap-2'>
      <Button className='demo-toast' onClick={() => toast({ title: '已保存', description: '设置已更新' })}>
        显示 Toast
      </Button>
      <Button
        variant='destructive'
        className='demo-toast-error'
        onClick={() => toast({ variant: 'destructive', title: '操作失败', description: '网络异常，请重试' })}
      >
        错误 Toast
      </Button>
    </View>
  )
}

function BadgeDemo() {
  return (
    <View className='flex flex-wrap items-center gap-2'>
      <Badge>default</Badge>
      <Badge variant='secondary'>secondary</Badge>
      <Badge variant='outline'>outline</Badge>
      <Badge variant='destructive'>destructive</Badge>
    </View>
  )
}

function SkeletonDemo() {
  return (
    <View className='flex flex-col gap-3'>
      <View className='flex items-center gap-3'>
        <Skeleton className='h-11 w-11 rounded-full' />
        <View className='flex flex-col gap-2'>
          <Skeleton className='h-4 w-32' />
          <Skeleton className='h-3 w-24' />
        </View>
      </View>
      <Skeleton className='h-4 w-full' />
    </View>
  )
}

function AvatarDemo() {
  return (
    <View className='flex items-center gap-3'>
      <Avatar fallback='A' />
      <Avatar fallback='张' />
      <Avatar fallback='M' className='h-14 w-14' />
    </View>
  )
}

function SeparatorDemo() {
  return (
    <View className='flex flex-col gap-2'>
      <Text className='text-sm text-foreground'>上方内容</Text>
      <Separator />
      <Text className='text-sm text-foreground'>下方内容</Text>
    </View>
  )
}

function ListDemo() {
  const [last, setLast] = useState('-')
  const [sw, setSw] = useState(true)
  const [chk, setChk] = useState(false)
  return (
    <View className='flex flex-col gap-3'>
      <List>
        <ListItem title='账户资料' description='跳转行：onClick + 箭头' showArrow onClick={() => setLast('账户资料')} />
        <ListItem title='纯文本右侧' extra='v1.0.0' />
        <ListItem title='右侧 Button' description='操作型行' right={<Button size='sm' variant='outline'>管理</Button>} />
        <ListItem title='右侧 Switch' description='非跳转项' right={<Switch checked={sw} onCheckedChange={setSw} />} />
        <ListItem title='右侧 Checkbox' right={<Checkbox checked={chk} onCheckedChange={setChk} />} />
        <ListItem
          title='右侧 ContextMenu（三个点）'
          right={
            <ContextMenu
              trigger='click'
              items={[
                { label: '编辑', value: 'edit', icon: 'pencil' },
                { label: '删除', value: 'delete', destructive: true },
              ]}
              onSelect={setLast}
            >
              <View className='flex h-11 w-11 items-center justify-center'>
                <Icon name='ellipsis' size={18} className='text-muted-foreground' />
              </View>
            </ContextMenu>
          }
        />
        <ListItem title='左侧 Checkbox' leading={<Checkbox checked={chk} onCheckedChange={setChk} />} description='leading slot' />
        <ListItem title='不可用项' description='展示禁用态' disabled />
      </List>
      <Text className='text-sm text-muted-foreground'>上次操作：{last}（开关 {sw ? '开' : '关'} / 勾选 {chk ? '是' : '否'}）</Text>
    </View>
  )
}

function CardDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>卡片标题</CardTitle>
        <CardDescription>卡片描述文字</CardDescription>
      </CardHeader>
      <CardContent>
        <Text className='text-sm text-foreground'>卡片内容区域。</Text>
      </CardContent>
      <CardFooter>
        <Button size='sm'>操作</Button>
      </CardFooter>
    </Card>
  )
}

function IconsDemo() {
  return (
    <View className='flex flex-col gap-3'>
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
    </View>
  )
}

function AccordionDemo() {
  return (
    <Accordion type='single' defaultValue={['a']}>
      <AccordionItem value='a'>
        <AccordionTrigger>Accordion 标题一</AccordionTrigger>
        <AccordionContent>
          <Text className='text-sm text-muted-foreground'>手风琴内容一（滑动展开/收起）</Text>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value='b'>
        <AccordionTrigger className='demo-acc-b'>Accordion 标题二</AccordionTrigger>
        <AccordionContent>
          <Text className='text-sm text-muted-foreground'>手风琴内容二</Text>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function CollapsibleDemo() {
  return (
    <Collapsible>
      <CollapsibleTrigger className='w-full'>
        <Text className='text-sm font-medium text-foreground'>Collapsible 展开/收起</Text>
        <Icon name='chevron-down' size={16} className='text-muted-foreground' />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <Text className='block py-2 text-sm text-muted-foreground'>Collapsible 内容</Text>
      </CollapsibleContent>
    </Collapsible>
  )
}

function TabsDemo() {
  return (
    <View className='flex flex-col gap-6'>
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
      <Tabs defaultValue='one' variant='pill'>
        <TabsList>
          <TabsTrigger value='one'>标签一</TabsTrigger>
          <TabsTrigger value='two'>标签二</TabsTrigger>
        </TabsList>
        <TabsContent value='one'>
          <Text className='text-sm text-muted-foreground'>pill 形态内容一</Text>
        </TabsContent>
        <TabsContent value='two'>
          <Text className='text-sm text-muted-foreground'>pill 形态内容二</Text>
        </TabsContent>
      </Tabs>
    </View>
  )
}

function ToggleDemo() {
  const [pressed, setPressed] = useState(false)
  return (
    <Toggle variant='outline' pressed={pressed} onPressedChange={setPressed}>
      <Icon name='star' size={16} />
      <Text className='text-sm'>{pressed ? '已收藏' : '收藏'}</Text>
    </Toggle>
  )
}

function ToggleGroupDemo() {
  const [single, setSingle] = useState('left')
  return (
    <View className='flex flex-col gap-3'>
      <ToggleGroup type='single' value={single} onValueChange={setSingle} variant='outline'>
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
      <Text className='text-sm text-muted-foreground'>当前：{single}</Text>
    </View>
  )
}

function AlertDemo() {
  return (
    <View className='flex flex-col gap-3'>
      <Alert>
        <AlertTitle>提示</AlertTitle>
        <AlertDescription>这是一条默认提示。</AlertDescription>
      </Alert>
      <Alert variant='destructive'>
        <AlertTitle>错误</AlertTitle>
        <AlertDescription>操作失败，请稍后重试。</AlertDescription>
      </Alert>
    </View>
  )
}

function ProgressDemo() {
  return (
    <View className='flex flex-col gap-3'>
      <Progress value={40} />
      <Progress value={70} />
      <Progress value={100} />
    </View>
  )
}

function SpinnerDemo() {
  return (
    <View className='flex items-center gap-3'>
      <Spinner />
      <Spinner size={28} />
      <Text className='text-sm text-muted-foreground'>加载中…</Text>
    </View>
  )
}

function KbdDemo() {
  return (
    <View className='flex items-center gap-2'>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
      <Text className='text-sm text-muted-foreground'>用于展示快捷键</Text>
    </View>
  )
}

function EmptyDemo() {
  return <Empty description='没有找到相关内容' />
}

function AspectRatioDemo() {
  return (
    <AspectRatio ratio={16 / 9}>
      <View className='flex h-full w-full items-center justify-center rounded-md bg-muted'>
        <Text className='text-sm text-muted-foreground'>16 : 9</Text>
      </View>
    </AspectRatio>
  )
}

function TypographyDemo() {
  return (
    <View className='flex flex-col gap-2'>
      <H3>Typography 标题</H3>
      <P>正文段落文字示例。</P>
      <Muted>弱化说明文字。</Muted>
      <Blockquote>引用风格的说明。</Blockquote>
      <P>
        行内代码：<InlineCode>pnpm dev:h5</InlineCode>
      </P>
    </View>
  )
}

function TableDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>名称</TableHead>
          <TableHead>价格</TableHead>
          <TableHead>状态</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>美式</TableCell>
          <TableCell>¥18</TableCell>
          <TableCell>在售</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>拿铁</TableCell>
          <TableCell>¥24</TableCell>
          <TableCell>在售</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

function ScrollAreaDemo() {
  return (
    <ScrollArea className='h-40 rounded-md border border-border p-2'>
      <View className='flex flex-col gap-2'>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <Text key={i} className='text-sm text-muted-foreground'>
            滚动项 {i}
          </Text>
        ))}
      </View>
    </ScrollArea>
  )
}

function SheetDemo() {
  const [open, setOpen] = useState(false)
  return (
    <View className='flex flex-col gap-2'>
      <Muted>Sheet / Drawer 在移动端由 BottomSheet 承担（别名导出）。</Muted>
      <Button onClick={() => setOpen(true)}>打开 Sheet</Button>
      <BottomSheet open={open} onOpenChange={setOpen} title='Sheet（BottomSheet 别名）'>
        <Text className='text-sm text-muted-foreground'>Sheet 内容</Text>
      </BottomSheet>
    </View>
  )
}

export type DemoCategory = '表单' | '展示' | '弹层' | '折叠与导航' | '反馈与状态' | '容器与排版' | '图标'

export interface DemoEntry {
  title: string
  description: string
  category: DemoCategory
  Demo: DemoComponent
}

export const DEMOS: Record<string, DemoEntry> = {
  button: { title: 'Button', description: '按钮：cva variants × sizes，按压反馈，88rpx 触控目标', category: '表单', Demo: ButtonDemo },
  'button-group': { title: 'Button Group', description: '按钮组（触屏形态：横向 gap）', category: '表单', Demo: ButtonGroupDemo },
  input: { title: 'Input', description: '输入框：受控/非受控统一', category: '表单', Demo: InputDemo },
  textarea: { title: 'Textarea', description: '多行文本输入', category: '表单', Demo: TextareaDemo },
  label: { title: 'Label', description: '表单标签', category: '表单', Demo: LabelDemo },
  switch: { title: 'Switch', description: '开关：受控/非受控统一', category: '表单', Demo: SwitchDemo },
  checkbox: { title: 'Checkbox', description: '复选框（lucide check 图标）', category: '表单', Demo: CheckboxDemo },
  'radio-group': { title: 'Radio Group', description: '单选组（context 受控）', category: '表单', Demo: RadioGroupDemo },
  calendar: { title: 'Calendar', description: '日历：单选 / 区间拖选（tap）/ 禁用日，44px 触控格', category: '表单', Demo: CalendarDemo },
  'date-picker': { title: 'Date Picker', description: '触发器 + BottomSheet 内 Calendar', category: '表单', Demo: DatePickerDemo },
  select: { title: 'Select', description: '选择器：触发器 + BottomSheet 选择浮层（选中对勾/禁用项）', category: '表单', Demo: SelectDemo },
  'native-select': { title: 'Native Select', description: 'Taro Picker 原生滚轮选择器封装', category: '表单', Demo: NativeSelectDemo },
  field: { title: 'Field', description: 'Label + 控件 + 描述/错误（Form 地基）', category: '表单', Demo: FieldDemo },
  'input-otp': { title: 'Input OTP', description: '验证码输入（6 格）', category: '表单', Demo: InputOTPDemo },
  'input-group': { title: 'Input Group', description: '输入框组：图标/前后缀 addon', category: '表单', Demo: InputGroupDemo },
  slider: { title: 'Slider', description: '滑块（触摸拖拽）', category: '表单', Demo: SliderDemo },
  segmented: { title: 'Segmented', description: '分段控制：flex-1 等分 + 滑动指示块', category: '表单', Demo: SegmentedDemo },
  'context-menu': { title: 'Context Menu', description: '长按 / 点击三个点触发底部浮层菜单（危险项/禁用项/分隔线）', category: '弹层', Demo: ContextMenuDemo },
  dialog: { title: 'Dialog', description: 'Dialog：RootPortal + 淡入缩放 + 滚动锁，footer 纵向堆叠', category: '弹层', Demo: DialogDemo },
  'alert-dialog': { title: 'Alert Dialog', description: '需要用户响应的打断式弹窗（操作区纵向通栏）', category: '弹层', Demo: AlertDialogDemo },
  'bottom-sheet': { title: 'BottomSheet', description: '底部弹层：RootPortal + 原生 pocket-sheet（WXS 拖拽）+ 进出场动效', category: '弹层', Demo: BottomSheetDemo },
  sheet: { title: 'Sheet / Drawer', description: 'Sheet / Drawer（移动端由 BottomSheet 承担）', category: '弹层', Demo: SheetDemo },
  popover: { title: 'Popover', description: '点触发器 → 锚定浮层（自动上下避让）', category: '弹层', Demo: PopoverDemo },
  tooltip: { title: 'Tooltip', description: '长按显示提示气泡，自动隐藏', category: '弹层', Demo: TooltipDemo },
  command: { title: 'Command', description: '命令面板：搜索过滤 + 分组 + 快捷键提示', category: '弹层', Demo: CommandDemo },
  combobox: { title: 'Combobox', description: '输入框 + 可搜索下拉列表（输入过滤/回填）', category: '表单', Demo: ComboboxDemo },
  sidebar: { title: 'Sidebar', description: '移动端抽屉导航（触发器 + BottomSheet 菜单）', category: '折叠与导航', Demo: SidebarDemo },
  'hover-card': { title: 'Hover Card', description: '点按触发卡片浮层（移动端替代 hover）', category: '弹层', Demo: HoverCardDemo },
  'code-block': { title: 'Code Block', description: '等宽代码块 + 行号 + 复制按钮', category: '容器与排版', Demo: CodeBlockDemo },
  chart: { title: 'Chart', description: '轻量 Canvas 2D 图表（柱状/折线）', category: '展示', Demo: ChartDemo },
  'data-table': { title: 'Data Table', description: '移动端数据列表：搜索 + 排序 + 卡片行', category: '展示', Demo: DataTableDemo },
  'dropdown-menu': { title: 'Dropdown Menu', description: '点击触发器 → 底部菜单（复用 ContextMenu 浮层）', category: '弹层', Demo: DropdownMenuDemo },
  toast: { title: 'Toast', description: 'Toast 队列（并发/替换/自动消失 + 底部上滑动效）', category: '弹层', Demo: ToastDemo },
  badge: { title: 'Badge', description: '徽标：cva 4 variants', category: '展示', Demo: BadgeDemo },
  skeleton: { title: 'Skeleton', description: '骨架屏占位', category: '展示', Demo: SkeletonDemo },
  avatar: { title: 'Avatar', description: '头像（图/回退字）', category: '展示', Demo: AvatarDemo },
  separator: { title: 'Separator', description: '分隔线（横/纵）', category: '展示', Demo: SeparatorDemo },
  list: { title: 'List', description: '列表与列表项：跳转行 / 右侧 slot（ctx menu、btn、switch、checkbox、纯文本）', category: '展示', Demo: ListDemo },
  card: { title: 'Card', description: '卡片家族：Header/Title/Description/Content/Footer', category: '展示', Demo: CardDemo },
  accordion: { title: 'Accordion', description: '手风琴（single/multiple），滑动展开收起', category: '折叠与导航', Demo: AccordionDemo },
  collapsible: { title: 'Collapsible', description: '无头状态来自 primitives/CollapsibleState，滑动展开收起', category: '折叠与导航', Demo: CollapsibleDemo },
  tabs: { title: 'Tabs', description: '默认 line 形态（滑动下划线），可切 pill', category: '折叠与导航', Demo: TabsDemo },
  toggle: { title: 'Toggle', description: '双态按钮', category: '折叠与导航', Demo: ToggleDemo },
  'toggle-group': { title: 'Toggle Group', description: '双态按钮组（single/multiple）', category: '折叠与导航', Demo: ToggleGroupDemo },
  alert: { title: 'Alert', description: '提示条：default / destructive', category: '反馈与状态', Demo: AlertDemo },
  progress: { title: 'Progress', description: '进度条 0-100', category: '反馈与状态', Demo: ProgressDemo },
  spinner: { title: 'Spinner', description: '加载指示（lucide loader-circle）', category: '反馈与状态', Demo: SpinnerDemo },
  kbd: { title: 'Kbd', description: '键盘按键展示', category: '反馈与状态', Demo: KbdDemo },
  empty: { title: 'Empty', description: '空状态（图标 + 标题 + 描述）', category: '反馈与状态', Demo: EmptyDemo },
  'aspect-ratio': { title: 'Aspect Ratio', description: '固定比例容器', category: '容器与排版', Demo: AspectRatioDemo },
  typography: { title: 'Typography', description: 'H1-H4 / P / Muted / Blockquote / InlineCode', category: '容器与排版', Demo: TypographyDemo },
  table: { title: 'Table', description: '轻量表格', category: '容器与排版', Demo: TableDemo },
  breadcrumb: { title: 'Breadcrumb', description: '面包屑路径（横向可滚动，末级不可点）', category: '容器与排版', Demo: BreadcrumbDemo },
  pagination: { title: 'Pagination', description: '分页（省略号页码，44px 触控按钮）', category: '折叠与导航', Demo: PaginationDemo },
  carousel: { title: 'Carousel', description: '轮播（Taro Swiper 手势滑动 + 自绘指示点）', category: '展示', Demo: CarouselDemo },
  'scroll-area': { title: 'Scroll Area', description: '滚动区域（Taro ScrollView 封装）', category: '容器与排版', Demo: ScrollAreaDemo },
  icons: { title: 'Icons（lucide）', description: 'lucide 图标：SVG mask + currentColor', category: '图标', Demo: IconsDemo },
}

export const DEMO_CATEGORIES: DemoCategory[] = ['表单', '弹层', '展示', '折叠与导航', '反馈与状态', '容器与排版', '图标']
