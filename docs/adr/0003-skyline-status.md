# ADR-0003：Skyline 暂不作为驱动/基线，基线维持 WebView + WXS

- 状态：已接受（POC-5，2026-12-29）
- 关联：MERC-420；ADR-0001（WXS 驱动）、技术方案 §3.6/§4

## 实测（微信开发者工具 2.02.2612020，基础库 3.18.x，模拟器）

### Skyline 启用门槛（缺一个就启动失败，错误来自 DevTools 日志）

1. `app.json`：`"renderer": "skyline"` + `"componentFramework": "glass-easel"` + `"lazyCodeLoading": "requiredComponents"`
2. 页面 json：`"renderer": "skyline"` + `"navigationStyle": "custom"`（否则报 navigationStyle 必须 custom）

### 结果

- **最小原生 Skyline 页**（`examples/skyline-spike`，纯 view/text）在满足上述配置后启动无报错。
- **Taro 4.3.3 + Vite 产物**打上同样 patch 后，刷新时日志里没有启动错误（页面构建流程正常走完）；但：
  - **wechatide/automator 在 Skyline 窗口下无法就绪**：`simulator_screenshot` 等自动化工具对 Skyline 项目（含最小原生项目）一律 `waitForAutomatorReady timeout`，无法截图或跑自动化断言 → 本环境无法确认渲染实际效果；
  - Skyline 不支持 WXS（ADR-0001 的手势基线），Taro React 产物重度依赖 `base.wxml` + `utils.wxs`，其与 Skyline 的兼容性存疑且无法在无自动化/真机条件下验证；
  - Taro 4.3.3 官方对 Skyline 无现成适配入口，需要自建 driver 的成本高。

## 决策

- Phase 1–2 不投入 Skyline worklet driver；手势基线 = **WebView + WXS**（ADR-0001），Portal 基线 = RootPortal（ADR-0002）。
- `GestureDriver` 接口保持三驱动形态（skyline / wxs / js），为未来留口；等 Taro 官方支持 Skyline 或能在真机稳定验证后，再评估「Skyline 增强 driver」。

## 后续验证清单（当决定投入 Skyline 时）

- 真机（中端安卓）开 Skyline 页面验证 Taro 产物渲染；
- WXS → worklet 的手势接口等价性；
- Skyline 下的 `root-portal` / `page-container` 行为回归。
