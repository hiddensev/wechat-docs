---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html
title: "# Class: Env"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / Env

# [#](#Class-Env) Class: Env

一般被代理到[XRARTracker](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRARTracker.html)元素。

## [#](#Hierarchy) Hierarchy

-   [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<[`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html)\>
    
    ↳ **`Env`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#onUpdate)

### [#](#Properties) Properties

-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#priority)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#schema)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#EVENTS)

### [#](#Accessors) Accessors

-   [diffuseExp](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#diffuseExp)
-   [diffuseSH](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#diffuseSH)
-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#el)
-   [hasDiffuse](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#hasDiffuse)
-   [hasSpecular](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#hasSpecular)
-   [isSky2D](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#isSky2D)
-   [isSkyRT](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#isSkyRT)
-   [rotation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#rotation)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#scene)
-   [skyMap](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#skyMap)
-   [specularExp](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#specularExp)
-   [specularMap](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#specularMap)
-   [specularMipmapCount](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#specularMipmapCount)
-   [specularMipmaps](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#specularMipmaps)
-   [specularRGBD](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#specularRGBD)
-   [useHalfSkyMap](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#useHalfSkyMap)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#version)

### [#](#Methods) Methods

-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#getData)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html#setDataOne)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new Env**()

#### [#](#Inherited-from) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#constructor)

## [#](#Events-2) Events

### [#](#onAdd) onAdd

▸ **onAdd**(`parent`, `data`): `void`

所挂载的`element`被挂载到场景时触发的回调。

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `parent` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |
| `data` | [`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html) |

#### [#](#Returns) Returns

`void`

#### [#](#Inherited-from-2) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onAdd)

* * *

### [#](#onRelease) onRelease

▸ **onRelease**(`data`): `void`

从被挂载的`element`上被移除，或是`element`被销毁时，触发的回调。 一般用于释放持有的资源。

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `data` | [`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html) |

#### [#](#Returns-2) Returns

`void`

#### [#](#Inherited-from-3) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onRelease)

* * *

### [#](#onRemove) onRemove

▸ **onRemove**(`parent`, `data`): `void`

所挂载的`element`从父节点`parent`被移除时，或者自己从`element`上被移除时，触发的回调。 一般用于消除功能的运作。 **如果一个组件的元素直接被销毁了，那这个组件就不会经历onRemove而是直接进入onRelease。**

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `parent` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |
| `data` | [`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html) |

#### [#](#Returns-3) Returns

`void`

#### [#](#Inherited-from-4) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onRemove)

* * *

### [#](#onTick) onTick

▸ **onTick**(`deltaTime`, `data`): `void`

渲染每帧触发的回调。

#### [#](#Parameters-4) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `deltaTime` | `number` | 单位为毫秒(ms)。 |
| `data` | [`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html) | \- |

#### [#](#Returns-4) Returns

`void`

#### [#](#Inherited-from-5) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onTick)

* * *

### [#](#onUpdate) onUpdate

▸ **onUpdate**(`data`, `preData`): `void`

数据更新时触发的回调。

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `data` | [`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html) |
| `preData` | [`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html) |

#### [#](#Returns-5) Returns

`void`

#### [#](#Inherited-from-6) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onUpdate)

## [#](#Properties-2) Properties

### [#](#priority) priority

• `Readonly` **priority**: `number`

自定义组件的更新优先级。

#### [#](#Inherited-from-7) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#priority)

* * *

### [#](#schema) schema

• `Readonly` **schema**: [`IComponentSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IComponentSchema.html)

详见[EnvSchema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#EnvSchema)。

#### [#](#Overrides) Overrides

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#schema)

* * *

### [#](#EVENTS) EVENTS

▪ `Static` **EVENTS**: `string`\[\] = `[]`

#### [#](#Inherited-from-8) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#EVENTS)

## [#](#Accessors-2) Accessors

### [#](#diffuseExp) diffuseExp

• `get` **diffuseExp**(): `number`

#### [#](#Returns-6) Returns

`number`

* * *

### [#](#diffuseSH) diffuseSH

• `get` **diffuseSH**(): `Float32Array`

#### [#](#Returns-7) Returns

`Float32Array`

* * *

### [#](#el) el

• `get` **el**(): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

挂载的元素。

#### [#](#Returns-8) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#hasDiffuse) hasDiffuse

• `get` **hasDiffuse**(): `boolean`

#### [#](#Returns-9) Returns

`boolean`

* * *

### [#](#hasSpecular) hasSpecular

• `get` **hasSpecular**(): `boolean`

#### [#](#Returns-10) Returns

`boolean`

* * *

### [#](#isSky2D) isSky2D

• `get` **isSky2D**(): `boolean`

#### [#](#Returns-11) Returns

`boolean`

* * *

### [#](#isSkyRT) isSkyRT

• `get` **isSkyRT**(): `boolean`

#### [#](#Returns-12) Returns

`boolean`

* * *

### [#](#rotation) rotation

• `get` **rotation**(): `number`

#### [#](#Returns-13) Returns

`number`

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-14) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#skyMap) skyMap

• `get` **skyMap**(): `default`

#### [#](#Returns-15) Returns

`default`

* * *

### [#](#specularExp) specularExp

• `get` **specularExp**(): `number`

#### [#](#Returns-16) Returns

`number`

* * *

### [#](#specularMap) specularMap

• `get` **specularMap**(): `default`

#### [#](#Returns-17) Returns

`default`

* * *

### [#](#specularMipmapCount) specularMipmapCount

• `get` **specularMipmapCount**(): `number`

#### [#](#Returns-18) Returns

`number`

* * *

### [#](#specularMipmaps) specularMipmaps

• `get` **specularMipmaps**(): `boolean`

#### [#](#Returns-19) Returns

`boolean`

* * *

### [#](#specularRGBD) specularRGBD

• `get` **specularRGBD**(): `boolean`

#### [#](#Returns-20) Returns

`boolean`

* * *

### [#](#useHalfSkyMap) useHalfSkyMap

• `get` **useHalfSkyMap**(): `boolean`

#### [#](#Returns-21) Returns

`boolean`

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-22) Returns

`number`

## [#](#Methods-2) Methods

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): [`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html)\[`T`\]

获取一个当前值。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html) |

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-23) Returns

[`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html)\[`T`\]

#### [#](#Inherited-from-9) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#getData)

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<[`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html)\> |

#### [#](#Returns-24) Returns

`void`

#### [#](#Inherited-from-10) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setData)

* * *

### [#](#setDataOne) setDataOne

▸ **setDataOne**<`T`\>(`key`, `value`): `void`

设置一个数据。

#### [#](#Type-parameters-2) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html) |

#### [#](#Parameters-8) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | [`IEnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEnvData.html)\[`T`\] |

#### [#](#Returns-25) Returns

`void`

#### [#](#Inherited-from-11) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setDataOne)
