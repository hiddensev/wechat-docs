---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html
title: "# Class: Spherical"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / Spherical

# [#](#Class-Spherical) Class: Spherical

球面坐标系。

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#constructor)

### [#](#Properties) Properties

-   [center](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#center)
-   [isSpherical](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#isSpherical)
-   [phi](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#phi)
-   [radius](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#radius)
-   [theta](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#theta)
-   [EPS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#EPS)

### [#](#Methods) Methods

-   [clone](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#clone)
-   [copy](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#copy)
-   [makeSafe](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#makeSafe)
-   [set](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#set)
-   [setFromCartesianCoords](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#setFromCartesianCoords)
-   [setFromVector3](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#setFromVector3)
-   [toVector3](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html#toVector3)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new Spherical**(`radius?`, `phi?`, `theta?`)

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `radius?` | `number` |
| `phi?` | `number` |
| `theta?` | `number` |

## [#](#Properties-2) Properties

### [#](#center) center

• **center**: [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

球面球心。

* * *

### [#](#isSpherical) isSpherical

• **isSpherical**: `boolean` = `true`

* * *

### [#](#phi) phi

• **phi**: `number`

点在球面上的横向旋转角度。

* * *

### [#](#radius) radius

• **radius**: `number`

球面半径。

* * *

### [#](#theta) theta

• **theta**: `number`

点在球面上的纵向旋转角度。

* * *

### [#](#EPS) EPS

▪ `Static` **EPS**: `number` = `0.000001`

## [#](#Methods-2) Methods

### [#](#clone) clone

▸ **clone**(): [`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

#### [#](#Returns) Returns

[`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

* * *

### [#](#copy) copy

▸ **copy**(`other`): [`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `other` | [`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html) |

#### [#](#Returns-2) Returns

[`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

* * *

### [#](#makeSafe) makeSafe

▸ **makeSafe**(): [`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

restrict phi to be between EPS and PI-EPS。

#### [#](#Returns-3) Returns

[`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

* * *

### [#](#set) set

▸ **set**(`radius`, `phi`, `theta`): [`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `radius` | `number` |
| `phi` | `number` |
| `theta` | `number` |

#### [#](#Returns-4) Returns

[`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

* * *

### [#](#setFromCartesianCoords) setFromCartesianCoords

▸ **setFromCartesianCoords**(`x`, `y`, `z`): [`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

从笛卡尔坐标系的x、y、z转换。

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `x` | `number` |
| `y` | `number` |
| `z` | `number` |

#### [#](#Returns-5) Returns

[`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

* * *

### [#](#setFromVector3) setFromVector3

▸ **setFromVector3**(`vector`): [`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

从笛卡尔坐标系的Vector3转换。

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `vector` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-6) Returns

[`Spherical`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Spherical.html)

* * *

### [#](#toVector3) toVector3

▸ **toVector3**(`vector?`): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

转换到笛卡尔坐标系的Vector3。

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `vector?` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-7) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)
