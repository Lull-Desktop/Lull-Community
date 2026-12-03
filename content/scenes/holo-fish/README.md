# Holo Fish · 全息斗鱼

一尾在渐变蓝背景里游动的斗鱼：鱼身带虹彩、鱼鳍一层层展开并随水流摆动，泛光把鳍的边缘晕开。
整条鱼没有模型与贴图，几何、着色与摆动全部在运行时算出来。

鼠标在桌面上移动时，它会朝光标方向转身、靠过去；不操作时就在给定范围内自己漫游。
默认构图刻意留白——大片空背景 + 居中的鱼，作为壁纸时不抢窗口内容。

## Lull 参数

清单提供 22 个参数：

| 分组 | 参数 |
| --- | --- |
| 游动 | `swim-speed`、`turn-rate`、`tail-beat` |
| 鱼鳍 | `fin-flow`、`fin-opacity`、`fin-detail`（高 / 中 / 低） |
| 外观 | `fish-scale`、`iridescence`、`gloss`、`pearl`、`peach` |
| 背景与光 | `bg-center`、`bg-edge`、`bloom`、`bloom-strength`、`exposure`、`camera-fov`、`camera-distance` |
| 互动 | `follow-mouse`、`follow-strength`、`roam-area` |
| 性能 | `render-scale`（0.5–1.5） |

改动即时生效，不需要重载壁纸；只有 `fin-detail` 会重建鱼鳍网格，因此带约 200ms 防抖。
`render-scale` 是最大的性能杠杆：它同时重设 renderer 与合成器的尺寸，降低后画面略软，
但构图与鱼的大小不变。

## 实现

- Three.js / WebGL 渲染，画布铺满视口；相机固定俯角，用 `camera-fov` / `camera-distance`
  推拉机位，而不是缩放画布。
- 鱼身用 `MeshPhysicalMaterial` 的虹彩通道（`iridescence` / `gloss`），鳍是自定义
  `ShaderMaterial`：透明度、褶皱与细微流动都在着色器里按顶点计算，`fin-flow` 直接驱动
  这层位移的强度。
- 后处理为 `EffectComposer` + `UnrealBloomPass`（`bloom` / `bloom-strength`）与 ACES 色调
  映射（`exposure`），背景是 `bg-center` → `bg-edge` 的两色渐变。
- 上游自带的 lil-gui 调试面板在宿主里被隐藏，参数只从 Lull 下发。
- 声明 `wallpaper.script` + `wallpaper.params` + `wallpaper.pointer`，运行在
  `sandbox="allow-scripts"` 的隔离 iframe 里，不加载远程资源，也不读取宿主 DOM 与本地存储。
- 开启「减少动态效果」时，游速被压到 0.2；壁纸被遮挡时停止推进画面，不空转。

## 性能与运行要求

- 清单声明 `performance.tier: high`、目标 60fps。默认 `fin-detail` 为高档，鱼鳍细分最多；
  低端核显可以先把 `fin-detail` 降到中或低，再降 `render-scale`。
- 需要 WebGL 2（Lull / WebView2 的默认图形栈）。
- 只针对单屏镜像模式声明；不做跨屏拼接。

## 来源与许可

- 作者：Holo Fish；源自 Holo Fish 1.0.3 的源工程（`lull/entry.ts`）。
- 本场景以 **CC BY 4.0** 发布，完整文本见目录内的 `LICENSE`。
- 包内包含 Three.js（MIT）、lil-gui（MIT）与 `@lull/scene-sdk`（Apache-2.0）；
  完整第三方声明见 `package/scenes/holo-fish/THIRD_PARTY_NOTICES.md`。

## 安装

下载 `.zip` → Lull **设置 → 扩展 → 从文件安装** → **壁纸 → 场景** 选择「Holo Fish」。
