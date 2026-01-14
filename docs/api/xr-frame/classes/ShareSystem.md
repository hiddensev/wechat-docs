---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html
title: "# Class: ShareSystem"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / ShareSystem

# [#](#Class-ShareSystem) Class: ShareSystem

分享系统，负责分享相关功能。

## [#](#Hierarchy) Hierarchy

-   [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<[`IShareSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareSystemData.html)\>
    
    ↳ **`ShareSystem`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#onUpdate)

### [#](#Properties) Properties

-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#priority)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#schema)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#EVENTS)

### [#](#Accessors) Accessors

-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#el)
-   [recordState](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#recordState)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#scene)
-   [supported](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#supported)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#version)

### [#](#Methods) Methods

-   [captureToArrayBuffer](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#captureToArrayBuffer)
-   [captureToArrayBufferAsync](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#captureToArrayBufferAsync)
-   [captureToDataURL](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#captureToDataURL)
-   [captureToDataURLAsync](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#captureToDataURLAsync)
-   [captureToFriends](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#captureToFriends)
-   [captureToLocalPath](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#captureToLocalPath)
-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#getData)
-   [recordFinishToAlbum](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#recordFinishToAlbum)
-   [recordFinishToTempFile](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#recordFinishToTempFile)
-   [recordPause](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#recordPause)
-   [recordResume](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#recordResume)
-   [recordStart](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#recordStart)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/ShareSystem.html#setDataOne)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new ShareSystem**()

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
| `data` | [`IShareSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareSystemData.html) |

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
| `data` | [`IShareSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareSystemData.html) |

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
| `data` | [`IShareSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareSystemData.html) |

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
| `data` | [`IShareSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareSystemData.html) |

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
| `data` | [`IShareSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareSystemData.html) |
| `preData` | [`IShareSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareSystemData.html) |

#### [#](#Returns-5) Returns

`void`

#### [#](#Inherited-from-6) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#onUpdate)

## [#](#Properties-2) Properties

### [#](#priority) priority

• `Readonly` **priority**: `number`

自定义组件的更新优先级。

#### [#](#Overrides) Overrides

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

#### [#](#Returns-6) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#recordState) recordState

• `get` **recordState**(): [`EShareRecordState`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EShareRecordState.html)

当前录屏状态。

#### [#](#Returns-7) Returns

[`EShareRecordState`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EShareRecordState.html)

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-8) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#supported) supported

• `get` **supported**(): `boolean`

当前是否支持分享系统。

#### [#](#Returns-9) Returns

`boolean`

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-10) Returns

`number`

## [#](#Methods-2) Methods

### [#](#captureToArrayBuffer) captureToArrayBuffer

▸ **captureToArrayBuffer**(`options?`): `ArrayBuffer`

**`deprecated`** 请在`v3.0.2`后使用异步版本，同步版本不再维护，请使用`captureToArrayBufferAsync`。 截屏输出为`ArrayBuffer`。

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `options` | [`IShareCaptureOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareCaptureOptions.html) |

#### [#](#Returns-11) Returns

`ArrayBuffer`

* * *

### [#](#captureToArrayBufferAsync) captureToArrayBufferAsync

▸ **captureToArrayBufferAsync**(`options?`): `Promise`<`ArrayBuffer`\>

截屏输出为`ArrayBuffer`。

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `options` | [`IShareCaptureOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareCaptureOptions.html) |

#### [#](#Returns-12) Returns

`Promise`<`ArrayBuffer`\>

* * *

### [#](#captureToDataURL) captureToDataURL

▸ **captureToDataURL**(`options?`): `string`

**`deprecated`** 请在`v3.0.2`后使用异步版本，同步版本不再维护，请使用`captureToDataURLAsync`。 截屏输出为`base64`。

#### [#](#Parameters-8) Parameters

| Name | Type |
| --- | --- |
| `options` | [`IShareCaptureOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareCaptureOptions.html) |

#### [#](#Returns-13) Returns

`string`

* * *

### [#](#captureToDataURLAsync) captureToDataURLAsync

▸ **captureToDataURLAsync**(`options?`): `Promise`<`string`\>

截屏输出为`base64`。

#### [#](#Parameters-9) Parameters

| Name | Type |
| --- | --- |
| `options` | [`IShareCaptureOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareCaptureOptions.html) |

#### [#](#Returns-14) Returns

`Promise`<`string`\>

* * *

### [#](#captureToFriends) captureToFriends

▸ **captureToFriends**(`options?`): `Promise`<`void`\>

直接截屏分享给好友。

#### [#](#Parameters-10) Parameters

| Name | Type |
| --- | --- |
| `options` | [`IShareCaptureOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareCaptureOptions.html) |

#### [#](#Returns-15) Returns

`Promise`<`void`\>

* * *

### [#](#captureToLocalPath) captureToLocalPath

▸ **captureToLocalPath**(`options?`, `callback`): `Promise`<`void`\>

截屏输出为本地路径，回调完成后会自动释放。

**`params`** callback 接受结果的回调，处理完后会释放文件。在v2.27.1前是异步，之后兼容同步和异步。

#### [#](#Parameters-11) Parameters

| Name | Type |
| --- | --- |
| `options` | [`IShareCaptureOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareCaptureOptions.html) |
| `callback` | (`fp`: `string`) => `void` | `Promise`<`void`\> |

#### [#](#Returns-16) Returns

`Promise`<`void`\>

* * *

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): [`IShareSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareSystemData.html)\[`T`\]

获取一个当前值。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends `never` |

#### [#](#Parameters-12) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-17) Returns

[`IShareSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareSystemData.html)\[`T`\]

#### [#](#Inherited-from-9) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#getData)

* * *

### [#](#recordFinishToAlbum) recordFinishToAlbum

▸ **recordFinishToAlbum**(): `Promise`<`void`\>

录屏完成，直接保存到用户相册。

#### [#](#Returns-18) Returns

`Promise`<`void`\>

* * *

### [#](#recordFinishToTempFile) recordFinishToTempFile

▸ **recordFinishToTempFile**(): `Promise`<`string`\>

录屏完成，输出到临时文件。

#### [#](#Returns-19) Returns

`Promise`<`string`\>

临时文件地址

* * *

### [#](#recordPause) recordPause

▸ **recordPause**(): `Promise`<`void`\>

暂停本次录屏。

#### [#](#Returns-20) Returns

`Promise`<`void`\>

* * *

### [#](#recordResume) recordResume

▸ **recordResume**(): `Promise`<`void`\>

唤醒本次录屏。

#### [#](#Returns-21) Returns

`Promise`<`void`\>

* * *

### [#](#recordStart) recordStart

▸ **recordStart**(`options?`): `Promise`<`void`\>

启动录屏。

#### [#](#Parameters-13) Parameters

| Name | Type |
| --- | --- |
| `options?` | [`IShareRecordOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareRecordOptions.html) |

#### [#](#Returns-22) Returns

`Promise`<`void`\>

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-14) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<[`IShareSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareSystemData.html)\> |

#### [#](#Returns-23) Returns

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

#### [#](#Parameters-15) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | [`IShareSystemData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShareSystemData.html)\[`T`\] |

#### [#](#Returns-24) Returns

`void`

#### [#](#Inherited-from-11) Inherited from

[Component](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html).[setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html#setDataOne)
