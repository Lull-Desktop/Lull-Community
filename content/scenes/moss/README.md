# 苔藓石 / Moss

Oscar Reutersvärd 的「不可能三角形」，由一颗颗约两厘米宽的鹅卵石搭成。石头依次滑向下一处，
一颗苔藓球在顶排石头上方跳跃；每次落地都会在光裸的石头上长出一簇苔藓，等球绕一圈回来时又
慢慢退去。石头、苔藓和每一片叶子都由代码生成，没有加载任何贴图或模型。

画面是一个可无缝循环的 WebGPU 场景，适合作为安静、偏自然质感的桌面壁纸。

## Lull 参数

| 参数 | 默认 | 范围 | 说明 |
| --- | ---: | ---: | --- |
| `height` | 1 | 0.3–2.5 | 苔藓高度 |
| `density` | 0.5 | 0.1–1 | 苔藓密度 |
| `growth` | 0.3 | 0.3–3 | 生长速度 |
| `life` | 7.224 | 3–8.6 | 苔藓寿命/退去时间 |
| `glow` | 1 | 0–3 | 透光强度 |

## 实现

- 原作为 Yuri Artiukh 的 Codevember 2026 作品，基于 Oscar Reutersvärd 的不可能图形。
- 石头、苔藓、叶片和苔藓球都是程序化几何与 shader 生成的，包内没有外部素材。
- 场景以固定循环前进：石头的错位、苔藓的生长与消退、苔藓球上弹簧状叶片的摆动都按时间函数
  计算，因此循环点没有跳变。
- 苔藓在落地后从落点向外生长，从边缘开始退去；不模拟粒子，也不保存中间状态。
- 本版本增加了 Lull 场景适配层，画布铺满 Lull 视口，参数实时生效。
- 场景声明 `wallpaper.script` + `wallpaper.params`，运行在 Lull 的隔离 iframe 中；不访问网络，
  也不读取宿主 DOM。

## 性能与运行要求

- 需要 WebGPU；Lull/WebView2 必须能够取得可用的 GPU 适配器。
- 原项目以约 3–9 百万三角形、在 2880×1800 下 60fps（M1 Max）为目标；低端 GPU 会先降低
  分辨率或帧率。清单声明 `performance.tier: medium`、目标 60fps。
- 画布跟随视口尺寸，并按设备像素比渲染。

## 来源与许可

- 原项目：[akella/codevember-2026](https://github.com/akella/codevember-2026)
- 作者：Yuri Artiukh
- 本场景以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 发布，署名 **Yuri Artiukh**。
- 包内包含 Three.js（MIT）与 `@lull/scene-sdk`（Apache-2.0）；完整第三方声明见包内的
  `THIRD_PARTY_NOTICES.md` 与 `LICENSE`。
- 原项目 README 提到的不可能图形概念来自 Oscar Reutersvärd；场景中的石头、苔藓和球体
  实现均为本项目代码，没有复制第三方模型或贴图。

## 安装

下载 `.zip` → Lull **设置 → 扩展 → 从文件安装** → **壁纸 → 场景** 选择「Moss」。