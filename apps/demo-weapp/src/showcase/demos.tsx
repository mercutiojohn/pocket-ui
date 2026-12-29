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
  Attachment,
  Badge,
  Blockquote,
  Bubble,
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
  Marker,
  Message,
  MessageScroller,
  List,
  ListItem,
  Muted,
  NativeSelect,
  NumberKeyboard,
  P,
  Pagination,
  Popover,
  Questionnaire,
  PopoverContent,
  PopoverTrigger,
  Progress,
  RadioGroup,
  RadioGroupItem,
  ScrollArea,
  Segmented,
  Select,
  Separator,
  SideSheet,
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
  WheelPicker,
  WheelPickerSheet,
  Trace,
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
  const [numpadValue, setNumpadValue] = useState('')
  const [done, setDone] = useState('-')
  return (
    <View className='flex flex-col gap-5'>
      <View className='flex flex-col gap-2'>
        <Text className='text-sm font-medium text-foreground'>系统键盘（native）</Text>
        <InputOTP value={value} onValueChange={setValue} />
        <Text className='text-sm text-muted-foreground'>当前：{value || '空'}</Text>
      </View>
      <View className='flex flex-col gap-2'>
        <Text className='text-sm font-medium text-foreground'>numpad（自定义数字键盘）</Text>
        <InputOTP numpad value={numpadValue} onValueChange={setNumpadValue} onComplete={setDone} />
        <Text className='text-sm text-muted-foreground'>
          当前：{numpadValue || '空'} · 完成回调：{done}
        </Text>
      </View>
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
      <DropdownMenu
        placement='anchor'
        items={[
          { label: '编辑', value: 'edit', icon: 'pencil' },
          { label: '复制', value: 'copy', icon: 'copy' },
        ]}
        onSelect={setLast}
      >
        <Button variant='outline' className='demo-dropdown-anchor-trigger'>
          更多操作（贴元素）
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
      <Combobox className='demo-combobox-trigger' options={options} value={value} onValueChange={setValue} placeholder='搜索饮品…' />
      <Text className='text-sm text-muted-foreground'>当前：{value}</Text>
    </View>
  )
}

