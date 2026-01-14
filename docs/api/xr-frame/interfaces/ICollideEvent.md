---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICollideEvent.html
title: "# Interface: ICollideEvent"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / ICollideEvent

# [#](#Interface-ICollideEvent) Interface: ICollideEvent

物理碰撞事件（collide-begin等）的信息。

**`readonly`**

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [contacts](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICollideEvent.html#contacts)
-   [impulse](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICollideEvent.html#impulse)
-   [relativeVelocity](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICollideEvent.html#relativeVelocity)
-   [shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICollideEvent.html#shape)

## [#](#Properties-2) Properties

### [#](#contacts) contacts

• `Readonly` **contacts**: [`IContactPoint`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IContactPoint.html)\[\]

本次碰撞的接触点。

* * *

### [#](#impulse) impulse

• `Readonly` **impulse**: `Vector3_READONLY`

从碰撞到分离所用的冲量之和。

* * *

### [#](#relativeVelocity) relativeVelocity

• `Readonly` **relativeVelocity**: `Vector3_READONLY`

两个刚体的相对线性碰撞速度。

* * *

### [#](#shape) shape

• `Readonly` **shape**: [`Shape`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)<`any`\>

发生碰撞的另一个轮廓。
