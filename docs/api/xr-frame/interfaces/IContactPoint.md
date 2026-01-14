---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IContactPoint.html
title: "# Interface: IContactPoint"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IContactPoint

# [#](#Interface-IContactPoint) Interface: IContactPoint

物理事件返回的[碰撞信息](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICollideEvent.html)中的碰撞点。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [normal](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IContactPoint.html#normal)
-   [otherShape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IContactPoint.html#otherShape)
-   [point](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IContactPoint.html#point)
-   [separation](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IContactPoint.html#separation)
-   [thisShape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IContactPoint.html#thisShape)

## [#](#Properties-2) Properties

### [#](#normal) normal

• `Readonly` **normal**: `Vector3_READONLY`

碰撞平面的法线。

* * *

### [#](#otherShape) otherShape

• `Readonly` **otherShape**: [`Shape`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)<`any`\>

另一个轮廓。

* * *

### [#](#point) point

• `Readonly` **point**: `Vector3_READONLY`

碰撞点的位置。

* * *

### [#](#separation) separation

• `Readonly` **separation**: `number`

在该碰撞点处，两个物体的距离。

不一定是0或小于0，因为只要两个物体的距离小于{@link Collider.contactOffset}之和，就会判定为碰撞。

* * *

### [#](#thisShape) thisShape

• `Readonly` **thisShape**: [`Shape`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)<`any`\>

接收碰撞事件的轮廓。
