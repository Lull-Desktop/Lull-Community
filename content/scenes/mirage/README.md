# Mirage · 幻景

一张穿过霓虹隧道的全息卡片：卡面在管壁的扫光里泛出油膜般的虹彩，隧道以固定速度向前推进，
纸牌每隔一段时间自动换一张。整段画面只有几何、着色与后处理，没有视频与序列帧。

默认构图刻意压得很暗——黑底 + 一条发光的隧道口，作为壁纸时不抢窗口内容。

## Lull 参数

| 分组 | 参数 |
| --- | --- |
| 渲染 | `render-quality`（高 / 中 / 低）、`frame-rate`（跟随显示器 / 60 / 30 FPS）、`render-dpi`（25–100%） |
| 观感 | `hologram-look`（光谱 / 油膜 / 红外）、`hologram-brightness`（0.1–1.5，默认 0.4） |
| 运动 | `tunnel-speed`（0–40 m/s，默认 14）、`card-auto-change` |
| 音频 | `audio-sensitivity`（0–6）、`kick-sensitivity`（0.5–3）、`kick-intensity`（0–8） |

改动即时生效，不需要重载壁纸。

Lull 播放音乐时，场景通过 `wallpaper.audio` 接收 `music` 来源的响度和频段数据。
低频鼓点驱动管壁扫光，高频点亮卡面。此功能需要宿主 API 5 或更高版本。

## 实现

- Three.js / WebGL 渲染，画布铺满视口；隧道与卡片都是程序化几何，卡片会在圆角立方体、
  二十面体、十二面体与 Suzanne 之间轮换（`card-auto-change`），Suzanne 的网格读自包内的
  `suzanne.obj`；`fingerprints.jpg` 作为玻璃表面的指纹污渍叠加，在卡面上留下类似手印的痕迹。
- 全息配色在着色器里按视角相位生成衍射光谱，`hologram-look` 切换的是三套色带参数
  （间距、二 / 三次谐波、色相偏移），不是换贴图；`hologram-brightness` 直接缩放发光项，
  不改变隧道结构。
- 运行在沙箱化 iframe 里，不加载远程资源，也不读取宿主 DOM 与本地存储。
- 参数通过 `wallpaper.params` 映射到场景内部的对应字段，改动无需重载壁纸。

## 性能与运行要求

- 清单声明中等性能档位和 30 FPS 目标，可通过渲染质量、帧率和画布渲染 DPI 调整开销。
- 需要 WebGL 2（Lull / WebView2 的默认图形栈）。
- 清单只针对 Windows 平台声明；没有申请 `wallpaper.sync`，多屏不保证同步。

## 来源与许可

- 作者：Jaume Sanchez Elias（[Codevember 2026 第 15 天](https://github.com/spite/codevember-2026)）。
- 本场景以 **MIT** 发布，完整文本见目录内的 `LICENSE`。
- 包内包含 Three.js（MIT）、guspira（MIT）与 `@lull/scene-sdk`（Apache-2.0）；
  完整第三方声明见 `package/scenes/mirage/THIRD_PARTY_NOTICES.md`。

## 安装

下载 `.zip` → Lull **设置 → 扩展 → 从文件安装** → **壁纸 → 场景** 选择「Mirage / 幻景」。
