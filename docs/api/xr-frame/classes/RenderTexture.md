---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderTexture.html
title: "# Class: RenderTexture"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / RenderTexture

# [#](#Class-RenderTexture) Class: RenderTexture

渲染纹理组件，可作为{@link Camera.renderTarget}。

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderTexture.html#constructor)

### [#](#Properties) Properties

-   [isRenderTexture](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderTexture.html#isRenderTexture)

### [#](#Accessors) Accessors

-   [height](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderTexture.html#height)
-   [id](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderTexture.html#id)
-   [width](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderTexture.html#width)

### [#](#Methods) Methods

-   [IS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderTexture.html#IS)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new RenderTexture**(`_scene`, `options`)

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `_scene` | [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html) |
| `options` | [`IRenderTextureOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderTextureOptions.html) |

## [#](#Properties-2) Properties

### [#](#isRenderTexture) isRenderTexture

• `Readonly` **isRenderTexture**: `boolean` = `true`

## [#](#Accessors-2) Accessors

### [#](#height) height

• `get` **height**(): `number`

贴图高。

#### [#](#Returns) Returns

`number`

* * *

### [#](#id) id

• `get` **id**(): `number`

#### [#](#Returns-2) Returns

`number`

* * *

### [#](#width) width

• `get` **width**(): `number`

贴图宽。

#### [#](#Returns-3) Returns

`number`

## [#](#Methods-2) Methods

### [#](#IS) IS

▸ `Static` **IS**(`obj`): obj is RenderTexture

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `obj` | `any` |

#### [#](#Returns-4) Returns

obj is RenderTexture
