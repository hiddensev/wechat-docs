---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html
title: "# Class: BoundBox"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / BoundBox

# [#](#Class-BoundBox) Class: BoundBox

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html#constructor)

### [#](#Properties) Properties

-   [OFFSETS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html#OFFSETS)

### [#](#Accessors) Accessors

-   [center](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html#center)
-   [size](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html#size)

### [#](#Methods) Methods

-   [addPoint](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html#addPoint)
-   [endInitByPoints](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html#endInitByPoints)
-   [initByPoints](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html#initByPoints)
-   [setValue](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html#setValue)
-   [startInitByPoints](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html#startInitByPoints)
-   [createFromCenterAndSize](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html#createFromCenterAndSize)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new BoundBox**(`raw?`, `offset?`)

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `raw?` | `Float32Array` |
| `offset?` | `number` |

## [#](#Properties-2) Properties

### [#](#OFFSETS) OFFSETS

▪ `Static` `Readonly` **OFFSETS**: `Readonly`<{ `center`: `number` = 0; `size`: `number` = 3 }>

## [#](#Accessors-2) Accessors

### [#](#center) center

• `get` **center**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

包围盒中心

**`memberof`** BoundBox

#### [#](#Returns) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

• `set` **center**(`val`): `void`

包围盒中心

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `val` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-2) Returns

`void`

* * *

### [#](#size) size

• `get` **size**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

包围盒尺寸

**`memberof`** BoundBox

#### [#](#Returns-3) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

• `set` **size**(`val`): `void`

包围盒尺寸

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `val` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-4) Returns

`void`

## [#](#Methods-2) Methods

### [#](#addPoint) addPoint

▸ **addPoint**(`corner`): `void`

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `corner` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-5) Returns

`void`

* * *

### [#](#endInitByPoints) endInitByPoints

▸ **endInitByPoints**(): `void`

#### [#](#Returns-6) Returns

`void`

* * *

### [#](#initByPoints) initByPoints

▸ **initByPoints**(`points`, `length?`): `void`

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `points` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)\[\] |
| `length?` | `number` |

#### [#](#Returns-7) Returns

`void`

* * *

### [#](#setValue) setValue

▸ **setValue**(`center`, `size`): [`BoundBox`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html)

设置值

**`memberof`** BoundBox

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `center` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |
| `size` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-8) Returns

[`BoundBox`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html)

* * *

### [#](#startInitByPoints) startInitByPoints

▸ **startInitByPoints**(): `void`

#### [#](#Returns-9) Returns

`void`

* * *

### [#](#createFromCenterAndSize) createFromCenterAndSize

▸ `Static` **createFromCenterAndSize**(`center`, `size`): [`BoundBox`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html)

使用中心和尺寸创建包围球

**`static`**

**`memberof`** BoundBall

#### [#](#Parameters-7) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `center` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) | 中心 |
| `size` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) | 尺寸 |

#### [#](#Returns-10) Returns

[`BoundBox`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBox.html)
