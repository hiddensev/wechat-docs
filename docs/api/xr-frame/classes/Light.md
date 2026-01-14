---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html
title: "# Class: Light"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / Light

# [#](#Class-Light) Class: Light

灯光组件，一般被代理到[XRLight](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRLight.html)元素。

注意整个场景只能存在一个`ambient`光源，第一个`directional`光源将会成为主光源，也只有这个光源能够产生阴影。 目前最多支持四个追加光源。

## [#](#Hierarchy) Hierarchy

-   [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<[`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html)\>
    
    ↳ **`Light`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#onUpdate)

### [#](#Properties) Properties

-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#priority)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#schema)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#EVENTS)

### [#](#Accessors) Accessors

-   [castShadow](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#castShadow)
-   [color](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#color)
-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#el)
-   [innerConeAngle](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#innerConeAngle)
-   [intensity](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#intensity)
-   [outerConeAngle](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#outerConeAngle)
-   [range](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#range)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#scene)
-   [shadowBias](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#shadowBias)
-   [shadowDistance](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#shadowDistance)
-   [type](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#type)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#version)

### [#](#Methods) Methods

-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#getData)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html#setDataOne)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new Light**()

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
| `data` | [`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html) |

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
| `data` | [`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html) |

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
| `data` | [`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html) |

#### [#](#Returns-3) Returns

`void`

#### [#](#Inherited-from-4) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onRemove)

* * *

### [#](#onTick) onTick

▸ **onTick**(`deltaTime`, `data`): `void`

渲染每帧触发的回调。

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `deltaTime` | `number` |
| `data` | [`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html) |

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
| `data` | [`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html) |
| `preData` | [`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html) |

#### [#](#Returns-5) Returns

`void`

#### [#](#Inherited-from-6) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onUpdate)

## [#](#Properties-2) Properties

### [#](#priority) priority

• `Readonly` **priority**: `number` = `200`

自定义组件的更新优先级。

#### [#](#Overrides) Overrides

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#priority)

* * *

### [#](#schema) schema

• `Readonly` **schema**: [`IComponentSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IComponentSchema.html)

详见[LightSchema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#LightSchema)。

#### [#](#Overrides-2) Overrides

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#schema)

* * *

### [#](#EVENTS) EVENTS

▪ `Static` **EVENTS**: `string`\[\] = `[]`

#### [#](#Inherited-from-7) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#EVENTS)

## [#](#Accessors-2) Accessors

### [#](#castShadow) castShadow

• `get` **castShadow**(): `boolean`

#### [#](#Returns-6) Returns

`boolean`

* * *

### [#](#color) color

• `get` **color**(): `number`\[\]

#### [#](#Returns-7) Returns

`number`\[\]

* * *

### [#](#el) el

• `get` **el**(): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

挂载的元素。

#### [#](#Returns-8) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#innerConeAngle) innerConeAngle

• `get` **innerConeAngle**(): `number`

#### [#](#Returns-9) Returns

`number`

* * *

### [#](#intensity) intensity

• `get` **intensity**(): `number`

#### [#](#Returns-10) Returns

`number`

* * *

### [#](#outerConeAngle) outerConeAngle

• `get` **outerConeAngle**(): `number`

#### [#](#Returns-11) Returns

`number`

* * *

### [#](#range) range

• `get` **range**(): `number`

#### [#](#Returns-12) Returns

`number`

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-13) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#shadowBias) shadowBias

• `get` **shadowBias**(): `number`

#### [#](#Returns-14) Returns

`number`

* * *

### [#](#shadowDistance) shadowDistance

• `get` **shadowDistance**(): `number`

#### [#](#Returns-15) Returns

`number`

* * *

### [#](#type) type

• `get` **type**(): `ELightType`

#### [#](#Returns-16) Returns

`ELightType`

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-17) Returns

`number`

## [#](#Methods-2) Methods

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): [`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html)\[`T`\]

获取一个当前值。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html) |

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-18) Returns

[`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html)\[`T`\]

#### [#](#Inherited-from-8) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#getData)

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<[`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html)\> |

#### [#](#Returns-19) Returns

`void`

#### [#](#Inherited-from-9) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setData)

* * *

### [#](#setDataOne) setDataOne

▸ **setDataOne**<`T`\>(`key`, `value`): `void`

设置一个数据。

#### [#](#Type-parameters-2) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html) |

#### [#](#Parameters-8) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | [`ILightData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ILightData.html)\[`T`\] |

#### [#](#Returns-20) Returns

`void`

#### [#](#Inherited-from-10) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setDataOne)
