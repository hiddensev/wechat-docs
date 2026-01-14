---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html
title: "# Class: RenderSystem"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / RenderSystem

# [#](#Class-RenderSystem) Class: RenderSystem

渲染系统，负责整个场景渲染的管理。

## [#](#Hierarchy) Hierarchy

-   [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<[`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html)\>
    
    ↳ **`RenderSystem`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#onUpdate)

### [#](#Properties) Properties

-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#priority)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#schema)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#EVENTS)

### [#](#Accessors) Accessors

-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#el)
-   [renderGraph](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#renderGraph)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#scene)
-   [shadowColor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#shadowColor)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#version)

### [#](#Methods) Methods

-   [changeFeatures](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#changeFeatures)
-   [changeMacros](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#changeMacros)
-   [disableInstance](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#disableInstance)
-   [enableInstance](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#enableInstance)
-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#getData)
-   [getFeature](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#getFeature)
-   [getMacro](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#getMacro)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#setDataOne)
-   [useRenderGraph](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html#useRenderGraph)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new RenderSystem**()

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
| `data` | [`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html) |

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
| `data` | [`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html) |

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
| `data` | [`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html) |

#### [#](#Returns-3) Returns

`void`

#### [#](#Inherited-from-4) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onRemove)

* * *

### [#](#onTick) onTick

▸ **onTick**(): `void`

渲染每帧触发的回调。

#### [#](#Returns-4) Returns

`void`

#### [#](#Inherited-from-5) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onTick)

* * *

### [#](#onUpdate) onUpdate

▸ **onUpdate**(`data`, `preData`): `void`

数据更新时触发的回调。

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `data` | [`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html) |
| `preData` | [`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html) |

#### [#](#Returns-5) Returns

`void`

#### [#](#Inherited-from-6) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onUpdate)

## [#](#Properties-2) Properties

### [#](#priority) priority

• `Readonly` **priority**: `number` = `400`

自定义组件的更新优先级。

#### [#](#Overrides) Overrides

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#priority)

* * *

### [#](#schema) schema

• `Readonly` **schema**: [`IComponentSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IComponentSchema.html)

详见[RenderSystemSchema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#RenderSystemSchema)。

#### [#](#Overrides-2) Overrides

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#schema)

* * *

### [#](#EVENTS) EVENTS

▪ `Static` **EVENTS**: `string`\[\] = `[]`

#### [#](#Inherited-from-7) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#EVENTS)

## [#](#Accessors-2) Accessors

### [#](#el) el

• `get` **el**(): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

挂载的元素。

#### [#](#Returns-6) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#renderGraph) renderGraph

• `get` **renderGraph**(): `default`<`any`\>

当前正在使用的RenderGraph。

#### [#](#Returns-7) Returns

`default`<`any`\>

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-8) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#shadowColor) shadowColor

• `get` **shadowColor**(): `number`\[\]

#### [#](#Returns-9) Returns

`number`\[\]

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-10) Returns

`number`

## [#](#Methods-2) Methods

### [#](#changeFeatures) changeFeatures

▸ **changeFeatures**(`features`): `void`

修改全局渲染特性。

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `features` | `Object` |

#### [#](#Returns-11) Returns

`void`

* * *

### [#](#changeMacros) changeMacros

▸ **changeMacros**(`macros`): `void`

修改全局宏信息。

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `macros` | `Object` |

#### [#](#Returns-12) Returns

`void`

* * *

### [#](#disableInstance) disableInstance

▸ **disableInstance**(): `void`

关闭全局GPU实例化。

#### [#](#Returns-13) Returns

`void`

* * *

### [#](#enableInstance) enableInstance

▸ **enableInstance**(): `void`

开启全局GPU实例化。

#### [#](#Returns-14) Returns

`void`

* * *

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): [`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html)\[`T`\]

获取一个当前值。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html) |

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-15) Returns

[`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html)\[`T`\]

#### [#](#Inherited-from-8) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#getData)

* * *

### [#](#getFeature) getFeature

▸ **getFeature**(`key`): `string` | `number` | `boolean`

获取全局渲染特性。

#### [#](#Parameters-8) Parameters

| Name | Type |
| --- | --- |
| `key` | `string` |

#### [#](#Returns-16) Returns

`string` | `number` | `boolean`

* * *

### [#](#getMacro) getMacro

▸ **getMacro**(`key`): `string` | `number` | `boolean`

获取全局宏信息。

#### [#](#Parameters-9) Parameters

| Name | Type |
| --- | --- |
| `key` | `string` |

#### [#](#Returns-17) Returns

`string` | `number` | `boolean`

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-10) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<[`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html)\> |

#### [#](#Returns-18) Returns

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
| `T` | extends keyof [`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html) |

#### [#](#Parameters-11) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | [`IRenderSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRenderSystemData.html)\[`T`\] |

#### [#](#Returns-19) Returns

`void`

#### [#](#Inherited-from-10) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setDataOne)

* * *

### [#](#useRenderGraph) useRenderGraph

▸ **useRenderGraph**(`rg`): `void`

使用某个RenderGraph，默认会使用内置的`ForwardBaseRG`。

#### [#](#Parameters-12) Parameters

| Name | Type |
| --- | --- |
| `rg` | `default`<`any`\> |

#### [#](#Returns-20) Returns

`void`
