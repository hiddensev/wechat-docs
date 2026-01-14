---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IViewAction.html
title: "# Interface: IViewAction"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IViewAction

# [#](#Interface-IViewAction) Interface: IViewAction

对一个View进行清屏的操作。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [clearColor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IViewAction.html#clearColor)
-   [clearDepth](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IViewAction.html#clearDepth)
-   [clearStencil](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IViewAction.html#clearStencil)
-   [colorAction](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IViewAction.html#colorAction)
-   [depthAction](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IViewAction.html#depthAction)
-   [stencilAction](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IViewAction.html#stencilAction)

## [#](#Properties-2) Properties

### [#](#clearColor) clearColor

• `Optional` **clearColor**: \[`number`, `number`, `number`, `number`\]

用于清屏的颜色值。

**`default`** \[0,0,0,0\]

* * *

### [#](#clearDepth) clearDepth

• `Optional` **clearDepth**: `number`

用于清屏的深度值。

**`default`** 1

* * *

### [#](#clearStencil) clearStencil

• `Optional` **clearStencil**: `number`

用于清屏的模板值。

**`default`** 0

* * *

### [#](#colorAction) colorAction

• `Optional` **colorAction**: [`ELoadAction`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/ELoadAction.html)

颜色操作。

* * *

### [#](#depthAction) depthAction

• `Optional` **depthAction**: [`ELoadAction`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/ELoadAction.html)

深度操作。

* * *

### [#](#stencilAction) stencilAction

• `Optional` **stencilAction**: [`ELoadAction`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/ELoadAction.html)

模板操作。
