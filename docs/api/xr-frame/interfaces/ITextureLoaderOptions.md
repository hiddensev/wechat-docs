---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureLoaderOptions.html
title: "# Interface: ITextureLoaderOptions"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / ITextureLoaderOptions

# [#](#Interface-ITextureLoaderOptions) Interface: ITextureLoaderOptions

[TextureLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/TextureLoader.html)可接受的自定义参数`schema`。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [anisoLevel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureLoaderOptions.html#anisoLevel)
-   [generateMipmaps](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureLoaderOptions.html#generateMipmaps)
-   [magFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureLoaderOptions.html#magFilter)
-   [minFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureLoaderOptions.html#minFilter)
-   [wrapU](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureLoaderOptions.html#wrapU)
-   [wrapV](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextureLoaderOptions.html#wrapV)

## [#](#Properties-2) Properties

### [#](#anisoLevel) anisoLevel

• `Optional` **anisoLevel**: `number`

各向异性系数。

**`default`** 1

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
