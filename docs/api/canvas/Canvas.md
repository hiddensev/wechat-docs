---
source: https://developers.weixin.qq.com/miniprogram/dev/api/canvas/Canvas.html
title: "# Canvas"
---
# [#](#Canvas) Canvas

> 基础库 2.7.0 开始支持，低版本需做[兼容处理](https://developers.weixin.qq.com/miniprogram/dev/framework/compatibility.html)。

> 相关文档: [画布指南](https://developers.weixin.qq.com/miniprogram/dev/framework/ability/canvas.html)、[canvas 组件介绍](https://developers.weixin.qq.com/miniprogram/dev/component/canvas.html)

Canvas 实例，可通过 [SelectorQuery](https://developers.weixin.qq.com/miniprogram/dev/api/wxml/SelectorQuery.html) 获取。

## [#](#属性) 属性

### [#](#number-width) number width

画布宽度

### [#](#number-height) number height

画布高度

## [#](#方法) 方法

### [#](#RenderingContext-Canvas-getContext-string-contextType) [RenderingContext Canvas.getContext(string contextType)](https://developers.weixin.qq.com/miniprogram/dev/api/canvas/Canvas.getContext.html)

该方法返回 Canvas 的绘图上下文

### [#](#Image-Canvas-createImage) [Image Canvas.createImage()](https://developers.weixin.qq.com/miniprogram/dev/api/canvas/Canvas.createImage.html)

创建一个图片对象。 支持在 2D Canvas 和 WebGL Canvas 下使用, 但不支持混用 2D 和 WebGL 的方法。

### [#](#ImageData-Canvas-createImageData) [ImageData Canvas.createImageData()](https://developers.weixin.qq.com/miniprogram/dev/api/canvas/Canvas.createImageData.html)

创建一个 ImageData 对象。仅支持在 2D Canvas 中使用。

### [#](#Path2D-Canvas-createPath2D-Path2D-path) [Path2D Canvas.createPath2D(Path2D path)](https://developers.weixin.qq.com/miniprogram/dev/api/canvas/Canvas.createPath2D.html)

创建 Path2D 对象

### [#](#number-Canvas-requestAnimationFrame-function-callback) [number Canvas.requestAnimationFrame(function callback)](https://developers.weixin.qq.com/miniprogram/dev/api/canvas/Canvas.requestAnimationFrame.html)

在下次进行重绘时执行。 支持在 2D Canvas 和 WebGL Canvas 下使用, 但不支持混用 2D 和 WebGL 的方法。

### [#](#Canvas-cancelAnimationFrame-number-requestID) [Canvas.cancelAnimationFrame(number requestID)](https://developers.weixin.qq.com/miniprogram/dev/api/canvas/Canvas.cancelAnimationFrame.html)

取消由 requestAnimationFrame 添加到计划中的动画帧请求。支持在 2D Canvas 和 WebGL Canvas 下使用, 但不支持混用 2D 和 WebGL 的方法。

### [#](#string-Canvas-toDataURL-string-type-number-encoderOptions) [string Canvas.toDataURL(string type, number encoderOptions)](https://developers.weixin.qq.com/miniprogram/dev/api/canvas/Canvas.toDataURL.html)

返回一个包含图片展示的 data URI 。可以使用 type 参数其类型，默认为 PNG 格式。

## [#](#示例代码) 示例代码

2D Canvas 示例 [在开发者工具中预览效果](https://developers.weixin.qq.com/s/SHfgCmmq7UcM "在开发者工具中预览效果")

WebGL 示例 [在开发者工具中预览效果](https://developers.weixin.qq.com/s/qEGUOqmf7T8z "在开发者工具中预览效果")
