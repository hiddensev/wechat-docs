---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTextureLoader.html
title: "# Class: VideoTextureLoader"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / VideoTextureLoader

# [#](#Class-VideoTextureLoader) Class: VideoTextureLoader

视频纹理资源[VideoTexture](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html)的加载器。

## [#](#Hierarchy) Hierarchy

-   [`AssetLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html)<[`VideoTexture`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html), [`IVideoTextureLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureLoaderOptions.html)\>
    
    ↳ **`VideoTextureLoader`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTextureLoader.html#constructor)

### [#](#Properties) Properties

-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTextureLoader.html#schema)

### [#](#Accessors) Accessors

-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTextureLoader.html#scene)

### [#](#Methods) Methods

-   [cancel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTextureLoader.html#cancel)
-   [getBuiltin](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTextureLoader.html#getBuiltin)
-   [load](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTextureLoader.html#load)
-   [release](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTextureLoader.html#release)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new VideoTextureLoader**(`_scene`, `type`)

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `_scene` | [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html) |
| `type` | `string` |

#### [#](#Inherited-from) Inherited from

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#constructor)

## [#](#Properties-2) Properties

### [#](#schema) schema

• `Readonly` **schema**: [`ILoaderOptionsSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILoaderOptionsSchema.html)

详见[IVideoTextureLoaderOptions](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureLoaderOptions.html)。

#### [#](#Overrides) Overrides

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#schema)

## [#](#Accessors-2) Accessors

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前资源所属场景的实例。

#### [#](#Returns) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

## [#](#Methods-2) Methods

### [#](#cancel) cancel

▸ **cancel**(`params`): `void`

取消加载特定资源。一般不需要自己编写逻辑，而是使用`entity.canceled`在加载终点丢弃。 注意`entity.canceled`是在这里赋值的，所以一般继承请务必先执行`super.cancel()`！

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `params` | `IAssetLoadData`<[`IVideoTextureLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureLoaderOptions.html)\> |

#### [#](#Returns-2) Returns

`void`

#### [#](#Inherited-from-2) Inherited from

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[cancel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#cancel)

* * *

### [#](#getBuiltin) getBuiltin

▸ **getBuiltin**(): { `assetId`: `string` ; `options`: [`IVideoTextureLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureLoaderOptions.html) ; `src`: `string` }\[\]

返回默认资源列表。 所有默认资源都是惰性加载的。

#### [#](#Returns-3) Returns

{ `assetId`: `string` ; `options`: [`IVideoTextureLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureLoaderOptions.html) ; `src`: `string` }\[\]

#### [#](#Inherited-from-3) Inherited from

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[getBuiltin](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#getBuiltin)

* * *

### [#](#load) load

▸ **load**(`params`, `callbacks`): `Promise`<`void`\>

加载一个资源，并根据情况执行`callbacks`中的回调。 **理论上必须要实现！**

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `params` | `IVideoTextureLoadData` |
| `callbacks` | `Object` |
| `callbacks.onError` | (`error`: `Error`) => `void` |
| `callbacks.onLoaded` | (`value`: [`VideoTexture`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html)) => `void` |
| `callbacks.onLoading` | (`progress`: `number`) => `void` |

#### [#](#Returns-4) Returns

`Promise`<`void`\>

#### [#](#Overrides-2) Overrides

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[load](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#load)

* * *

### [#](#release) release

▸ **release**(`params`, `value`): `void`

释放资源时将会调用，用于自定义释放逻辑。

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `params` | `IVideoTextureLoadData` |
| `value` | [`VideoTexture`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html) |

#### [#](#Returns-5) Returns

`void`

#### [#](#Overrides-3) Overrides

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[release](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#release)
