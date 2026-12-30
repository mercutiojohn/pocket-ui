# shadcn/ui 全量组件覆盖清单（pocket-ui）

> 对照 shadcn/ui Components 目录（2026-12）。路线：**先搬 shadcn → 移动端 / 触屏适配（参考 Vant 触摸实现）→ 自定义组件**。
> 状态：✅ 已搬并适配（模拟器验证）｜🚧 进行中｜📋 计划搬（已定移动端方案）｜🔀 移动替代映射｜— 桌面专属不搬（写明替代）

## 已覆盖（63 个家族 + SideSheet 补充；shadcn 目录已全量覆盖）

| shadcn 组件 | 状态 | 我们的实现 / 说明 |
|---|---|---|
| Accordion | ✅ | `Accordion/Item/Trigger/Content`（single/multiple，chevron 旋转） |
| Alert | ✅ | `Alert/AlertTitle/AlertDescription`（default / destructive） |
| Alert Dialog | ✅ | `AlertDialog`（Dialog 变体，操作区纵向通栏） |
| Aspect Ratio | ✅ | `AspectRatio`（padding-bottom 比例盒） |
| Avatar | ✅ | `Avatar`（图/回退字） |
| Badge | ✅ | `Badge` cva 4 variants |
| Button | ✅ | `Button` cva 5 variants × 3 sizes（88rpx+，hover-class 按压反馈） |
| Button Group | ✅ | `ButtonGroup`（触屏形态：横向 gap，不做桌面连体边框） |
| List / ListItem | ✅ | `List` / `ListItem`（移动端常用列表：56px 行高、分隔线、右箭头/附加文案、底色按压反馈） |
| Card | ✅ | `Card/Header/Title/Description/Content/Footer` |
| Checkbox | ✅ | `Checkbox`（lucide check 图标） |
| Collapsible | ✅ | `Collapsible/Trigger/Content`（useDisclosure） |
| Context Menu | ✅ | `ContextMenu`（移动端形态：长按 → 底部浮层菜单，支持危险项/禁用项/分隔线） |
| Dialog | ✅ | `Dialog`（RootPortal + 淡入缩放 + usePresence 退场 + 滚动锁；footer 纵向堆叠） |
| Drawer / Sheet | ✅ | 由 `BottomSheet` 承担（`Sheet`/`Drawer` 别名导出；WXS 渲染层拖拽 + 滑入滑出 + 拖拽接续关闭） |
| Empty | ✅ | `Empty`（图标 + 标题 + 描述 + 操作） |
| Input | ✅ | `Input`（外边框 View 包裹 + 透明原生输入；受控/非受控统一，h-12） |
| Attachment | ✅ | `Attachment`（缩略图/文件图标 + 状态/进度 + 移除） |
| Bubble | ✅ | `Bubble`（variants × align） |
| Marker | ✅ | `Marker`（对话内联标记/分隔条） |
| Message | ✅ | `Message`（role 对齐 + 头像/名字时间/footer） |
| Message Scroller | ✅ | `MessageScroller`（固定高度滚动 + 自动锚底） |
| Questionnaire | ✅ | `Questionnaire`（多步：单选/多选/文本、必填、可跳过、提交） |
| Trace | ✅ | `Trace`（AI 思考/工具调用折叠，步骤状态/详情/耗时） |
| Side Sheet（补充） | ✅ | `SideSheet`（左/右侧抽屉，Sidebar 与 Sheet 侧边形态共用） |
| Chart | ✅ | `Chart`（轻量 Canvas 2D：bar/line/area/pie/radar + shadcn 风格 `config` 颜色映射 + 多系列/堆叠/图例） |
| Code Block | ✅ | `CodeBlock`（等宽 + 行号 + 复制） |
| Combobox | ✅ | `Combobox`（输入框 + 可搜索下拉） |
| Command | ✅ | `Command`（搜索 + 分组 + 快捷键） |
| Data Table | ✅ | `DataTable`（移动端卡片行：搜索 + 排序 + render 单元格） |
| Hover Card | ✅ | `HoverCard`（移动端 = 点按 Popover） |
| Sidebar | ✅ | `Sidebar`（触发器 + 左/右侧抽屉 SideSheet，active/badge/icon） |
| Carousel | ✅ | `Carousel`（Taro Swiper 手势 + 自绘指示点） |
| Dropdown Menu | ✅ | `DropdownMenu`（点击触发底部菜单，复用 ContextMenu 浮层） |
| Popover | ✅ | `Popover/PopoverTrigger/PopoverContent`（锚定浮层，自动上下避让） |
| Tooltip | ✅ | `Tooltip`（长按触发气泡，自动隐藏） |
| Breadcrumb | ✅ | `Breadcrumb`（横向可滚动路径，末级不可点） |
| Pagination | ✅ | `Pagination`（省略号页码，44px 触控） |
| Calendar | ✅ | `Calendar`（单选/区间 tap 选择/禁用日/min-max；44px 触控格；今天描边） |
| Date Picker | ✅ | `DatePicker`（触发器 + BottomSheet 内 Calendar 浮层） |
| Field | ✅ | `Field`（Label + 控件 + 描述/错误，Form 地基） |
| Input Group | ✅ | `InputGroup` + `InputGroupInput`（图标/前后缀 addon） |
| Input OTP | ✅ | `InputOTP`（6 格验证码，数字过滤 + 受控序列） |
| Native Select | ✅ | `NativeSelect`（Taro Picker 原生滚轮封装） |
| Select | ✅ | `Select`（触发器 + BottomSheet 选择浮层，选中对勾/禁用项） |
| Slider | ✅ | `Slider`（触摸拖拽，44px 触控轨道；JS 触摸事件 MVP，后续换 WXS） |
| Kbd | ✅ | `Kbd` |
| Label | ✅ | `Label` |
| Progress | ✅ | `Progress`（0-100） |
| Radio Group | ✅ | `RadioGroup/RadioGroupItem`（context 受控） |
| Scroll Area | ✅ | `ScrollArea`（Taro ScrollView 封装） |
| Separator | ✅ | `Separator`（横/纵） |
| Skeleton | ✅ | `Skeleton` |
| Spinner | ✅ | `Spinner`（lucide loader-circle + animate-spin） |
| Switch | ✅ | `Switch`（受控/非受控 + 按压反馈） |
| Table | ✅ | `Table/Header/Body/Row/Head/Cell/Caption`（轻量 View 表格） |
| Tabs | ✅ | `Tabs/List/Trigger/Content`（context 切换） |
| Textarea | ✅ | `Textarea` |
| Toast | ✅ | `ToastProvider/useToast` + core `useToastQueue`（队列/替换/自动消失/堆叠 + 动效） |
| Toggle | ✅ | `Toggle`（variant × size，pressed 态） |
| Toggle Group | ✅ | `ToggleGroup/ToggleGroupItem`（single/multiple） |
| Typography | ✅ | `H1-H4/P/Lead/Muted/Blockquote/InlineCode` |
| （定制）Segmented | ✅ | touch-first 分段控制（flex-1 等分 + 滑动指示块） |
| （图标）lucide | ✅ | `@pocket-ui/icons`：lucide-static SVG → CSS mask + currentColor，64 图标 |

