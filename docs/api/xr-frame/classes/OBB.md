---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/OBB.html
title: "# Class: OBB"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / OBB

# [#](#Class-OBB) Class: OBB

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/OBB.html#constructor)

### [#](#Accessors) Accessors

-   [AxisX](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/OBB.html#AxisX)
-   [AxisY](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/OBB.html#AxisY)
-   [AxisZ](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/OBB.html#AxisZ)
-   [center](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/OBB.html#center)
-   [depth](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/OBB.html#depth)
-   [height](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/OBB.html#height)
-   [width](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/OBB.html#width)

### [#](#Methods) Methods

-   [setForward](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/OBB.html#setForward)
-   [setValues](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/OBB.html#setValues)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new OBB**()

## [#](#Accessors-2) Accessors

### [#](#AxisX) AxisX

• `get` **AxisX**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

#### [#](#Returns) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#AxisY) AxisY

• `get` **AxisY**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

#### [#](#Returns-2) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#AxisZ) AxisZ

• `get` **AxisZ**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

#### [#](#Returns-3) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

* * *

### [#](#center) center

• `get` **center**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

#### [#](#Returns-4) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

• `set` **center**(`pos`): `void`

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `pos` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-5) Returns

`void`

* * *

### [#](#depth) depth

• `get` **depth**(): `number`

#### [#](#Returns-6) Returns

`number`

• `set` **depth**(`d`): `void`

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `d` | `number` |

#### [#](#Returns-7) Returns

`void`

* * *

### [#](#height) height

• `get` **height**(): `number`

#### [#](#Returns-8) Returns

`number`

• `set` **height**(`h`): `void`

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `h` | `number` |

#### [#](#Returns-9) Returns

`void`

* * *

### [#](#width) width

• `get` **width**(): `number`

#### [#](#Returns-10) Returns

`number`

• `set` **width**(`w`): `void`

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `w` | `number` |

#### [#](#Returns-11) Returns

`void`

## [#](#Methods-2) Methods

### [#](#setForward) setForward

▸ **setForward**(`forward`): `void`

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `forward` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-12) Returns

`void`

* * *

### [#](#setValues) setValues

▸ **setValues**(`cenX`, `cenY`, `cenZ`, `forward`, `w`, `h`, `d`): `void`

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `cenX` | `number` |
| `cenY` | `number` |
| `cenZ` | `number` |
| `forward` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |
| `w` | `number` |
| `h` | `number` |
| `d` | `number` |

#### [#](#Returns-13) Returns

`void`
