---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AtlasLoader.html
title: "# Class: AtlasLoader"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / AtlasLoader

# [#](#Class-AtlasLoader) Class: AtlasLoader

图集资源[Atlas](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Atlas.html)的加载器。

**`version`** 2.27.1

推荐使用[Shoebox](https://www.renderhjs.net/shoebox/)生成。

## [#](#Hierarchy) Hierarchy

-   [`AssetLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html)<[`Atlas`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Atlas.html), [`IAtlasLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IAtlasLoaderOptions.html)\>
    
    ↳ **`AtlasLoader`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AtlasLoader.html#constructor)

### [#](#Properties) Properties

-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AtlasLoader.html#schema)

### [#](#Accessors) Accessors

-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AtlasLoader.html#scene)

### [#](#Methods) Methods

-   [cancel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AtlasLoader.html#cancel)
-   [getBuiltin](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AtlasLoader.html#getBuiltin)
-   [load](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AtlasLoader.html#load)
-   [release](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AtlasLoader.html#release)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new AtlasLoader**(`_scene`, `type`)

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `_scene` | [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html) |
| `type` | `string` |

#### [#](#Inherited-from) Inherited from

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#constructor)

## [#](#Properties-2) Properties

### [#](#schema) schema

• `Readonly` **schema**: [`ILoaderOptionsSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILoaderOptionsSchema.html) = `{}`

和[Component.schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#schema)类似，指定解析Options的实际`schema`，对应于`ILoadOptions`。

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
| `params` | `IAssetLoadData`<[`IAtlasLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IAtlasLoaderOptions.html)\> |

#### [#](#Returns-2) Returns

`void`

#### [#](#Inherited-from-2) Inherited from

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[cancel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#cancel)

* * *

### [#](#getBuiltin) getBuiltin

▸ **getBuiltin**(): { `assetId`: `string` ; `options`: [`IAtlasLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IAtlasLoaderOptions.html) ; `src`: `string` }\[\]

返回默认资源列表。 所有默认资源都是惰性加载的。

#### [#](#Returns-3) Returns

{ `assetId`: `string` ; `options`: [`IAtlasLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IAtlasLoaderOptions.html) ; `src`: `string` }\[\]

#### [#](#Overrides-2) Overrides

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[getBuiltin](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#getBuiltin)

* * *

### [#](#load) load

▸ **load**(`params`, `callbacks`): `Promise`<`void`\>

加载一个资源，并根据情况执行`callbacks`中的回调。 **理论上必须要实现！**

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `params` | `IAtlasLoadData` |
| `callbacks` | `Object` |
| `callbacks.onError` | (`error`: `Error`) => `void` |
| `callbacks.onLoaded` | (`value`: [`Atlas`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Atlas.html)) => `void` |
| `callbacks.onLoading` | (`progress`: `number`) => `void` |

#### [#](#Returns-4) Returns

`Promise`<`void`\>

#### [#](#Overrides-3) Overrides

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[load](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#load)

* * *

### [#](#release) release

▸ **release**(`params`, `value`): `void`

释放资源时将会调用，用于自定义释放逻辑。

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `params` | `IAssetLoadData`<[`IAtlasLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IAtlasLoaderOptions.html)\> |
| `value` | [`Atlas`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Atlas.html) |

#### [#](#Returns-5) Returns

`void`

#### [#](#Inherited-from-3) Inherited from

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[release](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#release)
