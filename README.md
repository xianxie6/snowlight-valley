# 雪夜环游 · Snowlight Valley

从冰湖起滑，钻过倒挂的星尖，沿着巨杉的树冠飞起来。一路经过玫瑰雪谷、灯笼小镇和极光，最后在雪山上看烟花。

[开始滑雪](https://xianxie6.github.io/snowlight-valley/)　·　[观看 1 分 42 秒短片](https://xianxie6.github.io/snowlight-valley/film/)　·　[下载 1080p 原片](https://github.com/xianxie6/snowlight-valley/releases/tag/v1.0.0)

![冰层下的圣诞树](public/film/ice.jpg)

## 怎样玩

按住「前进」、W 或 ↑ 出发。接近圣诞树时，雪板会自动离地，沿树冠盘旋。松手就能停在空中，拖动画面环视，滚轮或双指缩放。重新按住前进即可续滑。

| 按键 | 动作 |
| --- | --- |
| A / D | 入弯前转向 |
| S / 空格 | 减速 |
| F | 停下后看树或回正 |
| C | 切换跟随、第一人称和侧拍 |
| M | 开关环境音 |
| H | 隐藏或显示界面 |
| R | 回到起点 |

还可以[直接绕冰湖](https://xianxie6.github.io/snowlight-valley/?scene=ice)、[挑战旗门](https://xianxie6.github.io/snowlight-valley/?mode=race)，或[步行探索森林巨杉](https://xianxie6.github.io/snowlight-valley/?mode=explore)。

## 本地运行

使用支持 WebGL 2 的浏览器和 Node.js 22.12 或更高版本。

```sh
npm ci
npm run dev
npm test
npm run build -- --base=./
```

`npm run offline` 会生成可单独打开的互动版 HTML。网页版影片单独存放在 gh-pages 分支的 film/snowlight.mp4，可将它放到 public/film/ 后本地播放。游戏启动时无需加载影片。

## 制作

基于 Three.js 和 Vite。场景使用实例化树枝、粒子灯光、分层冰面和雪道曲线。互动版从滑雪者身后出发，绕冰湖一圈，半圈时升至顶视角。森林巨杉绕三圈，其余各绕两圈，短片使用独立的单圈航线。拍摄页在 scripts/film.html，镜头时间表在 scripts/film.js。

部分环境贴图来自 Poly Haven 的 [Snow 02](https://polyhaven.com/a/snow_02)、[Rock Face 03](https://polyhaven.com/a/rock_face_03) 和 [Wood Planks Dirt](https://polyhaven.com/a/wood_planks_dirt)。
