---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeTouchEvent.html
title: "# Interface: IShapeTouchEvent"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IShapeTouchEvent

# [#](#Interface-IShapeTouchEvent) Interface: IShapeTouchEvent

`touch-shape`和`untouch-shape`事件的回调参数。

## [#](#Hierarchy) Hierarchy

-   **`IShapeTouchEvent`**
    
    ↳ [`IShapeDragEvent`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeDragEvent.html)
    

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [camera](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeTouchEvent.html#camera)
-   [dir](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeTouchEvent.html#dir)
-   [force](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeTouchEvent.html#force)
-   [origin](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeTouchEvent.html#origin)
-   [shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeTouchEvent.html#shape)
-   [target](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeTouchEvent.html#target)
-   [x](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeTouchEvent.html#x)
-   [y](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeTouchEvent.html#y)

## [#](#Properties-2) Properties

### [#](#camera) camera

• **camera**: [`Camera`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html)

渲染\*被选中的[轮廓](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)\*的相机。

* * *

### [#](#dir) dir

• **dir**: \[`number`, `number`, `number`\]

从[camera](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeTouchEvent.html#camera)投射出的射线的单位向量。

* * *

### [#](#force) force

• **force**: `number`

**`unimplemented`**

* * *

### [#](#origin) origin

• **origin**: \[`number`, `number`, `number`\]

[camera](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeTouchEvent.html#camera)在三维场景中的位置。

* * *

### [#](#shape) shape

• **shape**: [`Shape`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)<`any`\>

被选中的[轮廓](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)。

* * *

### [#](#target) target

• **target**: [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

\*被选中的[轮廓](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)\*所在的元素。

* * *

### [#](#x) x

• **x**: `number`

点击位置在二维canvas中的x坐标。

* * *

### [#](#y) y

• **y**: `number`

点击位置在二维canvas中的y坐标。
