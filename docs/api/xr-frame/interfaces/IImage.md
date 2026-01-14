---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html
title: "# Interface: IImage"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IImage

# [#](#Interface-IImage) Interface: IImage

引擎原生图片接口。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [autoRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html#autoRelease)
-   [data](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html#data)
-   [height](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html#height)
-   [localPath](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html#localPath)
-   [onerror](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html#onerror)
-   [onload](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html#onload)
-   [premultiplyAlpha](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html#premultiplyAlpha)
-   [src](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html#src)
-   [type](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html#type)
-   [width](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html#width)

## [#](#Properties-2) Properties

### [#](#autoRelease) autoRelease

• `Optional` **autoRelease**: `boolean`

对于`ArrayBuffer`创建的图片，第一次使用后是否要自动释放内存，在`xr-frame`中，默认自动释放。

* * *

### [#](#data) data

• `Optional` `Readonly` **data**: `ArrayBuffer` | `HTMLImageElement`

解码数据，视不同Backend而定。

* * *

### [#](#height) height

• **height**: `number`

图片高度。

* * *

### [#](#localPath) localPath

• `Optional` **localPath**: `string`

图片本地缓存地址，仅在微信内有用。

* * *

### [#](#onerror) onerror

• **onerror**: (`error`: `Error`) => `void`

#### [#](#Type-declaration) Type declaration

▸ (`error`): `void`

出错的回调。

##### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `error` | `Error` |

##### [#](#Returns) Returns

`void`

* * *

### [#](#onload) onload

• **onload**: () => `void`

#### [#](#Type-declaration-2) Type declaration

▸ (): `void`

加载完成的回调。

##### [#](#Returns-2) Returns

`void`

* * *

### [#](#premultiplyAlpha) premultiplyAlpha

• **premultiplyAlpha**: `boolean`

是否要预乘Alpha。

* * *

### [#](#src) src

• **src**: `string` | `ArrayBufferView` | `ArrayBuffer`

图片地址或者待解码的ArrayBuffer。

* * *

### [#](#type) type

• `Optional` **type**: `string`

图片源于ArrayBuffer时，传入的mimetype。

* * *

### [#](#width) width

• **width**: `number`

图片宽度。
