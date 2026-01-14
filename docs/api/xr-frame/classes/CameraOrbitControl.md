---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html
title: "# Class: CameraOrbitControl"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / CameraOrbitControl

# [#](#Class-CameraOrbitControl) Class: CameraOrbitControl

## [#](#Hierarchy) Hierarchy

-   [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<[`ICameraOrbitControlData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraOrbitControlData.html)\>
    
    ↳ **`CameraOrbitControl`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#onUpdate)

### [#](#Properties) Properties

-   [dampingFactor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#dampingFactor)
-   [enableDamping](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#enableDamping)
-   [isEnabled](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#isEnabled)
-   [isLockMove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#isLockMove)
-   [isLockRotate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#isLockRotate)
-   [isLockX](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#isLockX)
-   [isLockY](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#isLockY)
-   [isLockZoom](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#isLockZoom)
-   [panMax](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#panMax)
-   [panMin](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#panMin)
-   [panSpeed](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#panSpeed)
-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#priority)
-   [rotateSpeed](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#rotateSpeed)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#schema)
-   [zoomMax](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#zoomMax)
-   [zoomMin](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#zoomMin)
-   [zoomSpeed](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#zoomSpeed)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#EVENTS)

### [#](#Accessors) Accessors

-   [damping](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#damping)
-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#el)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#scene)
-   [target](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#target)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#version)

### [#](#Methods) Methods

-   [disable](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#disable)
-   [enable](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#enable)
-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#getData)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/CameraOrbitControl.html#setDataOne)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new CameraOrbitControl**()

#### [#](#Inherited-from) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#constructor)

## [#](#Events-2) Events

### [#](#onAdd) onAdd

▸ **onAdd**(`parent`, `data`): `void`

添加到世界，继承请先`super.onAdd()`。

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `parent` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |
| `data` | [`ICameraOrbitControlData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraOrbitControlData.html) |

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
| `data` | [`ICameraOrbitControlData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraOrbitControlData.html) |

#### [#](#Returns-2) Returns

`void`

#### [#](#Inherited-from-3) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onRelease)

* * *

### [#](#onRemove) onRemove

▸ **onRemove**(): `void`

销毁，继承请先`super.onUpdate()`。

#### [#](#Returns-3) Returns

`void`

#### [#](#Inherited-from-4) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onRemove)

* * *

### [#](#onTick) onTick

▸ **onTick**(`deltaTime`, `data`): `void`

渲染每帧触发的回调。

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `deltaTime` | `number` |
| `data` | [`ICameraOrbitControlData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraOrbitControlData.html) |

#### [#](#Returns-4) Returns

`void`

#### [#](#Inherited-from-5) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onTick)

* * *

### [#](#onUpdate) onUpdate

▸ **onUpdate**(`data`): `void`

每一帧更新，继承请先`super.onUpdate()`。

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `data` | [`ICameraOrbitControlData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraOrbitControlData.html) |

#### [#](#Returns-5) Returns

`void`

#### [#](#Inherited-from-6) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onUpdate)

## [#](#Properties-2) Properties

### [#](#dampingFactor) dampingFactor

• **dampingFactor**: `number` = `0.1`

阻尼系数。

* * *

### [#](#enableDamping) enableDamping

• **enableDamping**: `boolean` = `true`

开启阻尼缓动。

* * *

### [#](#isEnabled) isEnabled

• **isEnabled**: `boolean` = `false`

是否已经开启。

* * *

### [#](#isLockMove) isLockMove

• **isLockMove**: `boolean` = `false`

是否锁定移动。

* * *

### [#](#isLockRotate) isLockRotate

• **isLockRotate**: `boolean` = `false`

是否锁定旋转。

* * *

### [#](#isLockX) isLockX

• **isLockX**: `boolean` = `false`

是否锁定横向旋转。

* * *

### [#](#isLockY) isLockY

• **isLockY**: `boolean` = `false`

是否锁定纵向旋转。

* * *

### [#](#isLockZoom) isLockZoom

• **isLockZoom**: `boolean` = `false`

是否锁定缩放。

* * *

### [#](#panMax) panMax

• **panMax**: [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

允许的最大平移边界。

* * *

### [#](#panMin) panMin

• **panMin**: [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

允许的最小平移边界。

* * *

### [#](#panSpeed) panSpeed

• **panSpeed**: `number` = `1`

平移速度。

* * *

### [#](#priority) priority

• `Readonly` **priority**: `number`

自定义组件的更新优先级。

#### [#](#Inherited-from-7) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#priority)

* * *

### [#](#rotateSpeed) rotateSpeed

• **rotateSpeed**: `number` = `1`

旋转速度。

* * *

### [#](#schema) schema

• `Readonly` **schema**: [`IComponentSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IComponentSchema.html)

详见[CameraOrbitControlSchema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#CameraOrbitControlSchema)。

#### [#](#Overrides) Overrides

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#schema)

* * *

### [#](#zoomMax) zoomMax

• **zoomMax**: `number`

允许的最大缩放值。

* * *

### [#](#zoomMin) zoomMin

• **zoomMin**: `number` = `-Infinity`

允许的最小缩放值。

* * *

### [#](#zoomSpeed) zoomSpeed

• **zoomSpeed**: `number` = `1`

缩放速度。

* * *

### [#](#EVENTS) EVENTS

▪ `Static` **EVENTS**: `string`\[\] = `[]`

#### [#](#Inherited-from-8) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#EVENTS)

## [#](#Accessors-2) Accessors

### [#](#damping) damping

• `get` **damping**(): `boolean`

当前是否正在缓动。

#### [#](#Returns-6) Returns

`boolean`

* * *

### [#](#el) el

• `get` **el**(): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

挂载的元素。

#### [#](#Returns-7) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-8) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#target) target

• `get` **target**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

获取当前目标。

#### [#](#Returns-9) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-10) Returns

`number`

## [#](#Methods-2) Methods

### [#](#disable) disable

▸ **disable**(): `void`

关闭控制器。

#### [#](#Returns-11) Returns

`void`

* * *

### [#](#enable) enable

▸ **enable**(): `void`

启动控制器。

#### [#](#Returns-12) Returns

`void`

* * *

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): [`ICameraOrbitControlData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraOrbitControlData.html)\[`T`\]

获取一个当前值。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`ICameraOrbitControlData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraOrbitControlData.html) |

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-13) Returns

[`ICameraOrbitControlData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraOrbitControlData.html)\[`T`\]

#### [#](#Inherited-from-9) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#getData)

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<[`ICameraOrbitControlData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraOrbitControlData.html)\> |

#### [#](#Returns-14) Returns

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
| `T` | extends keyof [`ICameraOrbitControlData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraOrbitControlData.html) |

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | [`ICameraOrbitControlData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICameraOrbitControlData.html)\[`T`\] |

#### [#](#Returns-15) Returns

`void`

#### [#](#Inherited-from-11) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setDataOne)
