---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html
title: "# Class: ARTracker"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / ARTracker

# [#](#Class-ARTracker) Class: ARTracker

AR追踪组件，配合[ARSystem](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARSystem.html)和[Camera](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Camera.html)的`isARCamera`属性一起使用。 一般被代理到[XRARTracker](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRARTracker.html)元素。

其提供了追踪的能力，节点将会自动同步识别到的追踪目标的位置和旋转，

## [#](#Hierarchy) Hierarchy

-   [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<[`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html)\>
    
    ↳ **`ARTracker`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#onUpdate)

### [#](#Properties) Properties

-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#priority)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#schema)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#EVENTS)

### [#](#Accessors) Accessors

-   [arActive](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#arActive)
-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#el)
-   [errorMessage](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#errorMessage)
-   [gesture](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#gesture)
-   [mode](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#mode)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#scene)
-   [score](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#score)
-   [state](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#state)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#version)

### [#](#Methods) Methods

-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#getData)
-   [getPosition](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#getPosition)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ARTracker.html#setDataOne)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new ARTracker**()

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
| `data` | [`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html) |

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
| `data` | [`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html) |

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
| `data` | [`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html) |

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
| `data` | [`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html) | \- |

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
| `data` | [`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html) |
| `preData` | [`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html) |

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

详见[ARTrackSchema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#ARTrackSchema)。

#### [#](#Overrides) Overrides

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#schema)

* * *

### [#](#EVENTS) EVENTS

▪ `Static` **EVENTS**: `string`\[\]

#### [#](#Overrides-2) Overrides

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#EVENTS)

## [#](#Accessors-2) Accessors

### [#](#arActive) arActive

• `get` **arActive**(): `boolean`

是否已经检测到了目标。

#### [#](#Returns-6) Returns

`boolean`

* * *

### [#](#el) el

• `get` **el**(): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

挂载的元素。

#### [#](#Returns-7) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#errorMessage) errorMessage

• `get` **errorMessage**(): `string`

如果为错误状态，错误信息。

**`version`** v2.29.1

#### [#](#Returns-8) Returns

`string`

* * *

### [#](#gesture) gesture

• `get` **gesture**(): `number`

在`Hand`模式下，手势分类，正常`0~18`，无效为`-1`。

#### [#](#Returns-9) Returns

`number`

* * *

### [#](#mode) mode

• `get` **mode**(): [`TTrackMode`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#TTrackMode)

跟踪模式。

#### [#](#Returns-10) Returns

[`TTrackMode`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#TTrackMode)

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-11) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#score) score

• `get` **score**(): `number`

`Body`/`Hand`模式下，获取当前的置信度。 一般为`0~1`。

#### [#](#Returns-12) Returns

`number`

* * *

### [#](#state) state

• `get` **state**(): [`EARTrackerState`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EARTrackerState.html)

当前识别状态。

**`version`** v2.29.1

#### [#](#Returns-13) Returns

[`EARTrackerState`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EARTrackerState.html)

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-14) Returns

`number`

## [#](#Methods-2) Methods

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): [`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html)\[`T`\]

获取一个当前值。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html) |

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-15) Returns

[`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html)\[`T`\]

#### [#](#Inherited-from-8) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#getData)

* * *

### [#](#getPosition) getPosition

▸ **getPosition**(`point`, `output?`, `relativeToTracker?`): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

在`Face`/`Body`/`Hand`模式下，获取某个特征点的位置。

#### [#](#Parameters-7) Parameters

| Name | Type | Default value | Description |
| --- | --- | --- | --- |
| `point` | `number` | `undefined` | 特征点索引，需要在`0~105`，否则返回`undefined`。 |
| `output?` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) | `undefined` | \- |
| `relativeToTracker` | `boolean` | `true` | 仅在`ar-system`的`pose3d`属性为`false`时生效。是否相对于`ARTracker`本身，默认为`true`，否则返回世界空间坐标。 |

#### [#](#Returns-16) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

只有在`arActive`时才有值，否则返回`undefined`。

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-8) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<[`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html)\> |

#### [#](#Returns-17) Returns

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
| `T` | extends keyof [`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html) |

#### [#](#Parameters-9) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | [`IARTrackerData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IARTrackerData.html)\[`T`\] |

#### [#](#Returns-18) Returns

`void`

#### [#](#Inherited-from-10) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setDataOne)
