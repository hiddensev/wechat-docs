---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html
title: "# Interface: IRenderStates"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IRenderStates

# [#](#Interface-IRenderStates) Interface: IRenderStates

支持定制的渲染状态。

大部分状态会定制的开发者应该看名字就懂，就不详细说明了。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [blendDst](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#blendDst)
-   [blendDstAlpha](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#blendDstAlpha)
-   [blendDstRGB](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#blendDstRGB)
-   [blendFunc](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#blendFunc)
-   [blendOn](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#blendOn)
-   [blendSrc](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#blendSrc)
-   [blendSrcAlpha](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#blendSrcAlpha)
-   [blendSrcRGB](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#blendSrcRGB)
-   [colorWrite](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#colorWrite)
-   [cullFace](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#cullFace)
-   [cullOn](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#cullOn)
-   [depthTestComp](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#depthTestComp)
-   [depthTestOn](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#depthTestOn)
-   [depthWrite](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#depthWrite)
-   [primitiveType](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#primitiveType)
-   [renderQueue](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#renderQueue)
-   [stencilComp](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#stencilComp)
-   [stencilFail](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#stencilFail)
-   [stencilPass](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#stencilPass)
-   [stencilReadMask](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#stencilReadMask)
-   [stencilRef](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#stencilRef)
-   [stencilTestOn](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#stencilTestOn)
-   [stencilWriteMask](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#stencilWriteMask)
-   [stencilZFail](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderStates.html#stencilZFail)

## [#](#Properties-2) Properties

### [#](#blendDst) blendDst

• `Optional` **blendDst**: [`EBlendFactor`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EBlendFactor.html)

不要使用，使用`blendDstRGB`。

* * *

### [#](#blendDstAlpha) blendDstAlpha

• `Optional` **blendDstAlpha**: [`EBlendFactor`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EBlendFactor.html)

* * *

### [#](#blendDstRGB) blendDstRGB

• `Optional` **blendDstRGB**: [`EBlendFactor`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EBlendFactor.html)

* * *

### [#](#blendFunc) blendFunc

• `Optional` **blendFunc**: [`EBlendEquation`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EBlendEquation.html)

* * *

### [#](#blendOn) blendOn

• `Optional` **blendOn**: `boolean`

* * *

### [#](#blendSrc) blendSrc

• `Optional` **blendSrc**: [`EBlendFactor`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EBlendFactor.html)

不要使用，使用`blendSrcRGB`。

* * *

### [#](#blendSrcAlpha) blendSrcAlpha

• `Optional` **blendSrcAlpha**: [`EBlendFactor`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EBlendFactor.html)

* * *

### [#](#blendSrcRGB) blendSrcRGB

• `Optional` **blendSrcRGB**: [`EBlendFactor`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EBlendFactor.html)

* * *

### [#](#colorWrite) colorWrite

• `Optional` **colorWrite**: `number`

在基础库版本`v2.31.1`以上支持。

* * *

### [#](#cullFace) cullFace

• `Optional` **cullFace**: [`ECullMode`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/ECullMode.html)

* * *

### [#](#cullOn) cullOn

• `Optional` **cullOn**: `boolean`

* * *

### [#](#depthTestComp) depthTestComp

• `Optional` **depthTestComp**: [`ECompareFunc`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/ECompareFunc.html)

* * *

### [#](#depthTestOn) depthTestOn

• `Optional` **depthTestOn**: `boolean`

* * *

### [#](#depthWrite) depthWrite

• `Optional` **depthWrite**: `boolean`

* * *

### [#](#primitiveType) primitiveType

• `Optional` **primitiveType**: [`EPrimitiveType`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EPrimitiveType.html)

* * *

### [#](#renderQueue) renderQueue

• `Optional` **renderQueue**: `number`

渲染队列，大于等于`2500`为透明物体，否则为非透明物体。

* * *

### [#](#stencilComp) stencilComp

• `Optional` **stencilComp**: [`ECompareFunc`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/ECompareFunc.html)

* * *

### [#](#stencilFail) stencilFail

• `Optional` **stencilFail**: [`EStencilOp`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EStencilOp.html)

* * *

### [#](#stencilPass) stencilPass

• `Optional` **stencilPass**: [`EStencilOp`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EStencilOp.html)

* * *

### [#](#stencilReadMask) stencilReadMask

• `Optional` **stencilReadMask**: `number`

* * *

### [#](#stencilRef) stencilRef

• `Optional` **stencilRef**: `number`

* * *

### [#](#stencilTestOn) stencilTestOn

• `Optional` **stencilTestOn**: `boolean`

* * *

### [#](#stencilWriteMask) stencilWriteMask

• `Optional` **stencilWriteMask**: `number`

* * *

### [#](#stencilZFail) stencilZFail

• `Optional` **stencilZFail**: [`EStencilOp`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EStencilOp.html)
