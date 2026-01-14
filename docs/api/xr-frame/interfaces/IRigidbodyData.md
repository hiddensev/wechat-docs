---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRigidbodyData.html
title: "# Interface: IRigidbodyData"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IRigidbodyData

# [#](#Interface-IRigidbodyData) Interface: IRigidbodyData

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [constraintsMask](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRigidbodyData.html#constraintsMask)
-   [disabled](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRigidbodyData.html#disabled)
-   [kinematic](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRigidbodyData.html#kinematic)
-   [mass](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRigidbodyData.html#mass)
-   [useGravity](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRigidbodyData.html#useGravity)

## [#](#Properties-2) Properties

### [#](#constraintsMask) constraintsMask

• `Optional` **constraintsMask**: `number`

限制刚体在某个轴上的位移和旋转。 具体值参考{@link RigidbodyConstraints}

* * *

### [#](#disabled) disabled

• `Optional` **disabled**: `boolean`

是否禁用刚体。

**`default`** false

* * *

### [#](#kinematic) kinematic

• `Optional` **kinematic**: `boolean`

是否为_运动学(Kinematic)_ 刚体。 设置为_运动学_刚体后，除非手动调用[movePosition](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Rigidbody.html#movePosition)，否则物体不会在_物理模拟_阶段发生位移或旋转。可以理解为，刚体的行为完全在用户的控制之下。

**`default`** false

* * *

### [#](#mass) mass

• `Optional` **mass**: `number`

物体的质量。

**`limit`** mass > 0

**`default`** 1

* * *

### [#](#useGravity) useGravity

• `Optional` **useGravity**: `boolean`

刚体是否受重力影响。

**`default`** true
