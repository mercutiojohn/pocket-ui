# ADR-0002：弹层挂载用 RootPortal 为基线，PageContainer 作为可选原生半屏壳

- 状态：已接受（POC-4，2026-12-29）
- 关联：MERC-419；技术方案 §3.6 / §7

## 背景

页面里的弹层（Dialog / BottomSheet / Toast / ActionSheet）需要脱离父级 overflow/transform 裁剪与层叠上下文。验证微信 WebView 基线下 `root-portal` 与 `page-container` 的可用性。

## 实测（微信开发者工具模拟器，基础库 3.18.x，Taro 4.3.3 + Vite）

测试页：`apps/demo-weapp/src/pages/portal/index.tsx`。

1. **RootPortal（Taro `RootPortal` → `<root-portal>`）可用**
   - 在 `overflow:hidden + transform: translateZ(0)` 的 120rpx 高裁剪容器内渲染 RootPortal 子树，实测 fixed 元素完整出现在页面底部、未被裁剪（截图 `.artifacts/portal-02.png`）。
   - 限制：没有任何入场动画/手势/遮罩，需要自己实现（遮罩 + 过渡用 CSS transform/opacity；手势用 ADR-0001 的 WXS driver）。
2. **PageContainer（Taro `PageContainer` → `<page-container>`）可用**
   - `show/position=bottom/round/overlay/closeOnSlideDown/zIndex/duration` 均生效；原生遮罩 + 圆角 + 从底部滑入。
   - Taro JSX 子节点在 PageContainer 内正常渲染且可交互（点容器内「关闭」按钮成功关闭，`onAfterLeave` 回调链路的 setState 生效，截图 `.artifacts/portal-03/04/05.png`）。
   - 注意：容器内容区默认白色背景，深色主题需要在内容里自带背景（或用 `customStyle`），不能依赖主题变量自动生效。
   - `closeOnSlideDown`、返回键关闭由原生组件处理，无需额外代码。

## 决策

- `adapter-taro` 的 Portal 抽象：weapp 默认用 **RootPortal** 挂载所有弹层子树（Toast/Dialog/BottomSheet 共用）；其他端（H5）用 Portal/fixed 顶层容器。
- **BottomSheet 两种形态**：
  - 默认（可定制外观 / snap points / 与主题完全一致）：RootPortal + 自有遮罩 + WXS 手势拖拽（复用 ADR-0001）。
  - `native` 变体：PageContainer 壳（原生下滑关闭、返回键、零 JS 手势），适合只求「不出错」的场景，无 snap points。
- 滚动锁仍由 `useScrollLock` 在弹层层处理（root-portal 子树不随页面滚动）。

## 未决 / 后续

- H5 的 Portal 实现（DOM portal + 滚动锁）在 H5 轨单测覆盖
- root-portal 在真机的层级表现（与原生 keyboard、video 等原生组件混排）留待真机抽检
