---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html
title: "# Class: Transform"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / Transform

# [#](#Class-Transform) Class: Transform

3D变换组件，作为场景中3D节点的根基，一般被代理到[XRNode](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html)元素。

## [#](#Hierarchy) Hierarchy

-   [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<[`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html)\>
    
    ↳ **`Transform`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#onUpdate)

### [#](#Properties) Properties

-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#priority)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#schema)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#EVENTS)

### [#](#Accessors) Accessors

-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#el)
-   [layer](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#layer)
-   [node](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#node)
-   [position](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#position)
-   [quaternion](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#quaternion)
-   [rotation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#rotation)
-   [scale](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#scale)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#scene)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#version)
-   [visible](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#visible)
-   [worldForward](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#worldForward)
-   [worldMatrix](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#worldMatrix)
-   [worldPosition](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#worldPosition)
-   [worldQuaternion](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#worldQuaternion)
-   [worldRight](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#worldRight)
-   [worldScale](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#worldScale)
-   [worldUp](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#worldUp)

### [#](#Methods) Methods

-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#getData)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#setDataOne)
-   [setLocalMatrix](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html#setLocalMatrix)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new Transform**()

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
| `data` | [`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html) |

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
| `data` | [`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html) |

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
| `data` | [`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html) |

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
| `data` | [`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html) | \- |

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
| `data` | [`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html) |
| `preData` | [`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html) |

#### [#](#Returns-5) Returns

`void`

#### [#](#Inherited-from-6) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onUpdate)

## [#](#Properties-2) Properties

### [#](#priority) priority

• `Readonly` **priority**: `number` = `100`

自定义组件的更新优先级。

#### [#](#Overrides) Overrides

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#priority)

* * *

### [#](#schema) schema

• `Readonly` **schema**: [`IComponentSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IComponentSchema.html)

详见[TransformSchema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#TransformSchema)。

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

### [#](#layer) layer

• `get` **layer**(): `number`

#### [#](#Returns-7) Returns

`number`

• `set` **layer**(`value`): `void`

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `value` | `number` |

#### [#](#Returns-8) Returns

`void`

* * *

### [#](#node) node

• `get` **node**(): `default`

#### [#](#Returns-9) Returns

`default`

* * *

### [#](#position) position

• `get` **position**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

#### [#](#Returns-10) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#quaternion) quaternion

• `get` **quaternion**(): [`Quaternion`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Quaternion.html)

#### [#](#Returns-11) Returns

[`Quaternion`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Quaternion.html)

* * *

### [#](#rotation) rotation

• `get` **rotation**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

注意如果这里直接修改，使用**弧度**。

#### [#](#Returns-12) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#scale) scale

• `get` **scale**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

#### [#](#Returns-13) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-14) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-15) Returns

`number`

* * *

### [#](#visible) visible

• `get` **visible**(): `boolean`

#### [#](#Returns-16) Returns

`boolean`

• `set` **visible**(`value`): `void`

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `value` | `boolean` |

#### [#](#Returns-17) Returns

`void`

* * *

### [#](#worldForward) worldForward

• `get` **worldForward**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

获取世界前向向量，**注意不可修改**。

#### [#](#Returns-18) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#worldMatrix) worldMatrix

• `get` **worldMatrix**(): [`Matrix4`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Matrix4.html)

获取世界矩阵，**注意不可修改**。

#### [#](#Returns-19) Returns

[`Matrix4`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Matrix4.html)

* * *

### [#](#worldPosition) worldPosition

• `get` **worldPosition**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

获取世界绝对位移，**注意不可修改**。

#### [#](#Returns-20) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#worldQuaternion) worldQuaternion

• `get` **worldQuaternion**(): [`Quaternion`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Quaternion.html)

获取世界绝对旋转，**注意不可修改**。

#### [#](#Returns-21) Returns

[`Quaternion`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Quaternion.html)

* * *

### [#](#worldRight) worldRight

• `get` **worldRight**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

获取世界右向向量，**注意不可修改**。

#### [#](#Returns-22) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#worldScale) worldScale

• `get` **worldScale**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

获取世界绝对缩放，**注意不可修改**。

#### [#](#Returns-23) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#worldUp) worldUp

• `get` **worldUp**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

获取世界上向向量，**注意不可修改**。

#### [#](#Returns-24) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

## [#](#Methods-2) Methods

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): [`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html)\[`T`\]

获取一个当前值。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html) |

#### [#](#Parameters-8) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-25) Returns

[`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html)\[`T`\]

#### [#](#Inherited-from-8) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#getData)

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-9) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<[`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html)\> |

#### [#](#Returns-26) Returns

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
| `T` | extends keyof [`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html) |

#### [#](#Parameters-10) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | [`ITransformData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITransformData.html)\[`T`\] |

#### [#](#Returns-27) Returns

`void`

#### [#](#Inherited-from-10) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setDataOne)

* * *

### [#](#setLocalMatrix) setLocalMatrix

▸ **setLocalMatrix**(`mat`): `void`

直接设置本地矩阵。

#### [#](#Parameters-11) Parameters

| Name | Type |
| --- | --- |
| `mat` | [`Matrix4`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Matrix4.html) |

#### [#](#Returns-28) Returns

`void`
