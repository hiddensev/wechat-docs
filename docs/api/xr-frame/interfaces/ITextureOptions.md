---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html
title: "# Interface: ITextureOptions"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / ITextureOptions

# [#](#Interface-ITextureOptions) Interface: ITextureOptions

纹理资源[Texture](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#Texture)的创建参数。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [anisoLevel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#anisoLevel)
-   [generateMipmaps](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#generateMipmaps)
-   [height](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#height)
-   [magFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#magFilter)
-   [minFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#minFilter)
-   [mips](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#mips)
-   [offsets](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#offsets)
-   [pixelFormat](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#pixelFormat)
-   [slices](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#slices)
-   [source](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#source)
-   [type](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#type)
-   [width](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#width)
-   [wrapU](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#wrapU)
-   [wrapV](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#wrapV)
-   [wrapW](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureOptions.html#wrapW)

## [#](#Properties-2) Properties

### [#](#anisoLevel) anisoLevel

• `Optional` **anisoLevel**: `number`

各向异性等级。

* * *

### [#](#generateMipmaps) generateMipmaps

• `Optional` **generateMipmaps**: `boolean`

是否要自动生成`mipmaps`，仅对非压缩纹理有效。

* * *

### [#](#height) height

• `Optional` **height**: `number`

纹理高，如果`source`是`IImage`可以不传。

* * *

### [#](#magFilter) magFilter

• `Optional` **magFilter**: [`EFilterMode`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EFilterMode.html)

* * *

### [#](#minFilter) minFilter

• `Optional` **minFilter**: [`EFilterMode`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EFilterMode.html)

* * *

### [#](#mips) mips

• `Optional` **mips**: `number`

纹理有多少级`mipmap`。

* * *

### [#](#offsets) offsets

• `Optional` **offsets**: `Uint32Array`

当`source`为`Buffer`纹理并且拥有`mipmaps`之类的时，标记如何切割数据。 规则是: off1, size1, off2, size2......

* * *

### [#](#pixelFormat) pixelFormat

• `Optional` **pixelFormat**: [`ETextureFormat`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/ETextureFormat.html)

纹理的像素格式。

* * *

### [#](#slices) slices

• `Optional` **slices**: `number`

纹理有多少切片，比如立方体纹理就为`6`。

* * *

### [#](#source) source

• `Optional` **source**: `TTextureSource`\[\]

纹理数据源，如果是2D纹理，一般只能有一个元素。如果是`Buffer`类型数据，比如压缩纹理，则需要和`offsets`配合使用，一般用于`mipmaps`的场合。 如果是立方体纹理，则有六个元素。

* * *

### [#](#type) type

• `Optional` **type**: [`ETextureType`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/ETextureType.html)

纹理类型。

* * *

### [#](#width) width

• `Optional` **width**: `number`

纹理宽，如果`source`是`IImage`可以不传。

* * *

### [#](#wrapU) wrapU

• `Optional` **wrapU**: [`EWrapMode`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EWrapMode.html)

* * *

### [#](#wrapV) wrapV

• `Optional` **wrapV**: [`EWrapMode`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EWrapMode.html)

* * *

### [#](#wrapW) wrapW

• `Optional` **wrapW**: [`EWrapMode`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EWrapMode.html)
