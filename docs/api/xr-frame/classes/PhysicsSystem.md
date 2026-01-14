---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html
title: "# Class: PhysicsSystem"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / PhysicsSystem

# [#](#Class-PhysicsSystem) Class: PhysicsSystem

物理系统，管理着场景中的所有[轮廓](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)和[刚体](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Rigidbody.html)。

## [#](#Hierarchy) Hierarchy

-   [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<[`IPhysicsSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IPhysicsSystemData.html)\>
    
    ↳ **`PhysicsSystem`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#onUpdate)

### [#](#Properties) Properties

-   [enableSimulation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#enableSimulation)
-   [fixedDeltaTime](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#fixedDeltaTime)
-   [maxPhysicsDeltaTime](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#maxPhysicsDeltaTime)
-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#priority)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#schema)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#EVENTS)

### [#](#Accessors) Accessors

-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#el)
-   [gravity](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#gravity)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#scene)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#version)

### [#](#Methods) Methods

-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#getData)
-   [ignoreLayerCollision](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#ignoreLayerCollision)
-   [raycast](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#raycast)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PhysicsSystem.html#setDataOne)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new PhysicsSystem**()

#### [#](#Overrides) Overrides

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#constructor)

## [#](#Events-2) Events

### [#](#onAdd) onAdd

▸ **onAdd**(): `void`

所挂载的`element`被挂载到场景时触发的回调。

#### [#](#Returns) Returns

`void`

#### [#](#Inherited-from) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onAdd)

* * *

### [#](#onRelease) onRelease

▸ **onRelease**(`data`): `void`

从被挂载的`element`上被移除，或是`element`被销毁时，触发的回调。 一般用于释放持有的资源。

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `data` | [`IPhysicsSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IPhysicsSystemData.html) |

#### [#](#Returns-2) Returns

`void`

#### [#](#Inherited-from-2) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onRelease)

* * *

### [#](#onRemove) onRemove

▸ **onRemove**(`parent`, `data`): `void`

所挂载的`element`从父节点`parent`被移除时，或者自己从`element`上被移除时，触发的回调。 一般用于消除功能的运作。 **如果一个组件的元素直接被销毁了，那这个组件就不会经历onRemove而是直接进入onRelease。**

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `parent` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |
| `data` | [`IPhysicsSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IPhysicsSystemData.html) |

#### [#](#Returns-3) Returns

`void`

#### [#](#Inherited-from-3) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onRemove)

* * *

### [#](#onTick) onTick

• **onTick**:

#### [#](#Inherited-from-4) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onTick)

* * *

### [#](#onUpdate) onUpdate

▸ **onUpdate**(`data`, `preData`): `void`

数据更新时触发的回调。

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `data` | [`IPhysicsSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IPhysicsSystemData.html) |
| `preData` | [`IPhysicsSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IPhysicsSystemData.html) |

#### [#](#Returns-4) Returns

`void`

#### [#](#Inherited-from-5) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onUpdate)

## [#](#Properties-2) Properties

### [#](#enableSimulation) enableSimulation

• **enableSimulation**: `boolean` = `false`

是否进行物理模拟。

* * *

### [#](#fixedDeltaTime) fixedDeltaTime

• **fixedDeltaTime**: `number` = `0.02`

* * *

### [#](#maxPhysicsDeltaTime) maxPhysicsDeltaTime

• **maxPhysicsDeltaTime**: `number` = `0.1`

* * *

### [#](#priority) priority

• `Readonly` **priority**: `number`

自定义组件的更新优先级。

#### [#](#Inherited-from-6) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#priority)

* * *

### [#](#schema) schema

• `Readonly` **schema**: [`IComponentSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IComponentSchema.html) = `{}`

自定义组件的`schema`。

#### [#](#Inherited-from-7) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#schema)

* * *

### [#](#EVENTS) EVENTS

▪ `Static` **EVENTS**: `string`\[\] = `[]`

#### [#](#Inherited-from-8) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#EVENTS)

## [#](#Accessors-2) Accessors

### [#](#el) el

• `get` **el**(): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

挂载的元素。

#### [#](#Returns-5) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#gravity) gravity

• `get` **gravity**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

全局重力。

**`default`** \[0, -9.8, 0\]

#### [#](#Returns-6) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

• `set` **gravity**(`v`): `void`

全局重力。

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `v` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-7) Returns

`void`

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-8) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-9) Returns

`number`

## [#](#Methods-2) Methods

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): [`IPhysicsSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IPhysicsSystemData.html)\[`T`\]

获取一个当前值。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends `never` |

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-10) Returns

[`IPhysicsSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IPhysicsSystemData.html)\[`T`\]

#### [#](#Inherited-from-9) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#getData)

* * *

### [#](#ignoreLayerCollision) ignoreLayerCollision

▸ **ignoreLayerCollision**(`layer1`, `layer2`, `ignore?`): `void`

设定某一对layer之间是否会发生碰撞。

#### [#](#Parameters-6) Parameters

| Name | Type | Default value | Description |
| --- | --- | --- | --- |
| `layer1` | `number` | `undefined` | \- |
| `layer2` | `number` | `undefined` | \- |
| `ignore` | `boolean` | `true` | `true`表示**不**碰撞。 |

#### [#](#Returns-11) Returns

`void`

* * *

### [#](#raycast) raycast

▸ **raycast**(`desc`): `boolean`

射线检测，判断给定射线是否与至少一个轮廓相交，并返回与**最近**的那个轮廓相交的信息。 返回的信息记录在desc.hit里，需要事先创建一个RaycastHit对象来负责接收。

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `desc` | [`RaycastDesc`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#RaycastDesc) |

#### [#](#Returns-12) Returns

`boolean`

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-8) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<[`IPhysicsSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IPhysicsSystemData.html)\> |

#### [#](#Returns-13) Returns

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
| `T` | extends `never` |

#### [#](#Parameters-9) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | [`IPhysicsSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IPhysicsSystemData.html)\[`T`\] |

#### [#](#Returns-14) Returns

`void`

#### [#](#Inherited-from-11) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setDataOne)