function SidebarDemo() {
  const [value, setValue] = useState('home')
  const [filter, setFilter] = useState('all')
  return (
    <View className='flex flex-col gap-3'>
      <View className='flex items-center gap-4'>
        <View className='flex flex-col items-center gap-1'>
          <Sidebar
            className='demo-sidebar-left'
            value={value}
            onValueChange={setValue}
            items={[
              { label: '首页', value: 'home', icon: 'house' },
              { label: '订单', value: 'orders', icon: 'shopping-cart', badge: '3' },
              { label: '会员', value: 'members', icon: 'user' },
              { label: '设置', value: 'settings', icon: 'settings' },
            ]}
          />
          <Text className='text-xs text-muted-foreground'>左侧抽屉</Text>
        </View>
        <View className='flex flex-col items-center gap-1'>
          <Sidebar
            className='demo-sidebar-right'
            side='right'
            title='筛选'
            value={filter}
            onValueChange={setFilter}
            items={[
              { label: '全部', value: 'all', icon: 'funnel' },
              { label: '待制作', value: 'making', icon: 'clock' },
              { label: '待取餐', value: 'ready', icon: 'bell' },
            ]}
          />
          <Text className='text-xs text-muted-foreground'>右侧抽屉</Text>
        </View>
      </View>
      <Text className='text-sm text-muted-foreground'>
        当前导航：{value} · 当前筛选：{filter}
      </Text>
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
  const [week] = useState([
    { label: '周一', value: 32 },
    { label: '周二', value: 45 },
    { label: '周三', value: 38 },
    { label: '周四', value: 52 },
    { label: '周五', value: 61 },
    { label: '周六', value: 78 },
    { label: '周日', value: 66 },
  ])
  const [sales] = useState([
    { label: '1月', 线上: 120, 门店: 86 },
    { label: '2月', 线上: 148, 门店: 92 },
    { label: '3月', 线上: 131, 门店: 104 },
    { label: '4月', 线上: 176, 门店: 98 },
    { label: '5月', 线上: 205, 门店: 112 },
  ])
  const [traffic] = useState([
    { label: '1月', 访问: 12, 下单: 4 },
    { label: '2月', 访问: 18, 下单: 6 },
    { label: '3月', 访问: 15, 下单: 5 },
    { label: '4月', 访问: 24, 下单: 9 },
    { label: '5月', 访问: 31, 下单: 12 },
  ])
  const [category] = useState([
    { label: '咖啡', value: 52 },
    { label: '茶饮', value: 24 },
    { label: '烘焙', value: 15 },
    { label: '其他', value: 9 },
  ])
  const [radar] = useState([
    { label: '速度', 当前: 86, 上期: 64 },
    { label: '稳定', 当前: 72, 上期: 80 },
    { label: '省电', 当前: 90, 上期: 75 },
    { label: '颜值', 当前: 68, 上期: 58 },
    { label: '价格', 当前: 55, 上期: 70 },
  ])
  const salesConfig = {
    线上: { label: '线上', color: '#2563eb' },
    门店: { label: '门店', color: '#16a34a' },
  }
  const trafficConfig = {
    访问: { label: '访问量', color: '#9333ea' },
    下单: { label: '下单量', color: '#d97706' },
  }
  const categoryConfig = {
    咖啡: { label: '咖啡', color: '#2563eb' },
    茶饮: { label: '茶饮', color: '#16a34a' },
    烘焙: { label: '烘焙', color: '#d97706' },
    其他: { label: '其他', color: '#a1a1aa' },
  }
  const radarConfig = {
    当前: { label: '本季', color: '#2563eb' },
    上期: { label: '上季', color: '#9333ea' },
  }
  return (
    <View className='flex flex-col gap-6'>
      <View>
        <Text className='mb-2 block text-sm font-medium text-foreground'>周销量（单系列柱状，兼容旧用法）</Text>
        <Chart type='bar' data={week} />
      </View>
      <View>
        <Text className='mb-2 block text-sm font-medium text-foreground'>多渠道销量（分组柱状 + config 映射）</Text>
        <Chart type='bar' data={sales} config={salesConfig} />
      </View>
      <View>
        <Text className='mb-2 block text-sm font-medium text-foreground'>多渠道销量（堆叠柱状）</Text>
        <Chart type='bar' stacked data={sales} config={salesConfig} />
      </View>
      <View>
        <Text className='mb-2 block text-sm font-medium text-foreground'>访问 / 下单（面积图 + config 映射）</Text>
        <Chart type='area' data={traffic} config={trafficConfig} />
      </View>
      <View>
        <Text className='mb-2 block text-sm font-medium text-foreground'>访问 / 下单（多系列折线）</Text>
        <Chart type='line' data={traffic} config={trafficConfig} />
      </View>
      <View>
        <Text className='mb-2 block text-sm font-medium text-foreground'>品类占比（饼图 + 按类目色映射）</Text>
        <Chart
          type='pie'
          height={200}
          data={category}
          config={categoryConfig}
        />
      </View>
      <View>
        <Text className='mb-2 block text-sm font-medium text-foreground'>能力对比（雷达图 + config 映射）</Text>
        <Chart type='radar' height={220} data={radar} config={radarConfig} />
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

function MessageDemo() {
  return (
    <View className='flex flex-col gap-4'>
      <Message role='assistant' name='pocket 助手' time='10:24'>
        <Bubble>你好，请问想点什么？</Bubble>
      </Message>
      <Message role='user' name='我' time='10:25'>
        <Bubble variant='primary' align='end'>
          来一杯生椰拿铁
        </Bubble>
      </Message>
    </View>
  )
}

function BubbleDemo() {
  return (
    <View className='flex flex-col gap-2'>
      <Bubble>默认气泡（assistant / bg-muted）</Bubble>
      <Bubble align='end' variant='primary'>
        主色气泡（user 侧）
      </Bubble>
      <Bubble variant='secondary'>secondary 气泡</Bubble>
      <Bubble variant='outline'>outline 气泡</Bubble>
      <Bubble variant='destructive'>destructive 气泡</Bubble>
    </View>
  )
}

function AttachmentDemo() {
  const [items, setItems] = useState([
    { name: '菜单-2026.pdf', size: '1.2 MB', type: 'file' as const, state: 'done' as const },
    { name: '门店照片.jpg', size: '860 KB', type: 'image' as const, state: 'uploading' as const, progress: 62 },
    { name: '宣传片.mp4', size: '18 MB', type: 'video' as const, state: 'error' as const },
    { name: '待上传报价单.xlsx', size: '240 KB', type: 'file' as const, state: 'idle' as const },
  ])
  return (
    <View className='flex flex-col gap-2'>
      {items.map((it) => (
        <Attachment
          key={it.name}
          name={it.name}
          size={it.size}
          type={it.type}
          state={it.state}
          progress={it.progress}
          onRemove={() => setItems((cur) => cur.filter((x) => x.name !== it.name))}
        />
      ))}
    </View>
  )
}

function MessageScrollerDemo() {
  return (
    <MessageScroller height={280}>
      <Marker>今天 10:24</Marker>
      <Message role='assistant' name='pocket 助手'>
        <Bubble>有什么可以帮您？</Bubble>
      </Message>
      <Message role='user'>
        <Bubble variant='primary' align='end'>
          帮我预约明天下午 3 点的美甲
        </Bubble>
      </Message>
      <Message role='assistant' name='pocket 助手'>
        <Bubble>好的，正在为您查询明天下午的可约时段…</Bubble>
        <Trace
          defaultOpen
          title='工具调用'
          steps={[
            { title: '解析意图', status: 'done', duration: '0.2s' },
            { title: '查询可约时段', status: 'done', duration: '0.8s', detail: 'bench_available_slots({ date: "2026-12-30", period: "pm" })' },
            { title: '生成回复', status: 'running' },
          ]}
        />
      </Message>
      <Message role='assistant' name='pocket 助手'>
        <Bubble>明天 14:00–16:00 都有空位，您想约几点？</Bubble>
      </Message>
      <Message role='user'>
        <Bubble variant='primary' align='end'>
          15:00 可以
        </Bubble>
      </Message>
    </MessageScroller>
  )
}

function MarkerDemo() {
  return (
    <View className='flex flex-col gap-2'>
      <Marker>今天</Marker>
      <Marker icon='check' variant='muted' dividers={false}>
        已读
      </Marker>
      <Marker icon='sparkles'>AI 已思考 3 步</Marker>
    </View>
  )
}

function TraceDemo() {
  return (
    <View className='flex flex-col gap-3'>
      <Trace
        defaultOpen
        steps={[
          { title: '解析意图', status: 'done', duration: '0.2s' },
          { title: '调用 search_orders', status: 'done', duration: '0.6s', detail: 'search_orders({ status: "paid", limit: 5 })' },
          { title: '生成回复', status: 'running' },
          { title: '结果回传', status: 'pending' },
        ]}
      />
      <Trace
        title='思考过程'
        steps={[
          { title: '检索门店知识库', status: 'done', duration: '0.4s' },
          { title: '校验营业时间', status: 'error', duration: '0.1s', detail: '接口超时，已降级为本地缓存' },
        ]}
      />
    </View>
  )
}

function QuestionnaireDemo() {
  const [result, setResult] = useState('')
  return (
    <View className='flex flex-col gap-3'>
      <Questionnaire
        onSubmit={(answers) => setResult(JSON.stringify(answers))}
        questions={[
          {
            id: 'satisfaction',
            title: '您对本次服务满意吗？',
            description: '单选，必填',
            type: 'single',
            required: true,
            options: [
              { label: '非常满意', value: '5' },
              { label: '满意', value: '4' },
              { label: '一般', value: '3' },
              { label: '不满意', value: '1' },
            ],
          },
          {
            id: 'tags',
            title: '哪些环节体验较好？',
            type: 'multiple',
            skippable: true,
            options: [
              { label: '点单', value: 'order' },
              { label: '等待时间', value: 'wait' },
              { label: '出品质量', value: 'quality' },
              { label: '门店环境', value: 'env' },
            ],
          },
          {
            id: 'comment',
            title: '还有什么想告诉我们？',
            type: 'text',
            skippable: true,
          },
        ]}
      />
      {result ? <Text className='text-xs text-muted-foreground'>已提交：{result}</Text> : null}
    </View>
  )
}

function WheelPickerDemo() {
  const [idx, setIdx] = useState([2, 11, 28])
  const [confirmed, setConfirmed] = useState('-')
  const [sheetOpen, setSheetOpen] = useState(false)
  const [sheetConfirmed, setSheetConfirmed] = useState('-')
  const yearList = ['2024', '2025', '2026', '2027', '2028']
  const monthList = Array.from({ length: 12 }, (_, i) => `${i + 1}月`)
  const year = 2024 + (idx[0] ?? 0)
  const month = (idx[1] ?? 0) + 1
  const dim = new Date(year, month, 0).getDate()
  const dayList = Array.from({ length: dim }, (_, i) => `${i + 1}日`)
  const safe = [idx[0] ?? 0, Math.min(idx[1] ?? 0, 11), Math.min(idx[2] ?? 0, dim - 1)]
  return (
    <View className='flex flex-col gap-4'>
      <View className='flex flex-col gap-2'>
        <Text className='text-sm font-medium text-foreground'>内联形态</Text>
        <WheelPicker
          showHeader
          title='选择日期'
          columns={[{ items: yearList }, { items: monthList }, { items: dayList }]}
          value={safe}
          onChange={(next) => {
            const y = 2024 + next[0]
            const m = next[1] + 1
            const days = new Date(y, m, 0).getDate()
            setIdx([next[0], next[1], Math.min(next[2], days - 1)])
          }}
          onConfirm={(_i, labels) => setConfirmed(labels.join('-'))}
        />
        <Text className='text-sm text-muted-foreground'>
          当前：{year}年{month}月{(safe[2] ?? 0) + 1}日 · 已确认：{confirmed}
        </Text>
      </View>

      <View className='flex flex-col gap-2'>
        <Text className='text-sm font-medium text-foreground'>BottomSheet 弹层形态（WheelPickerSheet）</Text>
        <Button variant='outline' className='demo-wheel-sheet-open' onClick={() => setSheetOpen(true)}>
          弹层选择日期
        </Button>
        <Text className='text-sm text-muted-foreground'>已确认：{sheetConfirmed}</Text>
        <WheelPickerSheet
          open={sheetOpen}
          onOpenChange={setSheetOpen}
          title='选择日期'
          columns={[{ items: yearList }, { items: monthList }, { items: dayList }]}
          defaultValue={[2, 11, 28]}
          onConfirm={(_i, labels) => setSheetConfirmed(labels.join('-'))}
        />
      </View>

      <WheelPicker
        columns={[{ items: ['北京', '上海', '广州', '深圳'] }, { items: ['朝阳区', '海淀区', '浦东新区', '南山区'] }]}
        defaultValue={[0, 0]}
      />
    </View>
  )
}

function NumberKeyboardDemo() {
  const [visible, setVisible] = useState(false)
  const [value, setValue] = useState('')
  const [visible2, setVisible2] = useState(false)
  const [value2, setValue2] = useState('')
  const appendKey = (cur: string, k: string): string => {
    if (k === '.') {
      if (cur.includes('.')) return cur
      return (cur || '0') + '.'
    }
    const parts = cur.split('.')
    if (parts[1] && parts[1].length >= 2) return cur
    return cur + k
  }
  return (
    <View className='flex flex-col gap-5'>
      <View className='flex flex-col gap-3'>
        <Text className='text-sm font-medium text-foreground'>压暗浮层 + 顶部回显 value</Text>
        <View
          className='flex h-12 items-center rounded-md border border-input bg-background px-3'
          onClick={() => setVisible(true)}
        >
          <Text className={value ? 'text-base text-foreground' : 'text-base text-muted-foreground'}>
            {value || '点击输入金额'}
          </Text>
        </View>
        <Button variant='outline' className='demo-kb-open' onClick={() => setVisible(true)}>
          打开数字键盘（带回显）
        </Button>
        <NumberKeyboard
          visible={visible}
          title='输入金额'
          value={value}
          showConfirm
          onClose={() => setVisible(false)}
          onInput={(k) => setValue((v) => appendKey(v, k))}
          onDelete={() => setValue((v) => v.slice(0, -1))}
          onConfirm={() => setVisible(false)}
        />
      </View>

      <View className='flex flex-col gap-3'>
        <Text className='text-sm font-medium text-foreground'>无压暗 + 无 value 回显（同 OTP 形态）</Text>
        <View
          className='flex h-12 items-center rounded-md border border-input bg-background px-3'
          onClick={() => setVisible2(true)}
        >
          <Text className={value2 ? 'text-base text-foreground' : 'text-base text-muted-foreground'}>
            {value2 || '点击输入数量'}
          </Text>
        </View>
        <Button variant='outline' className='demo-kb-open-plain' onClick={() => setVisible2(true)}>
          打开数字键盘（无回显、不压暗）
        </Button>
        <NumberKeyboard
          visible={visible2}
          title='输入数量'
          showOverlay={false}
          showConfirm
          onClose={() => setVisible2(false)}
          onInput={(k) => setValue2((v) => (k === '.' ? v : appendKey(v, k).split('.')[0]!.slice(0, 4)))}
          onDelete={() => setValue2((v) => v.slice(0, -1))}
          onConfirm={() => setVisible2(false)}
        />
      </View>
    </View>
  )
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
      <ContextMenu
        className='demo-ctx-anchor-trigger'
        placement='anchor'
        trigger='click'
        items={[
          { label: '置顶', value: 'pin', icon: 'arrow-up' },
          { label: '归档', value: 'archive', icon: 'inbox' },
          { label: '删除', value: 'delete', destructive: true, separatorBefore: true },
        ]}
        onSelect={setLast}
      >
        <View className='flex min-h-14 items-center justify-between rounded-lg border border-border bg-card px-4'>
          <Text className='text-sm text-foreground'>placement='anchor'：贴元素弹出</Text>
          <Icon name='ellipsis' size={18} className='text-muted-foreground' />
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
  const [snapOpen, setSnapOpen] = useState(false)
  const [snap, setSnap] = useState(1)
  return (
    <View className='flex flex-col gap-2'>
      <Button className='demo-bottom-sheet-open' onClick={() => setOpen(true)}>
        打开 BottomSheet
      </Button>
      <Button variant='outline' className='demo-bottom-sheet-snap' onClick={() => setSnapOpen(true)}>
        打开带 snap points 的 BottomSheet
      </Button>
      <Text className='text-sm text-muted-foreground'>上次吸附点 index：{snap}</Text>
      <BottomSheet open={open} onOpenChange={setOpen} title='底部弹层（WXS 拖拽）'>
        <Text className='mt-1 block text-sm text-muted-foreground'>下拉把手关闭，或点遮罩关闭</Text>
        <Button className='mt-3' size='sm' variant='outline' onClick={() => setOpen(false)}>
          关闭
        </Button>
      </BottomSheet>
      <BottomSheet
        open={snapOpen}
        onOpenChange={setSnapOpen}
        title='BottomSheet snapPoints=[0.5, 1]'
        snapPoints={[0.5, 1]}
        onSnapChange={setSnap}
      >
        <Text className='mt-1 block text-sm text-muted-foreground'>向上拖到顶（1）或半高（0.5）吸附，继续下拉关闭。</Text>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <Text key={i} className='mt-2 block text-sm text-card-foreground'>
            内容行 {i}
          </Text>
        ))}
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
  const [sideOpen, setSideOpen] = useState(false)
  const [side, setSide] = useState<'left' | 'right'>('left')
  return (
    <View className='flex flex-col gap-2'>
      <Muted>Sheet 支持底部（BottomSheet，WXS 拖拽）与左/右侧（SideSheet）；Drawer 为 BottomSheet 别名。</Muted>
      <Button onClick={() => setOpen(true)}>打开底部 Sheet</Button>
      <View className='flex items-center gap-2'>
        <Button
          variant='outline'
          size='sm'
          className='demo-side-left'
          onClick={() => {
            setSide('left')
            setSideOpen(true)
          }}
        >
          左侧 Sheet
        </Button>
        <Button
          variant='outline'
          size='sm'
          className='demo-side-right'
          onClick={() => {
            setSide('right')
            setSideOpen(true)
          }}
        >
          右侧 Sheet
        </Button>
      </View>
      <BottomSheet open={open} onOpenChange={setOpen} title='Sheet（BottomSheet 别名）'>
        <Text className='text-sm text-muted-foreground'>Sheet 内容</Text>
      </BottomSheet>
      <SideSheet open={sideOpen} onOpenChange={setSideOpen} side={side} title={side === 'left' ? '左侧抽屉' : '右侧抽屉'}>
        <Text className='text-sm text-muted-foreground'>这是从{side === 'left' ? '左' : '右'}侧滑出的 SideSheet。</Text>
      </SideSheet>
    </View>
  )
}

export type DemoCategory = '表单' | '展示' | '弹层' | '折叠与导航' | '反馈与状态' | '容器与排版' | '图标' | 'AI 对话'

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
  'wheel-picker': { title: 'WheelPicker', description: '滚轮选择器：useWheel 惯性 + 吸附，多列联动（级联）', category: '表单', Demo: WheelPickerDemo },
  'number-keyboard': { title: 'NumberKeyboard', description: '数字键盘：底部滑入 + 安全区 + 顶部回显输入值；含压暗遮罩时在键盘上方回显输入框', category: '表单', Demo: NumberKeyboardDemo },
  segmented: { title: 'Segmented', description: '分段控制：flex-1 等分 + 滑动指示块', category: '表单', Demo: SegmentedDemo },
  'context-menu': { title: 'Context Menu', description: '长按 / 点击三点触发；placement=bottom（默认）或 anchor 贴元素弹出', category: '弹层', Demo: ContextMenuDemo },
  dialog: { title: 'Dialog', description: 'Dialog：RootPortal + 淡入缩放 + 滚动锁，footer 纵向堆叠', category: '弹层', Demo: DialogDemo },
  'alert-dialog': { title: 'Alert Dialog', description: '需要用户响应的打断式弹窗（操作区纵向通栏）', category: '弹层', Demo: AlertDialogDemo },
  'bottom-sheet': { title: 'BottomSheet', description: '底部弹层：RootPortal + 原生 pocket-sheet（WXS 拖拽）+ 进出场动效', category: '弹层', Demo: BottomSheetDemo },
  sheet: { title: 'Sheet / Drawer', description: 'Sheet：底部 BottomSheet（WXS 拖拽）+ 左/右侧 SideSheet', category: '弹层', Demo: SheetDemo },
  popover: { title: 'Popover', description: '点触发器 → 锚定浮层（自动上下避让）', category: '弹层', Demo: PopoverDemo },
  tooltip: { title: 'Tooltip', description: '长按显示提示气泡，自动隐藏', category: '弹层', Demo: TooltipDemo },
  command: { title: 'Command', description: '命令面板：搜索过滤 + 分组 + 快捷键提示', category: '弹层', Demo: CommandDemo },
  combobox: { title: 'Combobox', description: '触发器 + BottomSheet 浮层（搜索输入 + 过滤选项）', category: '表单', Demo: ComboboxDemo },
  sidebar: { title: 'Sidebar', description: '左侧 / 右侧抽屉导航（触发器 + SideSheet）', category: '折叠与导航', Demo: SidebarDemo },
  'hover-card': { title: 'Hover Card', description: '点按触发卡片浮层（移动端替代 hover）', category: '弹层', Demo: HoverCardDemo },
  'code-block': { title: 'Code Block', description: '等宽代码块 + 行号 + 复制按钮', category: '容器与排版', Demo: CodeBlockDemo },
  chart: { title: 'Chart', description: '轻量 Canvas 2D 图表：柱状/折线/面积/饼/雷达 + config 颜色映射', category: '展示', Demo: ChartDemo },
  'data-table': { title: 'Data Table', description: '移动端数据列表：搜索 + 排序 + 卡片行', category: '展示', Demo: DataTableDemo },
  message: { title: 'Message', description: '对话消息容器（role 对齐/头像/名字时间/footer）', category: 'AI 对话', Demo: MessageDemo },
  bubble: { title: 'Bubble', description: '对话气泡（variants × align）', category: 'AI 对话', Demo: BubbleDemo },
  attachment: { title: 'Attachment', description: '附件卡片（缩略图/大小/上传状态进度/移除）', category: 'AI 对话', Demo: AttachmentDemo },
  'message-scroller': { title: 'Message Scroller', description: '聊天滚动容器（固定高度/自动锚定底部）', category: 'AI 对话', Demo: MessageScrollerDemo },
  marker: { title: 'Marker', description: '对话内联标记（日期分隔/状态/思考步数）', category: 'AI 对话', Demo: MarkerDemo },
  trace: { title: 'Trace', description: 'AI 思考/工具调用折叠块（步骤状态/详情/耗时）', category: 'AI 对话', Demo: TraceDemo },
  questionnaire: { title: 'Questionnaire', description: '多步问卷（单选/多选/文本、必填、可跳过、提交）', category: 'AI 对话', Demo: QuestionnaireDemo },
  'dropdown-menu': { title: 'Dropdown Menu', description: '点击触发器 → 菜单；placement=bottom（默认）或 anchor 贴元素', category: '弹层', Demo: DropdownMenuDemo },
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

export const DEMO_CATEGORIES: DemoCategory[] = ['表单', '弹层', '展示', '折叠与导航', '反馈与状态', '容器与排版', '图标', 'AI 对话']
