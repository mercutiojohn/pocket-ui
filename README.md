# pocket-ui（暂定名）

**小程序端的 headless UI primitives，ShadCN 风格，触屏优先。**

Taro 4 + React 18 + TypeScript（Vite 编译器）；样式走 Tailwind 3 + CSS 变量 Design Tokens（完全兼容 shadcn/ui 的 theme token 约定）。

> 当前版本 **v0.1.0**（首个公开预览）：核心链路已在微信开发者工具模拟器与 iOS 真机实测通过；MIT 许可。

## 仓库结构

```
apps/
  demo-weapp/         Taro 4 + React 18 + TS 微信小程序 Demo（weapp + h5）
packages/
  tokens/             tokens.json → tokens.css（shadcn 语义变量）+ tailwind-preset.cjs + TS
  core/               无头核心 hooks（useControllableState / useDisclosure）
  adapter-taro/       Taro 适配层（ThemeProvider / useTheme；Portal / GestureDriver 随后）
  primitives/         无头原语：Disclosure / CollapsibleState / TabsRoot / AccordionRoot / RadioGroupRoot / ToggleGroupRoot / useOverlay
  icons/              lucide 图标（lucide-static SVG → mask 图标组件，currentColor 着色，63 个常用图标）
  ui/                 ShadCN 风格样式层：Button / BottomSheet / Dialog / Input / Textarea / Switch /
                      Checkbox / RadioGroup / Segmented / Badge / Skeleton / Avatar / Separator / Card
examples/
  wxs-spike/          POC-3 纯原生 WXS 跟手拖拽验证
  skyline-spike/      POC-5 最小 Skyline 页面
docs/adr/             ADR 0001 WXS 驱动 / 0002 Portal 挂载 / 0003 Skyline 现状
apps/docs/            Next.js App Router 文档站（静态导出，Vercel 托管）
packages/cli/         pocket-ui CLI：init / add / list / theme
```

## 快速开始

```bash
pnpm install
pnpm turbo run build        # 构建 packages（tokens 生成、tsc）
pnpm turbo run typecheck

# H5 实时预览（http://localhost:10086）
pnpm dev:h5

# 微信小程序产物（dev 时持续重建 dist/）
pnpm dev:weapp

# 一次性构建
pnpm build:weapp
```

- 微信小程序：用微信开发者工具打开 `apps/demo-weapp`（`project.config.json` 已配测试号 appid，`miniprogramRoot: ./dist`）。
- 改 `*.config.ts`（页面注册 / usingComponents）后**需重启 `dev:weapp`**：Taro vite 的 watch 进程会缓存配置。
- **monorepo 注意**：每次 dev/build 前 `apps/demo-weapp/scripts/sync-pkgs.mjs` 会把 `packages/*` 的 `dist` 拷成 app `node_modules/@pocket-ui/*` 的真实目录（替代 pnpm 软链），避免 Taro vite 多平台解析把 workspace 包误改写成 `index.h5.js`。改了 packages 源码后需 `pnpm turbo run build` 同步。

## 主题（shadcn 兼容）

- **主题（皮肤）× 深浅模式 两个正交维度**：`packages/tokens/tokens.json` 为每个主题（`frost` 蓝 primary、`graphite` 黑白 primary）各自定义 `light` / `dark` 两套完整 token。CSS 选择器：`.theme-<name>` 切皮肤、`.dark` 切深色（`.theme-<name>.dark` 覆盖皮肤深色版；裸 `.dark` = 默认主题的深色，兼容 shadcn）。全量 shadcn 语义 token（background/foreground/card/popover/primary/secondary/muted/accent/destructive(+foreground)/border/input/ring、chart-1..5、sidebar-*、--radius(-sm/md/lg/xl)）。
- `packages/tokens/scripts/generate.mjs` 生成 `tokens.css`（HSL 通道值，`hsl(var(--token))`）、`tailwind-preset.cjs`（与 shadcn 相同的映射）与 TS 常量。
- `ThemeProvider`（`@pocket-ui/adapter-taro`）在子树根节点挂 `.theme-<name>` + 深色时 `.dark`；非受控时读写**全局 store**（`setThemeName` / `setColorMode('light' | 'dark' | 'system')`，storage 持久化、跨页共享、默认 `frost` + `light`），并同步原生导航栏颜色。`useTheme()` 得到 `{ theme, setTheme, mode, setMode, resolvedMode }`。
- RootPortal / 原生自定义组件（BottomSheet、Dialog、侧栏、键盘、菜单等）在主题 View 作用域之外，统一用 `useThemeClassName()` 把 `theme-<name> dark` 挂到浮层根节点。
- 原生组件 wxss 里消费语义色必须写 `hsl(var(--token))`（token 存的是 HSL 通道值，不能直接当颜色用）。
- 按压反馈：weapp 用 `hover-class='pocket-pressed'`（`packages/ui/pressed.css`），H5 用 Tailwind `active:` 类。
- 对比度门禁：`node packages/tokens/scripts/check-contrast.mjs`（WCAG AA 4.5:1，当前两套主题全部通过）。
- 触控目标：Button 尺寸 sm/md/lg = 88/96/112rpx（h-11/12/14，≥ 88rpx 基线）。

## 已验证（POC 结论）

