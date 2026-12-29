# 触屏调优规范（P1-5，参考 Vant 触摸实现）

> 面向小程序 WebView 基线（ADR-0001/0003）。`ui` 每个组件落地时逐条对照；评审 PR 按此清单检查。

## 1. 触摸目标 ≥ 88rpx（44px）
- 所有可点元素最小热区 44×44px：Button `h-11/12/14`、Checkbox/Radio/Switch/Tabs/Toggle/Calendar 格/Pagination/CodeBlock 复制/Attachment 移除 等统一 `h-11`（44px）。
- 视觉小于 44px 的控件（如 Switch 轨道 36px）外层包一层 `h-11` 热区（Vant Cell/Switch 同款做法）。

## 2. 按压反馈（对齐 shadcn hover token，触屏用 hover-class 承载）
- **不做缩放**；按下只是底色/明暗变化。
- Button 按变体映射：`default → bg-primary/90`、`secondary → bg-secondary/80`、`destructive → bg-destructive/90`、`outline/ghost → bg-accent + text-accent-foreground`（H5 用 `active:` 等价类）。类名 `pp-btn-*`。
- 列表行/单元格：`pp-row`（`bg-muted`）；菜单项/列表项：`pp-menu-item`（`bg-accent`，对齐 shadcn `focus:bg-accent`）。
- 其它小控件：`pocket-pressed`（brightness 0.92 轻反馈）。
- 统一时长：`hoverStartTime=10`、`hoverStayTime=60`（按下立即响应，松手快速恢复，避免 Vant 提到的「粘滞」感）。
- 规则：pressed 类只能写在 `hoverClass`/`active:` 上，**不能写进静态 className**（Breadcrumb 曾误用，已修）。

## 3. 手势与滚动
- **滚动穿透**：遮罩/弹层根节点 `catchMove`（Dialog/BottomSheet/SideSheet/ContextMenu/Popover/Tooltip/Slider）。
- **拖拽跟手**：weapp 走 WXS 渲染层（ADR-0001，`pocket-sheet`）；JS fallback：`useDragGesture`；Slider 为 JS 触摸 MVP（已做方向锁：首次移动 8px 判轴、只在与上次不同吸附值上 setState 节流、catchMove 防穿透）。
- **长按**：原生 `bindlongpress`（weapp ≈350ms）用于 ContextMenu/Tooltip 触发；需要 260~320ms 精确阈值或跨端一致时用 core `useLongPress({ threshold: 300, moveThreshold: 8 })`（位移超 8px 取消，短按回落 onClick）。
- **横向滑动区域**（Breadcrumb/CodeBlock/MessageScroller/Carousel）优先原生 ScrollView/Swiper，不自研惯性。

## 4. 防误触
- 长按期间位移 > 8px 取消；弹层退场期间忽略重复关闭（useOverlay `close` 带 exiting 守卫）；overlay 点按关闭、内容区事件不冒泡到遮罩。
- Toast 滑动清除：70px 位移或 0.6px/ms 速度阈值，未达阈值回弹。

## 5. 动效
- 只动 `transform/opacity`；时长 200–240ms；缓动 `cubic-bezier(0.32,0.72,0,1)`（iOS-like，与 Vant 常用 ease 区分）；退场动画结束后才卸载（`usePresence`/`useOverlay`）。
- 滑动指示器（Segmented/Tabs line）统一 `SlidingIndicator`（translateX 过渡 200ms）。

## 6. 安全区与系统
- 底部悬浮元素避开 `env(safe-area-inset-bottom)`（Toast bottom +24px、ContextMenu +12px、BottomSheet 内容 padding）。
- `Slider`/遮挡型浮层在真机上验证中端安卓帧率（待真机抽检）。

## 审计记录（2026-12-29）
- 修：Breadcrumb hover 类误写 className；Switch 热区 36→44px；Tabs pill 40→44px；Toggle 尺寸整体 +1 档到 44/48/56；Combobox 箭头点击区 32→44px；Attachment 移除按钮 36→44px；CodeBlock 复制 36→44px；Calendar 单元格补按压反馈；Slider 重写（measure 时序修复 + 吸附值节流 + catchMove）。
- 新增：core `useLongPress`；本规范文档。
