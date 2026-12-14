# Mirage · 幻景

一张穿过霓虹隧道的全息卡片：卡面在管壁的扫光里泛出油膜般的虹彩，隧道以固定速度向前推进，
纸牌每隔一段时间自动换一张。整段画面只有几何、着色与后处理，没有视频与序列帧。

默认构图刻意压得很暗——黑底 + 一条发光的隧道口，作为壁纸时不抢窗口内容。

## Lull 参数

清单提供 7 个参数：

| 分组 | 参数 |
| --- | --- |
| 观感 | `hologram-look`（光谱 / 油膜 / 红外）、`hologram-brightness`（0.1–1.5，默认 0.4） |
| 运动 | `tunnel-speed`（0–40 m/s，默认 14）、`motion-blur`、`card-auto-change` |
| 音频 | `audio-sensitivity`（0–2）、`kick-intensity`（0–2） |

改动即时生效，不需要重载壁纸。

> `audio-sensitivity` / `kick-intensity` 需要宿主下发音频流。当前清单只声明
> `wallpaper.viewport` + `wallpaper.params` + `wallpaper.script`：上游包里的
> `wallpaper.audio` 能力与 `audio` 块不在本仓库 `schemas/scene.schema.json`
> 的能力枚举内，已按 schema 移除，因此这两个参数在 Lull 下不会产生音乐响应。

## 实现

- Three.js / WebGL 渲染，画布铺满视口；隧道与卡片都是程序化几何，卡片会在圆角立方体、
  二十面体、十二面体与 Suzanne 之间轮换（`card-auto-change`），Suzanne 的网格读自包内的
  `suzanne.obj`；`fingerprints.jpg` 作为玻璃表面的指纹污渍叠加，在卡面上留下类似手印的痕迹。
- 全息配色在着色器里按视角相位生成衍射光谱，`hologram-look` 切换的是三套色带参数
  （间距、二 / 三次谐波、色相偏移），不是换贴图；`hologram-brightness` 直接缩放发光项，
  不改变隧道结构。
- 渲染管线包含 TAA、泛光、曝光与运动模糊（`motion-blur`）；关闭运动模糊后画面更锐、拖影消失。
- 运行在沙箱化 iframe 里，不加载远程资源，也不读取宿主 DOM 与本地存储。
- 参数通过 `wallpaper.params` 映射到场景内部的对应字段，改动无需重载壁纸。

## 性能与运行要求

- 清单声明 `performance.tier: high`、目标 60fps；卡片与隧道都是轻量网格，
  主要开销在整屏后处理与运动模糊。
- 需要 WebGL 2（Lull / WebView2 的默认图形栈）。
- 清单只针对 Windows 平台声明；没有申请 `wallpaper.sync`，多屏不保证同步。

## 来源与许可

- 作者：Jaume Sanchez Elias（[Codevember 2026 第 15 天](https://github.com/spite/codevember-2026)）。
- 本场景以 **MIT** 发布，完整文本见目录内的 `LICENSE`。
- 包内包含 Three.js（MIT）、guspira（MIT）与 `@lull/scene-sdk`（Apache-2.0）；
  完整第三方声明见 `package/scenes/mirage/THIRD_PARTY_NOTICES.md`。

## 安装

下载 `.zip` → Lull **设置 → 扩展 → 从文件安装** → **壁纸 → 场景** 选择「Mirage / 幻景」。
