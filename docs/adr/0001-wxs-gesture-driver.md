# ADR-0001：手势基线走「原生自定义组件 + WXS 渲染层」，Taro 侧用 page config usingComponents 注入

- 状态：已接受（POC-3，2026-12-29）
- 关联：MERC-418；技术方案 §4 手势与动画

## 背景

拖拽必须留在渲染层才能保住帧率。本 Spike 验证两件事：

1. WXS 在微信小程序渲染层能否直接改节点 transform 并在松手时回传结果（不逐帧走逻辑层 setData）；
2. 在 Taro 4 React 产物里如何接入这段 WXS 代码。

## 实测结论（微信开发者工具模拟器，基础库 3.18.x）

### 1. WXS 跟手拖拽成立（examples/wxs-spike，纯原生页面）

- `<wxs module="drag">` 内联在 wxml；`catchtouchstart/move/end` 绑定 WXS 函数；
- `touchmove` 中 `ownerInstance.selectComponent('.inner').setStyle({ transform: 'translate3d(0,' + dy + 'px,0)' })` 直接改渲染层节点；
- 自动化实测（wechatide automation_element_action touchstart/touchmove/touchend）：
  - touchstart 后逻辑层 `callMethod('onDragStart')` → logicCalls=1，log="dragstart y=300"
  - touchmove（dy=120）后卡片跟手位移 120px，**logicCalls 仍为 1**（move 全程没有跨层通信）
  - touchend 后 `callMethod('onSettle', { dy: 120 })` → logicCalls=2，log="settle dy=120"，组件复位
- 即「单手势跨层通信 ≤ 2 次（开始 / 结束）」成立。

### 2. Taro 4.3.3 + Vite 中的接入方式

- Taro React 的 JSX 无法给 Taro 管理的节点直接挂 WXS 事件处理器（所有事件都走 Taro 的 `eh` 代理）；
- 可行路径：**原生自定义组件 + 页面配置 usingComponents**：
  - `src/native/pocket-drag-handle/`（index.wxml 内联 wxs + index.js Component + index.json + index.wxss）
  - `src/pages/index/index.config.ts`：`usingComponents: { 'pocket-drag-handle': '../../native/pocket-drag-handle/index' }`
  - TSX 里直接当标签用（types/global.d.ts 声明 JSX.IntrinsicElements）；
  - Taro 会收集原生组件并 emit 到 `dist/native/...`，同时在 base.wxml 生成对应模板、在页面 json 写入 usingComponents。
- 其他发现：
  - `importNativeComponent()` 编译宏在当前链路里未被替换（产物里原样残留），暂不使用；
  - **Taro vite 的 `--watch` 长驻进程会缓存页面/配置（requireWithEsbuild 缓存）**：改 `*.config.ts` 的 usingComponents 后 watch 里不生效，必须重启 watch（首次启动前配好则正常）。已确认这是之前「原生组件不产出」的根因，不是 Taro 不支持。
  - 原生组件的 `slot` 子节点从 Taro JSX 传入不渲染（模板只透传已知 props）；需要内容时用 props 或组件内部结构，不依赖 slot 透传。

## 决策

- GestureDriver 基线为 **WXS driver**：每个需要跟手的手势原语（BottomSheet / SwipeCell / Slider / PullRefresh）用一个原生自定义组件承载 WXS 逻辑，Taro 侧通过 usingComponents + JSX 标签挂载；逻辑层只收 start / settle 两次通信。
- 构建层面：`packages/adapter-taro` 提供原生组件模板与「usingComponents 自动注入」的约定（CLI 复制源码时一并落盘）；demo/文档写明「改 usingComponents 后重启 dev」。
- JS fallback driver 保留用于 H5 与非 WXS 端。

## 未决 / 后续

- 模拟器自动化无法穿过原生组件 shadow tree 触发内部节点的 touch 事件（page 级 selector 查不到组件内部节点）；嵌入 Taro 页后的触摸联调需要在开发者工具模拟器里手动拖一下或真机验证。
- 性能帧率（真机中端安卓 ≥ 50fps）留待发版前真机抽检。