## 📋 剩余未做（Batch 3~5）

| shadcn 组件 | 批次 | 移动端方案 |
|---|---|---|

## 🔀 移动替代映射

| shadcn 组件 | 处理 |
|---|---|
| Dropdown Menu | 底部 ActionSheet / 弹出菜单（计划） |
| Hover Card | 点按 Popover |
| Sidebar | 抽屉导航（BottomSheet） |
| Data Table | 不搬 TanStack 桌面表：移动端用 列表/卡片 + 排序筛选（计划 `DataList`） |

## — 桌面专属不搬

| shadcn 组件 | 说明 |
|---|---|
| Menubar | 桌面应用菜单栏，小程序无此形态 |
| Navigation Menu | 桌面站点导航；移动端用 Tabbar/页面导航 |
| Resizable | 桌面分栏拖拽，无对应移动场景 |
| Context Menu（原形态） | 右键菜单不存在，见移动替代 |
| Direction | RTL Provider，低优先（小程序默认 LTR） |

## 批次计划

- **Batch 1（已完成）**：Button / Dialog / Input / Textarea / Label / Switch / Checkbox / RadioGroup / Segmented / Badge / Skeleton / Avatar / Separator / Card / BottomSheet
- **Batch 2（已完成）**：Toast / Accordion / Alert / AlertDialog / AspectRatio / Collapsible / Empty / Kbd / Progress / Spinner / Table / Tabs / Toggle / ToggleGroup / ButtonGroup / Typography / ScrollArea / Sheet / Drawer
- **Batch 3（下一步）**：Select / NativeSelect / Slider / Popover / Tooltip / DropdownMenu(ActionSheet) / InputOTP / Field / Item / Breadcrumb / Pagination / Carousel / Calendar / DatePicker
- **Batch 4**：Command / Combobox / Sidebar / HoverCard / ContextMenu / CodeBlock / Chart
- **Batch 5（AI 组件）**：Message / Bubble / Attachment / MessageScroller / Marker / Trace / Questionnaire

## 定制组件（P1-6，touch-first 非 shadcn 直搬）

| 组件 | 状态 | 说明 |
|---|---|---|
| useWheel | ✅ | core 无头滚轮逻辑：拖动跟手 + 速度采样 + 惯性投影吸附（inertia=160ms 系数） |
| WheelPicker | ✅ | 多列滚轮选择器（useWheel 驱动，56px/项 × 5 行、居中指示条 + 上下渐隐遮罩、跳过 disabled；WheelPickerSheet 为半屏弹层：关闭叉号 / 无叉号 + 底部 shadcn 确认按钮） |
| Segmented | ✅ | 分段控制：flex-1 等分 + SlidingIndicator 滑动指示块 |
| NumberKeyboard | ✅ | 数字键盘：底部滑入/退场动效 + 安全区 + 删除/小数点/完成键 + 按压反馈 |
| SearchBar | ✅ | 搜索栏（WeUI 交互 + shadcn token）：收起态居中标签 → 聚焦时图标飞到左侧/文字渐隐/取消按钮渐显挤压输入框；default/grey/outlined/homepage 四形态 |
| HalfScreenDialog | ✅ | 半屏弹窗（WeUI 5 种形态）：标题操作栏 / 固定底栏渐隐 / large 头像 / 协议确认 / 抓手；footer 用 shadcn Button |
