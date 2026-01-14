---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html
title: "# Class: BoundBall"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / BoundBall

# [#](#Class-BoundBall) Class: BoundBall

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html#constructor)

### [#](#Properties) Properties

-   [OFFSETS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html#OFFSETS)

### [#](#Accessors) Accessors

-   [center](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html#center)
-   [radius](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html#radius)

### [#](#Methods) Methods

-   [initByPointRadius](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html#initByPointRadius)
-   [initByPoints](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html#initByPoints)
-   [setValue](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html#setValue)
-   [createFromCenterAndRadius](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html#createFromCenterAndRadius)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new BoundBall**(`raw?`, `offset?`)

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `raw?` | `Float32Array` |
| `offset?` | `number` |

## [#](#Properties-2) Properties

### [#](#OFFSETS) OFFSETS

▪ `Static` `Readonly` **OFFSETS**: `Readonly`<{ `center`: `number` = 0; `radius`: `number` = 3 }>

## [#](#Accessors-2) Accessors

### [#](#center) center

• `get` **center**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

包围球中心

**`memberof`** BoundBall

#### [#](#Returns) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

• `set` **center**(`val`): `void`

包围球中心

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `val` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-2) Returns

`void`

* * *

### [#](#radius) radius

• `get` **radius**(): `number`

包围球半径

**`memberof`** BoundBall

#### [#](#Returns-3) Returns

`number`

• `set` **radius**(`val`): `void`

包围球半径

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `val` | `number` |

#### [#](#Returns-4) Returns

`void`

## [#](#Methods-2) Methods

### [#](#initByPointRadius) initByPointRadius

▸ **initByPointRadius**(`center`, `radius`): `void`

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `center` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |
| `radius` | `number` |

#### [#](#Returns-5) Returns

`void`

* * *

### [#](#initByPoints) initByPoints

▸ **initByPoints**(`points`): [`BoundBall`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html)

使用一系列点初始化

**`memberof`** BoundBall

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `points` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)\[\] |

#### [#](#Returns-6) Returns

[`BoundBall`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html)

自身

* * *

### [#](#setValue) setValue

▸ **setValue**(`center`, `radius`): [`BoundBall`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html)

设置值

**`memberof`** BoundBall

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `center` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |
| `radius` | `number` |

#### [#](#Returns-7) Returns

[`BoundBall`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html)

* * *

### [#](#createFromCenterAndRadius) createFromCenterAndRadius

▸ `Static` **createFromCenterAndRadius**(`center`, `radius`): [`BoundBall`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html)

使用中心和半径创建包围球

**`static`**

**`memberof`** BoundBall

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `center` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |
| `radius` | `number` |

#### [#](#Returns-8) Returns

[`BoundBall`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/BoundBall.html)
