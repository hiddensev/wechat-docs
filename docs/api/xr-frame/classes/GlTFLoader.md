---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GlTFLoader.html
title: "# Class: GLTFLoader"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / GLTFLoader

# [#](#Class-GLTFLoader) Class: GLTFLoader

GLTF资源加载器，加载完毕后返回一个[GLTFModel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFModel.html)。

## [#](#Hierarchy) Hierarchy

-   [`AssetLoader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html)<[`GLTFModel`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFModel.html), [`IGLTFLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IGLTFLoaderOptions.html)\>
    
    ↳ **`GLTFLoader`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFLoader.html#constructor)

### [#](#Properties) Properties

-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFLoader.html#schema)

### [#](#Accessors) Accessors

-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFLoader.html#scene)

### [#](#Methods) Methods

-   [cancel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFLoader.html#cancel)
-   [getBuiltin](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFLoader.html#getBuiltin)
-   [load](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFLoader.html#load)
-   [release](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFLoader.html#release)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new GLTFLoader**(`_scene`, `type`)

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
| `params` | `IGLTFLoadData` |

#### [#](#Returns-2) Returns

`void`

#### [#](#Overrides-2) Overrides

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[cancel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#cancel)

* * *

### [#](#getBuiltin) getBuiltin

▸ **getBuiltin**(): { `assetId`: `string` ; `options`: [`IGLTFLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IGLTFLoaderOptions.html) ; `src`: `string` }\[\]

返回默认资源列表。 所有默认资源都是惰性加载的。

#### [#](#Returns-3) Returns

{ `assetId`: `string` ; `options`: [`IGLTFLoaderOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IGLTFLoaderOptions.html) ; `src`: `string` }\[\]

#### [#](#Inherited-from-2) Inherited from

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[getBuiltin](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#getBuiltin)

* * *

### [#](#load) load

▸ **load**(`param`, `callbacks`): `Promise`<`void`\>

加载一个资源，并根据情况执行`callbacks`中的回调。 **理论上必须要实现！**

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `param` | `IGLTFLoadData` |
| `callbacks` | `Object` |
| `callbacks.onError` | (`error`: `Error`) => `void` |
| `callbacks.onLoaded` | (`value`: [`GLTFModel`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFModel.html)) => `void` |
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
| `params` | `IGLTFLoadData` |
| `value` | [`GLTFModel`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFModel.html) |

#### [#](#Returns-5) Returns

`void`

#### [#](#Overrides-4) Overrides

[AssetLoader](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html).[release](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoader.html#release)
