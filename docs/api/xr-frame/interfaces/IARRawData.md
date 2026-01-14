---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARRawData.html
title: "# Interface: IARRawData"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IARRawData

# [#](#Interface-IARRawData) Interface: IARRawData

AR追踪原始数据。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [height](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARRawData.html#height)
-   [intrinsics](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARRawData.html#intrinsics)
-   [timestamp](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARRawData.html#timestamp)
-   [uvBuffer](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARRawData.html#uvBuffer)
-   [viewMatrix](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARRawData.html#viewMatrix)
-   [width](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARRawData.html#width)
-   [yBuffer](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARRawData.html#yBuffer)

## [#](#Properties-2) Properties

### [#](#height) height

• **height**: `number`

当前相机帧画面高度。

* * *

### [#](#intrinsics) intrinsics

• **intrinsics**: `Float32Array`

当前相机帧内参矩阵。

* * *

### [#](#timestamp) timestamp

• **timestamp**: `number`

该帧生成时间，单位是纳秒(ns)。 在版本`v2.30.1`之后支持。

* * *

### [#](#uvBuffer) uvBuffer

• **uvBuffer**: `ArrayBuffer`

当前相机帧画面`uv`通道，yuv420。

* * *

### [#](#viewMatrix) viewMatrix

• **viewMatrix**: `Float32Array`

当前相机帧视图矩阵。

* * *

### [#](#width) width

• **width**: `number`

当前相机帧画面宽度。

* * *

### [#](#yBuffer) yBuffer

• **yBuffer**: `ArrayBuffer`

当前相机帧画面`y`通道，yuv420。
