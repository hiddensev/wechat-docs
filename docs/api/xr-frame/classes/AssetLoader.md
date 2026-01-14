---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html
title: "# Class: AssetLoader<T, ILoadOptions>"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / AssetLoader

# [#](#Class-AssetLoader-T-ILoadOptions) Class: AssetLoader<T, ILoadOptions>

资源加载器的基类，配合[AssetsSystem](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetsSystem.html)使用。 在基础库版本**v2.29.2**以上导出。

## [#](#Type-parameters) Type parameters

| Name | Description |
| --- | --- |
| `T` | 加载资源的类型。 |
| `ILoadOptions` | 可接受额外配置的类型。 |

## [#](#Hierarchy) Hierarchy

-   **`AssetLoader`**
    
    ↳ [`TextureLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/TextureLoader.html)
    
    ↳ [`ImageLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ImageLoader.html)
    
    ↳ [`CubeTextureLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CubeTextureLoader.html)
    
    ↳ [`VideoTextureLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTextureLoader.html)
    
    ↳ [`EnvDataLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvDataLoader.html)
    
    ↳ [`GLTFLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFLoader.html)
    
    ↳ [`KeyframeLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/KeyframeLoader.html)
    
    ↳ [`RawLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RawLoader.html)
    
    ↳ [`AtlasLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AtlasLoader.html)
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#constructor)

### [#](#Properties) Properties

-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#schema)

### [#](#Accessors) Accessors

-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#scene)

### [#](#Methods) Methods

-   [cancel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#cancel)
-   [getBuiltin](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#getBuiltin)
-   [load](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#load)
-   [release](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#release)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new AssetLoader**<`T`, `ILoadOptions`\>(`_scene`, `type`)

#### [#](#Type-parameters-2) Type parameters

| Name |
| --- |
| `T` |
| `ILoadOptions` |

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `_scene` | [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html) |
| `type` | `string` |

## [#](#Properties-2) Properties

### [#](#schema) schema

• `Readonly` **schema**: [`ILoaderOptionsSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILoaderOptionsSchema.html) = `{}`

和[Component.schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#schema)类似，指定解析Options的实际`schema`，对应于`ILoadOptions`。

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
| `params` | `IAssetLoadData`<`ILoadOptions`\> |

#### [#](#Returns-2) Returns

`void`

* * *

### [#](#getBuiltin) getBuiltin

▸ **getBuiltin**(): { `assetId`: `string` ; `options`: `ILoadOptions` ; `src`: `string` }\[\]

返回默认资源列表。 所有默认资源都是惰性加载的。

#### [#](#Returns-3) Returns

{ `assetId`: `string` ; `options`: `ILoadOptions` ; `src`: `string` }\[\]

* * *

### [#](#load) load

▸ **load**(`data`, `callbacks`): `void`

加载一个资源，并根据情况执行`callbacks`中的回调。 **理论上必须要实现！**

#### [#](#Parameters-3) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `data` | `IAssetLoadData`<`ILoadOptions`\> | \- |
| `callbacks` | `Object` | 开发者需要在加载进度更新时执行`onLoading`，在加载完成时执行`onLoaded`，在加载出错是执行`onError` |
| `callbacks.onError` | (`error`: `Error`) => `void` | \- |
| `callbacks.onLoaded` | (`result`: `T`, `localPath?`: `string`) => `void` | \- |
| `callbacks.onLoading` | (`progress`: `number`) => `void` | \- |

#### [#](#Returns-4) Returns

`void`

* * *

### [#](#release) release

▸ **release**(`params`, `value`): `void`

释放资源时将会调用，用于自定义释放逻辑。

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `params` | `IAssetLoadData`<`ILoadOptions`\> |
| `value` | `T` |

#### [#](#Returns-5) Returns

`void`
