---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/KeyframeAnimation.html
title: "# Class: KeyframeAnimation"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / KeyframeAnimation

# [#](#Class-KeyframeAnimation) Class: KeyframeAnimation

`Keyframe`动画。

## [#](#Hierarchy) Hierarchy

-   [`Animation`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html)<[`IKeyframeAnimationData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IKeyframeAnimationData.html), [`IKeyframeAnimationOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IKeyframeAnimationOptions.html)\>
    
    ↳ **`KeyframeAnimation`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/KeyframeAnimation.html#constructor)

### [#](#Events) Events

-   [onInit](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/KeyframeAnimation.html#onInit)
-   [onPause](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/KeyframeAnimation.html#onPause)
-   [onPlay](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/KeyframeAnimation.html#onPlay)
-   [onResume](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/KeyframeAnimation.html#onResume)
-   [onStop](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/KeyframeAnimation.html#onStop)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/KeyframeAnimation.html#onUpdate)

### [#](#Properties) Properties

-   [clipNames](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/KeyframeAnimation.html#clipNames)

### [#](#Accessors) Accessors

-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/KeyframeAnimation.html#scene)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new KeyframeAnimation**(`_scene`, `data`)

#### [#](#Parameters) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `_scene` | [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html) | 场景实例。 |
| `data` | [`IKeyframeAnimationData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IKeyframeAnimationData.html) | 初始化动画数据。 |

#### [#](#Inherited-from) Inherited from

[Animation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html).[constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html#constructor)

## [#](#Events-2) Events

### [#](#onInit) onInit

▸ **onInit**(`data`): `void`

动画初始化时执行的生命周期，只会执行一次。

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `data` | [`IKeyframeAnimationData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IKeyframeAnimationData.html) |

#### [#](#Returns) Returns

`void`

#### [#](#Inherited-from-2) Inherited from

[Animation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html).[onInit](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html#onInit)

* * *

### [#](#onPause) onPause

▸ **onPause**(`el`): `void`

在动画暂停时执行的回调。

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `el` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |

#### [#](#Returns-2) Returns

`void`

#### [#](#Inherited-from-3) Inherited from

[Animation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html).[onPause](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html#onPause)

* * *

### [#](#onPlay) onPlay

▸ **onPlay**(`el`, `clipName`, `options`): [`IKeyframeAnimationInfo`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IKeyframeAnimationInfo.html)

动画开始播放时执行的生命周期。

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `el` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |
| `clipName` | `string` |
| `options` | [`IKeyframeAnimationOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IKeyframeAnimationOptions.html) |

#### [#](#Returns-3) Returns

[`IKeyframeAnimationInfo`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IKeyframeAnimationInfo.html)

返回本次播放片段的参数，必须包括时长`duration`(s)，可选循环次数`loop`、延迟`delay`和方向`direction`。

#### [#](#Inherited-from-4) Inherited from

[Animation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html).[onPlay](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html#onPlay)

* * *

### [#](#onResume) onResume

▸ **onResume**(`el`): `void`

在动画从暂停状态唤醒时执行的回调。

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `el` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |

#### [#](#Returns-4) Returns

`void`

#### [#](#Inherited-from-5) Inherited from

[Animation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html).[onResume](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html#onResume)

* * *

### [#](#onStop) onStop

▸ **onStop**(`el`): `void`

在动画停止时执行的回调。

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `el` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |

#### [#](#Returns-5) Returns

`void`

#### [#](#Inherited-from-6) Inherited from

[Animation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html).[onStop](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html#onStop)

* * *

### [#](#onUpdate) onUpdate

▸ **onUpdate**(`el`, `progress`, `reverse`): `void`

在动画更新时执行的回调。

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `el` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |
| `progress` | `number` |
| `reverse` | `boolean` |

#### [#](#Returns-6) Returns

`void`

#### [#](#Inherited-from-7) Inherited from

[Animation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html).[onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html#onUpdate)

## [#](#Properties-2) Properties

### [#](#clipNames) clipNames

• **clipNames**: `string`\[\]

动画所有的片段名字，必须在`onInit`中被初始化。

#### [#](#Inherited-from-8) Inherited from

[Animation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html).[clipNames](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Animation.html#clipNames)

## [#](#Accessors-2) Accessors

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

场景实例。

#### [#](#Returns-7) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)
