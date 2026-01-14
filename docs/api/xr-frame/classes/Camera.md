---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html
title: "# Class: Camera"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / Camera

# [#](#Class-Camera) Class: Camera

相机组件，一般被代理到[XRCamera](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRCamera.html)元素。

## [#](#Hierarchy) Hierarchy

-   [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<[`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html)\>
    
    ↳ **`Camera`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#onUpdate)

### [#](#Properties) Properties

-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#priority)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#schema)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#EVENTS)

### [#](#Accessors) Accessors

-   [allowFeatures](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#allowFeatures)
-   [background](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#background)
-   [bgStates](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#bgStates)
-   [bgStatesClear](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#bgStatesClear)
-   [cullMask](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#cullMask)
-   [depth](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#depth)
-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#el)
-   [far](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#far)
-   [features](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#features)
-   [hdr](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#hdr)
-   [near](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#near)
-   [postProcess](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#postProcess)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#scene)
-   [target](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#target)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#version)

### [#](#Methods) Methods

-   [changeProjectMatrix](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#changeProjectMatrix)
-   [changeViewMatrix](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#changeViewMatrix)
-   [clearBackgroundRenderStates](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#clearBackgroundRenderStates)
-   [convertClipPositionToWorld](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#convertClipPositionToWorld)
-   [convertWorldPositionToClip](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#convertWorldPositionToClip)
-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#getData)
-   [setBackgroundRenderStates](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#setBackgroundRenderStates)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html#setDataOne)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new Camera**()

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
| `data` | [`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html) |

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
| `data` | [`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html) |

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
| `data` | [`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html) |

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
| `data` | [`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html) |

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
| `data` | [`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html) |
| `preData` | [`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html) |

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

详见[CameraSchema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#CameraSchema)。

#### [#](#Overrides-2) Overrides

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#schema)

* * *

### [#](#EVENTS) EVENTS

▪ `Static` **EVENTS**: `string`\[\] = `[]`

#### [#](#Inherited-from-7) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#EVENTS)

## [#](#Accessors-2) Accessors

### [#](#allowFeatures) allowFeatures

• `get` **allowFeatures**(): `string`\[\]

#### [#](#Returns-6) Returns

`string`\[\]

* * *

### [#](#background) background

• `get` **background**(): [`TCameraBackground`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#TCameraBackground)

#### [#](#Returns-7) Returns

[`TCameraBackground`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#TCameraBackground)

* * *

### [#](#bgStates) bgStates

• `get` **bgStates**(): `Object`

**`internal。`**

#### [#](#Returns-8) Returns

`Object`

* * *

### [#](#bgStatesClear) bgStatesClear

• `get` **bgStatesClear**(): `boolean`

**`internal。`**

#### [#](#Returns-9) Returns

`boolean`

* * *

### [#](#cullMask) cullMask

• `get` **cullMask**(): `number`

#### [#](#Returns-10) Returns

`number`

* * *

### [#](#depth) depth

• `get` **depth**(): `number`

相机深度。

#### [#](#Returns-11) Returns

`number`

* * *

### [#](#el) el

• `get` **el**(): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

挂载的元素。

#### [#](#Returns-12) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#far) far

• `get` **far**(): `number`

#### [#](#Returns-13) Returns

`number`

* * *

### [#](#features) features

• `get` **features**(): `Object`

当前渲染特性集合。

#### [#](#Returns-14) Returns

`Object`

* * *

### [#](#hdr) hdr

• `get` **hdr**(): `boolean`

#### [#](#Returns-15) Returns

`boolean`

* * *

### [#](#near) near

• `get` **near**(): `number`

#### [#](#Returns-16) Returns

`number`

* * *

### [#](#postProcess) postProcess

• `get` **postProcess**(): [`PostProcess`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PostProcess.html)\[\]

#### [#](#Returns-17) Returns

[`PostProcess`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/PostProcess.html)\[\]

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-18) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#target) target

• `get` **target**(): [`Transform`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html)

#### [#](#Returns-19) Returns

[`Transform`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html)

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-20) Returns

`number`

## [#](#Methods-2) Methods

### [#](#changeProjectMatrix) changeProjectMatrix

▸ **changeProjectMatrix**(`manual`, `mat4?`): `void`

修改projectMatrix的设置类型。

#### [#](#Parameters-6) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `manual` | `boolean` | 是否要设置为手动模式。 |
| `mat4?` | `Float32Array` | [`Matrix4`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Matrix4.html) | 手动模式下，要设置的值。 |

#### [#](#Returns-21) Returns

`void`

* * *

### [#](#changeViewMatrix) changeViewMatrix

▸ **changeViewMatrix**(`manual`, `mat4?`): `void`

修改viewMatrix的设置类型。

#### [#](#Parameters-7) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `manual` | `boolean` | 是否要设置为手动模式。 |
| `mat4?` | `Float32Array` | [`Matrix4`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Matrix4.html) | 手动模式下，要设置的值。 |

#### [#](#Returns-22) Returns

`void`

* * *

### [#](#clearBackgroundRenderStates) clearBackgroundRenderStates

▸ **clearBackgroundRenderStates**(): `void`

清空相机背景渲染状态。

#### [#](#Returns-23) Returns

`void`

* * *

### [#](#convertClipPositionToWorld) convertClipPositionToWorld

▸ **convertClipPositionToWorld**(`clipPos`, `dst?`): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

将齐次裁剪空间转换到世界坐标系位置。

#### [#](#Parameters-8) Parameters

| Name | Type |
| --- | --- |
| `clipPos` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |
| `dst?` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-24) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#convertWorldPositionToClip) convertWorldPositionToClip

▸ **convertWorldPositionToClip**(`worldPos`, `dst?`): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

将世界坐标系位置转换到齐次裁剪空间。

#### [#](#Parameters-9) Parameters

| Name | Type |
| --- | --- |
| `worldPos` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |
| `dst?` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-25) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): [`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html)\[`T`\]

获取一个当前值。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html) |

#### [#](#Parameters-10) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-26) Returns

[`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html)\[`T`\]

#### [#](#Inherited-from-8) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#getData)

* * *

### [#](#setBackgroundRenderStates) setBackgroundRenderStates

▸ **setBackgroundRenderStates**(`states`): `void`

修改相机背景的渲染状态。

#### [#](#Parameters-11) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `states` | `Object` | 同[Material.setRenderStates](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Material.html#setRenderStates) |

#### [#](#Returns-27) Returns

`void`

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-12) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<[`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html)\> |

#### [#](#Returns-28) Returns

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
| `T` | extends keyof [`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html) |

#### [#](#Parameters-13) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | [`ICameraData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraData.html)\[`T`\] |

#### [#](#Returns-29) Returns

`void`

#### [#](#Inherited-from-10) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setDataOne)
