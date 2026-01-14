---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFModel.html
title: "# Class: GLTFModel"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / GLTFModel

# [#](#Class-GLTFModel) Class: GLTFModel

加载完毕的GLTF模型，可以在节点下创建[GLTF组件](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTF.html)来将其实例化。

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFModel.html#constructor)

### [#](#Properties) Properties

-   [jsonRaw](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFModel.html#jsonRaw)

### [#](#Methods) Methods

-   [createFromBuffer](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFModel.html#createFromBuffer)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new GLTFModel**(`_scene`, `model`)

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `_scene` | [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html) |
| `model` | `GLTFRootLoaded` |

## [#](#Properties-2) Properties

### [#](#jsonRaw) jsonRaw

• `Readonly` **jsonRaw**: `object`

如果IGLTFLoaderOptions里开启了preserveRaw，则会将原始json保存下来。

## [#](#Methods-2) Methods

### [#](#createFromBuffer) createFromBuffer

▸ `Static` **createFromBuffer**(`scene`, `buffer`, `options`): `Promise`<[`GLTFModel`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFModel.html)\>

使用GLB文件加载而成的buffer，来生成GLTF模型。

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `scene` | [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html) |
| `buffer` | `ArrayBuffer` |
| `options` | [`IGLTFLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IGLTFLoaderOptions.html) |

#### [#](#Returns) Returns

`Promise`<[`GLTFModel`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFModel.html)\>