| POC | 结论 | 证据 / ADR |
|---|---|---|
| POC-1 monorepo 骨架 | pnpm + Turborepo + Taro 4.3.3 Vite；install/typecheck/weapp build 通过 | — |
| POC-2 Tailwind + tokens | weapp 产物含 cva 动态类名与 `hsl(var(--x))`；H5 与模拟器实测主题切换 | MERC-417 |
| POC-3 WXS 手势 | 渲染层 WXS 改 transform 跟手，单手势跨层通信 2 次；Taro 侧用原生自定义组件 + usingComponents + slot 透传 React 子节点 | ADR-0001 |
| POC-4 弹层挂载 | RootPortal 可逃逸 overflow/transform 裁剪；PageContainer 可作原生半屏壳 | ADR-0002 |
| POC-5 Skyline | 配置门槛高、自动化工具不兼容、与 WXS 基线冲突 → Phase 1 不投入 | ADR-0003 |
| POC-6 tokens/ThemeProvider | 全量 shadcn token、双主题、ThemeProvider/useTheme 模拟器实测切换；对比度/触控目标门禁 | MERC-421 |
| POC-7 BottomSheet | RootPortal + overlay + 原生 pocket-sheet（WXS 拖拽 + slot 内容）；打开/点遮罩关闭实测；WXS 拖拽逻辑在 raw spike 实测 | MERC-422 |

## 架构约定：无头层（primitives）

- `core`：与端无关的 hooks（useControllableState / useDisclosure / usePresence / useScrollLock / useDismissable / useRovingIndex / useDragGesture / useToastQueue）
- `primitives`：无头状态与 context —— `Disclosure`、`CollapsibleState(+useCollapsible)`、`TabsRoot(+useTabs/useTabsTrigger)`、`AccordionRoot/AccordionItemState(+useAccordion/useAccordionItem)`、`RadioGroupRoot(+useRadioGroup/useRadioGroupItem)`、`ToggleGroupRoot(+useToggleGroup/useToggleGroupItem)`、`useOverlay`（presence 退场 + 滚动锁 + Esc/遮罩关闭）
- `ui`：只负责样式与结构（Tabs/Accordion/RadioGroup/ToggleGroup/Dialog/ContextMenu/BottomSheet 均已改为消费 primitives）

## Phase 1 进展

- core hooks：useControllableState / useDisclosure / usePresence / useScrollLock / useDismissable / useRovingIndex / useDragGesture(JS)
- 已搬并移动端适配的 shadcn 组件（Batch 1+2，33 个家族）：Button/ButtonGroup、Dialog/AlertDialog、BottomSheet(Sheet/Drawer)、Toast（队列）、Input/Textarea/Label、Switch、Checkbox、RadioGroup、Segmented、Accordion、Collapsible、Tabs、Toggle/ToggleGroup、Alert、Progress、Spinner、Empty、Kbd、Badge、Skeleton、Avatar、Separator、Card、Table、ScrollArea、AspectRatio、Typography
- 图标：@pocket-ui/icons（lucide-static，64 图标）
- **shadcn 全量覆盖清单与批次计划**：`docs/shadcn-coverage.md`
- 演示：首页入口 → 组件展台 `pages/components/index`、弹层 Spike `pages/portal/index`

## 待验证 / 已知限制

- 原生组件内拖拽在模拟器无法用自动化 selector 触达（shadow 边界）：需在开发者工具窗口手动拖一下或真机验证。
- BottomSheet 已支持 snapPoints/onSnapChange、进出场动效、滚动锁、拖拽接续关闭、页面隐藏自动收起；weapp 返回键无法拦截（系统限制，可用 PageContainer native 变体）。
- 真机帧率（中端安卓 ≥ 50fps）与真机层级/安全区表现待抽检。
- 文档站与 CLI 已完成：`apps/docs`（Next.js App Router 静态导出，68 个组件页：H5 iframe 预览 / 安装 / 用法 / API / 手势 / 主题变量 / 源码，含搜索、分类导航与主题切换），`pnpm dev:docs`（http://localhost:8787）/ `pnpm build:docs`；CLI `pocket-ui init/add/list/theme`。
- 真机验收：iOS 真机已验证主题深浅跟随、WheelPicker 滚动隔离（页面内与 BottomSheet 内均不带动底层）、BottomSheet 等；中端安卓 ≥50fps 仍待抽检。

## 版本与发布

- 版本由 [Changesets](https://github.com/changesets/changesets) 管理：`pnpm changeset` 记录变更，`pnpm version-packages` 生成版本号与各包 CHANGELOG。
- 当前 **v0.1.0**（git tag `v0.1.0`）；7 个包均可发布（`@pocket-ui/tokens` / `core` / `adapter-taro` / `primitives` / `icons` / `ui` / `cli`，`publishConfig.access=public`）。
- 发布前校验：`pnpm publish:dry`（`pnpm -r publish --dry-run`，含 tarball 打包、workspace:* 改写为 0.1.0 校验）。
- 本版本**尚未 npm publish**，仅完成 dry-run 与打 tag；正式发布时执行 `pnpm -r --filter './packages/*' publish --no-git-checks --access public --registry https://registry.npmjs.org`。
- 文档站：**https://pocket-ui-xi.vercel.app/**（Vercel；`vercel.json` 位于仓库根：install → `turbo run build` → `pnpm --filter docs build`，输出 `apps/docs/out`；push main 由 `.github/workflows/deploy-docs.yml` 自动部署）；本地 `pnpm dev:docs`。
- 许可证：MIT（见 [LICENSE](LICENSE)）。
