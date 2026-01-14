---
source: https://developers.weixin.qq.com/miniprogram/dev/api/canvas/CanvasGradient.html
title: "# CanvasGradient"
---
# [#](#CanvasGradient) CanvasGradient

> 相关文档: [旧版画布迁移指南](https://developers.weixin.qq.com/miniprogram/dev/framework/ability/canvas-legacy-migration.html)、[canvas 组件介绍](https://developers.weixin.qq.com/miniprogram/dev/component/canvas.html)

渐变对象

## [#](#方法) 方法

### [#](#CanvasGradient-addColorStop-number-stop-string-color) [CanvasGradient.addColorStop(number stop, string color)](https://developers.weixin.qq.com/miniprogram/dev/api/canvas/CanvasGradient.addColorStop.html)

添加颜色的渐变点。小于最小 stop 的部分会按最小 stop 的 color 来渲染，大于最大 stop 的部分会按最大 stop 的 color 来渲染
