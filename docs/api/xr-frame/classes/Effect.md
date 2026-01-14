---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Effect.html
title: "# Class: Effect"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / Effect

# [#](#Class-Effect) Class: Effect

特效资源，定义了渲染所需的大部分参数，被[Material](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Material.html)所引用。

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Effect.html#constructor)

### [#](#Properties) Properties

-   [description](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Effect.html#description)

### [#](#Accessors) Accessors

-   [name](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Effect.html#name)
-   [passCount](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Effect.html#passCount)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Effect.html#scene)

### [#](#Methods) Methods

-   [warmUp](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Effect.html#warmUp)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new Effect**(`_scene`, `description`)

根据特效配置生成特效资源。 **注意，不建议自己创建，请使用`scene.createEffect`。**

#### [#](#Parameters) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `_scene` | [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html) | \- |
| `description` | [`IEffectAsset`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEffectAsset.html) | 配置。 |

## [#](#Properties-2) Properties

### [#](#description) description

• `Readonly` **description**: [`IEffectAsset`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEffectAsset.html)

## [#](#Accessors-2) Accessors

### [#](#name) name

• `get` **name**(): `string`

获取名称。

#### [#](#Returns) Returns

`string`

* * *

### [#](#passCount) passCount

• `get` **passCount**(): `number`

有几个Pass。

#### [#](#Returns-2) Returns

`number`

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

获取场景实例。

#### [#](#Returns-3) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

## [#](#Methods-2) Methods

### [#](#warmUp) warmUp

▸ **warmUp**(): `boolean`

预编译

#### [#](#Returns-4) Returns

`boolean`
