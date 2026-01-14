---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html
title: "# Class: EnvData"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / EnvData

# [#](#Class-EnvData) Class: EnvData

环境数据资源，一般用[xr-frame-cli](https://github.com/wechat-miniprogram/xr-frame-cli)生成。

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html#constructor)

### [#](#Accessors) Accessors

-   [diffuseSH](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html#diffuseSH)
-   [hasDiffuse](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html#hasDiffuse)
-   [hasSpecular](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html#hasSpecular)
-   [skyboxMap](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html#skyboxMap)
-   [specularMap](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html#specularMap)
-   [specularMipmapCount](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html#specularMipmapCount)
-   [specularMipmaps](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html#specularMipmaps)
-   [specularRGBD](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html#specularRGBD)
-   [useHalfSkyMap](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html#useHalfSkyMap)

### [#](#Methods) Methods

-   [destroy](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html#destroy)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new EnvData**(`options`)

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `options` | [`IEnvDataOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvDataOptions.html) |

## [#](#Accessors-2) Accessors

### [#](#diffuseSH) diffuseSH

• `get` **diffuseSH**(): `Float32Array`

#### [#](#Returns) Returns

`Float32Array`

* * *

### [#](#hasDiffuse) hasDiffuse

• `get` **hasDiffuse**(): `boolean`

#### [#](#Returns-2) Returns

`boolean`

* * *

### [#](#hasSpecular) hasSpecular

• `get` **hasSpecular**(): `boolean`

#### [#](#Returns-3) Returns

`boolean`

* * *

### [#](#skyboxMap) skyboxMap

• `get` **skyboxMap**(): `default`

#### [#](#Returns-4) Returns

`default`

* * *

### [#](#specularMap) specularMap

• `get` **specularMap**(): `default`

#### [#](#Returns-5) Returns

`default`

* * *

### [#](#specularMipmapCount) specularMipmapCount

• `get` **specularMipmapCount**(): `number`

#### [#](#Returns-6) Returns

`number`

* * *

### [#](#specularMipmaps) specularMipmaps

• `get` **specularMipmaps**(): `boolean`

#### [#](#Returns-7) Returns

`boolean`

* * *

### [#](#specularRGBD) specularRGBD

• `get` **specularRGBD**(): `boolean`

#### [#](#Returns-8) Returns

`boolean`

* * *

### [#](#useHalfSkyMap) useHalfSkyMap

• `get` **useHalfSkyMap**(): `boolean`

#### [#](#Returns-9) Returns

`boolean`

## [#](#Methods-2) Methods

### [#](#destroy) destroy

▸ **destroy**(): `void`

#### [#](#Returns-10) Returns

`void`
