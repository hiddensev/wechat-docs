---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html
title: "# Class: Component<IData>"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / Component

# [#](#Class-Component-IData) Class: Component<IData>

组件，系统核心之一。

组件就是`wxml`的标签上写的那些`attribute`，比如`<xr-element transform="position: 1 1 1" />`中，`transform`就是一个组件，`position`是它的一个属性。 这些属性可以在`schema`中被定义，变化时会触发对应的生命周期。 自定义组件最后使用[registerComponent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#registerComponent)，组件的属性可以使用代理规则来简化，比如以上的标签可以简化为`<xr-element position="1 1 1" />`，详见[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)。

## [#](#Type-parameters) Type parameters

| Name | Description |
| --- | --- |
| `IData` | 组件数据的类型，应当和`schema`中一致，用于TS类型推断。 |

## [#](#Hierarchy) Hierarchy

-   **`Component`**
    
    ↳ [`Transform`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html)
    
    ↳ [`AssetLoad`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetLoad.html)
    
    ↳ [`Assets`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Assets.html)
    
    ↳ [`Camera`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html)
    
    ↳ [`GLTF`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTF.html)
    
    ↳ [`Light`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Light.html)
    
    ↳ [`AssetMaterial`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetMaterial.html)
    
    ↳ [`Mesh`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Mesh.html)
    
    ↳ [`Text`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Text.html)
    
    ↳ [`AssetRenderTexture`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetRenderTexture.html)
    
    ↳ [`Env`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Env.html)
    
    ↳ [`Animator`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animator.html)
    
    ↳ [`CameraOrbitControl`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html)
    
    ↳ [`ARTracker`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html)
    
    ↳ [`Shape`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)
    
    ↳ [`Rigidbody`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Rigidbody.html)
    
    ↳ [`ShapeInteract`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShapeInteract.html)
    
    ↳ [`ShapeGizmos`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShapeGizmos.html)
    
    ↳ [`AssetPostProcess`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetPostProcess.html)
    
    ↳ [`AssetsSystem`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AssetsSystem.html)
    
    ↳ [`NodeSystem`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/NodeSystem.html)
    
    ↳ [`TickSystem`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/TickSystem.html)
    
    ↳ [`AnimationSystem`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/AnimationSystem.html)
    
    ↳ [`VideoSystem`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoSystem.html)
    
    ↳ [`RenderSystem`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/RenderSystem.html)
    
    ↳ [`PhysicsSystem`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html)
    
    ↳ [`ARSystem`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARSystem.html)
    
    ↳ [`ShareSystem`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html)
    
    ↳ [`GizmoSystem`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GizmoSystem.html)
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onUpdate)

### [#](#Properties) Properties

-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#priority)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#schema)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#EVENTS)

### [#](#Accessors) Accessors

-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#el)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#scene)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#version)

### [#](#Methods) Methods

-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#getData)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setDataOne)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new Component**<`IData`\>()

#### [#](#Type-parameters-2) Type parameters

| Name |
| --- |
| `IData` |

## [#](#Events-2) Events

### [#](#onAdd) onAdd

▸ **onAdd**(`parent`, `data`): `void`

所挂载的`element`被挂载到场景时触发的回调。

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `parent` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |
| `data` | `IData` |

#### [#](#Returns) Returns

`void`

* * *

### [#](#onRelease) onRelease

▸ **onRelease**(`data`): `void`

从被挂载的`element`上被移除，或是`element`被销毁时，触发的回调。 一般用于释放持有的资源。

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `data` | `IData` |

#### [#](#Returns-2) Returns

`void`

* * *

### [#](#onRemove) onRemove

▸ **onRemove**(`parent`, `data`): `void`

所挂载的`element`从父节点`parent`被移除时，或者自己从`element`上被移除时，触发的回调。 一般用于消除功能的运作。 **如果一个组件的元素直接被销毁了，那这个组件就不会经历onRemove而是直接进入onRelease。**

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `parent` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |
| `data` | `IData` |

#### [#](#Returns-3) Returns

`void`

* * *

### [#](#onTick) onTick

▸ **onTick**(`deltaTime`, `data`): `void`

渲染每帧触发的回调。

#### [#](#Parameters-4) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `deltaTime` | `number` | 单位为毫秒(ms)。 |
| `data` | `IData` | \- |

#### [#](#Returns-4) Returns

`void`

* * *

### [#](#onUpdate) onUpdate

▸ **onUpdate**(`data`, `preData`): `void`

数据更新时触发的回调。

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `data` | `IData` |
| `preData` | `IData` |

#### [#](#Returns-5) Returns

`void`

## [#](#Properties-2) Properties

### [#](#priority) priority

• `Readonly` **priority**: `number`

自定义组件的更新优先级。

* * *

### [#](#schema) schema

• `Readonly` **schema**: [`IComponentSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IComponentSchema.html) = `{}`

自定义组件的`schema`。

* * *

### [#](#EVENTS) EVENTS

▪ `Static` **EVENTS**: `string`\[\] = `[]`

## [#](#Accessors-2) Accessors

### [#](#el) el

• `get` **el**(): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

挂载的元素。

#### [#](#Returns-6) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-7) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-8) Returns

`number`

## [#](#Methods-2) Methods

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): `IData`\[`T`\]

获取一个当前值。

#### [#](#Type-parameters-3) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends `string` | `number` | `symbol` |

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-9) Returns

`IData`\[`T`\]

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<`IData`\> |

#### [#](#Returns-10) Returns

`void`

* * *

### [#](#setDataOne) setDataOne

▸ **setDataOne**<`T`\>(`key`, `value`): `void`

设置一个数据。

#### [#](#Type-parameters-4) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends `string` | `number` | `symbol` |

#### [#](#Parameters-8) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | `IData`\[`T`\] |

#### [#](#Returns-11) Returns

`void`
