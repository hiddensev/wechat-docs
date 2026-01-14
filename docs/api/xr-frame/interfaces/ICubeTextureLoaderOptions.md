---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICubeTextureLoaderOptions.html
title: "# Interface: ICubeTextureLoaderOptions"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / ICubeTextureLoaderOptions

# [#](#Interface-ICubeTextureLoaderOptions) Interface: ICubeTextureLoaderOptions

[CubeTextureLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CubeTextureLoader.html)可接受的自定义参数`schema`。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [anisoLevel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICubeTextureLoaderOptions.html#anisoLevel)
-   [faces](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICubeTextureLoaderOptions.html#faces)
-   [generateMipmaps](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICubeTextureLoaderOptions.html#generateMipmaps)
-   [magFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICubeTextureLoaderOptions.html#magFilter)
-   [minFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICubeTextureLoaderOptions.html#minFilter)
-   [wrapU](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICubeTextureLoaderOptions.html#wrapU)
-   [wrapV](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICubeTextureLoaderOptions.html#wrapV)
-   [wrapW](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICubeTextureLoaderOptions.html#wrapW)

## [#](#Properties-2) Properties

### [#](#anisoLevel) anisoLevel

• **anisoLevel**: `number`

各向异性系数。

**`default`** 1

* * *

### [#](#faces) faces

• **faces**: `string`\[\]

顺序为 left right top bottom front back。

* * *

### [#](#generateMipmaps) generateMipmaps

• `Optional` **generateMipmaps**: `boolean`

是否要生成mipmaps。

**`default`** false

* * *

### [#](#magFilter) magFilter

• `Optional` **magFilter**: `number`

magFilter，值为数字，见[EFilterMode](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EFilterMode.html)。 默认值依据纹理是否POT而定。

* * *

### [#](#minFilter) minFilter

• `Optional` **minFilter**: `number`

minFilter，值为数字，见[EFilterMode](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EFilterMode.html)。 默认值依据纹理是否POT而定。

* * *

### [#](#wrapU) wrapU

• `Optional` **wrapU**: `number`

wrapU，值为数字，见[EWrapMode](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EWrapMode.html)。

**`default`** 2

* * *

### [#](#wrapV) wrapV

• `Optional` **wrapV**: `number`

wrapV，值为数字，见[EWrapMode](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EWrapMode.html)。

**`default`** 2

* * *

### [#](#wrapW) wrapW

• `Optional` **wrapW**: `number`

wrapW，值为数字，见[EWrapMode](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EWrapMode.html)。

**`default`** 2
