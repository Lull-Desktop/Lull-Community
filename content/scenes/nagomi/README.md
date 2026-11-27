# Nagomi · 锦鲤池

自上而下俯瞰的一方锦鲤池：锦鲤在荷叶与浮萍之间游动，偶尔聚到光标附近；涟漪、水流、天光与
蝴蝶都由代码实时生成，没有加载贴图、模型或视频。

每条鱼都不是在播放录好的动画，而是每帧按「保持距离、追向目标、缓慢转向、身体与尾巴顺势弯曲」
几条规则重新计算位置与姿态。这种程序化动画让池塘每次打开都不完全一样，也没有循环接缝；
水面、荷花的轻微摆动与鱼群的游动都是连续演算的结果。

## Lull 参数

清单提供 27 个常用参数，按主题分成几组：

| 分组 | 参数 |
| --- | --- |
| 氛围 | `lull.weather`（晴朗 / 深潭清澈 / 阴天 / 薄雾 / 黄昏 / 月光 / 雨天）、`lull.rain` |
| 性能 | `lull.frame-rate`（原始 / 60 / 30 / 20）、`render.resolution`（1–4） |
| 互动 | `lull.pointer-call`、`lull.pointer-interval`、`ripples.touch-strength` |
| 锦鲤 | `koi.count`、`koi.chase-speed`、`koi.shadow-opacity`、`tinyfish.schools` |
| 水体 | `water.clarity`、`water.currents`、`water.flow-speed`、`water.flow-opacity`、`water.distortion`、`water.tint` |
| 池底与植物 | `pond.shallow-color`、`pond.deep-color`、`pond.edge-darkening`、`lotus.leaves`、`lotus.flowers`、`duckweed.patches`、`butterflies.count` |
| 高级 | `lull.advanced`：JSON 文本，可覆盖其余全部底层设置（字段见源仓库 `docs/lull-parameters.md`） |

参数改动即时生效，不需要重载壁纸。`lull.advanced` 里的未知路径、类型错误与越界数值会被丢弃并
在日志里提示，不会因为一个笔误让画面变黑。

## 实现

- Three.js / WebGL 正交俯视渲染，画布铺满整个视口；逻辑池塘尺寸由视口换算，超宽屏得到更宽的
  池塘，而不是左右黑边。
- 锦鲤、小鱼群、荷叶、荷花、浮萍与蝴蝶全部是程序化几何与着色器，包内没有外部图片或模型。
- 天气预设会一次性改写池底、水体与锦鲤阴影的一组底层取值；水流、折射、涟漪与阴影随参数热更。
- Lull 只下发移动通道的指针采样：光标移动时鱼群聚拢并激起涟漪，可用 `lull.pointer-call` 关闭。
- 开启「减少动态效果」时降到 20fps 并停用指针反应；壁纸被遮挡时暂停循环，不空转。
- 声明 `wallpaper.script` + `wallpaper.params` + `wallpaper.pointer`，运行在
  `sandbox="allow-scripts"` 的隔离 iframe 中，不访问网络，也不读取宿主 DOM 与本地存储。

## 性能与运行要求

- 清单声明 `performance.tier: high`、目标 30fps；`render.resolution` 是最大的性能杠杆：
  默认 4 在 1080p 屏幕上为原生清晰度，降到 2 或 1 可明显降低填充率开销而不影响池面布局。
- 画布跟随视口与设备像素比尺寸，支持镜像、独立与跨屏三种多显示器模式。
- 需要 WebGL 2（Lull / WebView2 的默认图形栈）。

## 来源与许可

- 原项目：[msk1039/procedural-koi-threejs](https://github.com/msk1039/procedural-koi-threejs)
- 作者：Mayank Kadam
- 本场景以 **PolyForm Noncommercial 1.0.0** 发布，完整文本见包内的 `LICENSE`；使用前请确认符合
  非商业条款。
- 包内包含 Three.js（MIT）与 `@lull/scene-sdk`（Apache-2.0）；完整的第三方声明与来源
  见 `package/scenes/nagomi/THIRD_PARTY_NOTICES.md`。

## 安装

下载 `.zip` → Lull **设置 → 扩展 → 从文件安装** → **壁纸 → 场景** 选择「Nagomi · 锦鲤池」。