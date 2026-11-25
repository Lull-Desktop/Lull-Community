# 折纸链条 / Fold

一条由纸张折成的嵌套链条，不断向发光的消失点翻折、后退。每一节纸片都从上一节的边角翻出，
并沿同一条曲线缩小；画面用 WebGPU 实时渲染，循环无缝播放。默认是夜间聚光灯效果，也可以在
Lull 设置里切到白天的白色工作室风格。

## Lull 参数

| 参数 | 默认 | 范围 | 说明 |
| --- | ---: | ---: | --- |
| `chains` | 16 | 1–16 | 环绕消失点的链条数量 |
| `spread` | 1.5 | 0–5 | 每条链的随机起步差异 |
| `seed` | 1 | 1–100 | 随机种子 |
| `camera-dolly` | 1.5 | 1–2.5 | 相机推拉；小于 1.5 前推，大于 1.5 后拉 |
| `camera-yaw` | 0 | -180–180 | 相机水平旋转（度） |
| `camera-pitch` | 0 | -60–60 | 相机俯仰（度） |
| `camera-roll` | 0 | -180–180 | 相机翻滚（度） |
| `theme` | night | night / day | 夜间聚光灯 / 日间工作室配色 |
| `curve-color` | `#0b0b0d` | 颜色 | 纸面曲线的墨水颜色 |

纸张厚度固定为立方体边长的 `0.012`，不对外提供参数。

## 实现

- 原作为 Yuri Artiukh 的 Codevember 2026 作品。
- 本版本增加了 Lull 场景适配层，场景画布铺满 Lull 视口，并按窗口大小自动调整相机与渲染器。
- 相机推拉、水平旋转、俯仰和翻滚都在渲染循环中实时计算，不需要重建场景。
- `theme` 会同时切换背景、地面、纸张、雾、环境光、太阳光与聚光灯。
- 纸张纹理和曲线图集在运行时程序化生成，包内没有外部贴图、模型或音频。
- 场景声明 `wallpaper.script` + `wallpaper.params`，运行在 Lull 的隔离 iframe 中；不访问网络，
  也不读取宿主 DOM。

## 性能与运行要求

- 需要 WebGPU；Lull/WebView2 必须能够取得可用的 GPU 适配器。
- 清单声明 `performance.tier: high`、目标 60fps；实际帧率取决于屏幕分辨率与 GPU。
- 画布跟随视口尺寸，没有固定 1024×1024 画布；高分屏下按设备像素比渲染。

## 来源与许可

- 原项目：[akella/codevember-2026](https://github.com/akella/codevember-2026)
- 作者：Yuri Artiukh
- 本场景以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 发布，署名 **Yuri Artiukh**。
- 包内包含 Three.js（MIT）与 `@lull/scene-sdk`（Apache-2.0）；完整第三方声明见包内的
  `THIRD_PARTY_NOTICES.md` 与 `LICENSE`。
- 纸张、曲线和光照均为程序化生成，没有需要单独授权的第三方素材。

## 安装

下载 `.zip` → Lull **设置 → 扩展 → 从文件安装** → **壁纸 → 场景** 选择「Fold」。