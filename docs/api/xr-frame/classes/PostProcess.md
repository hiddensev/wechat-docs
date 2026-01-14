---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PostProcess.html
title: "# Class: PostProcess"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / PostProcess

# [#](#Class-PostProcess) Class: PostProcess

后处理资源。

一般由[AssetPostProcess](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetPostProcess.html)加载。

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PostProcess.html#constructor)

### [#](#Accessors) Accessors

-   [data](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PostProcess.html#data)
-   [isHDR](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PostProcess.html#isHDR)
-   [type](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PostProcess.html#type)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new PostProcess**(`_scene`, `options`)

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `_scene` | [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html) |
| `options` | [`IPostProcessOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IPostProcessOptions.html) |

## [#](#Accessors-2) Accessors

### [#](#data) data

• `get` **data**(): `Object`

数据，可以修改。

#### [#](#Returns) Returns

`Object`

* * *

### [#](#isHDR) isHDR

• `get` **isHDR**(): `boolean`

是否开启了HDR。

#### [#](#Returns-2) Returns

`boolean`

* * *

### [#](#type) type

• `get` **type**(): `string`

类型。

#### [#](#Returns-3) Returns

`string`
