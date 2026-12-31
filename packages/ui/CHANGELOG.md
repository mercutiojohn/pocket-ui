# @pocket-ui/ui

## 0.2.1

### Patch Changes

- SearchBar 收起态将搜索图标与占位文字作为整体居中，任意长度文案都不再错位；聚焦时整体渐隐左移、输入框左侧图标淡入。

## 0.2.0

### Minor Changes

- v0.2.0：
  
  - 新增 `SearchBar`（聚焦动效：图标飞左、占位渐隐、取消缩放渐显并挤压输入框；default / grey / outlined / homepage）
  - 新增 `HalfScreenDialog`（五种半屏弹窗形态：标题操作栏 / 固定底栏渐隐 / large 头像 / 协议确认 / 抓手）
  - `WheelPicker` 更新为 WeUI 风格滚轮（5×56px、指示条、渐隐遮罩、跳过 disabled）；`WheelPickerSheet` 改为半屏弹层，支持关闭叉号与底部确认按钮
  - `Dialog` / `AlertDialog` 操作区支持 `actions`（2 按钮并排、3 个及以上纵向堆叠，使用 shadcn Button）；`ContextMenu` / `DropdownMenu` 底部形态改为底色栏 + 白色分组卡片，anchor 形态仅组间分隔
  - 圆角 token 调整：`--radius` 0.75rem、`--radius-lg` 0.875rem；`Segmented` / `Tabs` pill 收窄、`Switch` 缩小
  - 文档站部署至 Vercel；示例文案精简

### Patch Changes

- Updated dependencies
  - @pocket-ui/tokens@0.2.0
  - @pocket-ui/core@0.2.0
  - @pocket-ui/adapter-taro@0.2.0
  - @pocket-ui/primitives@0.2.0
  - @pocket-ui/icons@0.2.0

## 0.1.0

### Minor Changes

- v0.1.0 首个公开预览版本：
  
  - `@pocket-ui/tokens`：全量 shadcn 语义 token；Frost / Graphite 双主题 × light / dark 深浅模式；生成 tokens.css / Tailwind preset / TS 常量，对比度 AA 校验通过。
  - `@pocket-ui/core`：与端无关的 hooks（受控状态、Disclosure、Presence、ScrollLock、Dismissable、RovingIndex、DragGesture、Toast 队列、LongPress、Wheel）。
  - `@pocket-ui/primitives`：无头状态原语（Disclosure / Collapsible / Tabs / Accordion / RadioGroup / ToggleGroup / useOverlay）。
  - `@pocket-ui/adapter-taro`：ThemeProvider、全局主题 store（持久化、system 模式、导航栏同步）、useThemeClassName 浮层接管。
  - `@pocket-ui/icons`：lucide 图标（SVG mask + currentColor，小程序可用）。
  - `@pocket-ui/ui`：shadcn 全量 63 家族组件（移动端 / 触屏适配）+ 定制 touch 组件（Segmented / WheelPicker / NumberKeyboard）+ AI 对话套件 + Canvas Chart（bar/line/area/pie/radar）。
  - `@pocket-ui/cli`：`pocket-ui init / add / list / theme`。

### Patch Changes

- Updated dependencies
  - @pocket-ui/tokens@0.1.0
  - @pocket-ui/core@0.1.0
  - @pocket-ui/adapter-taro@0.1.0
  - @pocket-ui/primitives@0.1.0
  - @pocket-ui/icons@0.1.0
