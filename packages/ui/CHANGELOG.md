# @pocket-ui/ui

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
