---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ISphereShapeData.html
title: "# Interface: ISphereShapeData"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / ISphereShapeData

# [#](#Interface-ISphereShapeData) Interface: ISphereShapeData

**`see`** {@link SphereShapes}

## [#](#Hierarchy) Hierarchy

-   [`IShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html)
    
    ↳ **`ISphereShapeData`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [autoFit](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ISphereShapeData.html#autoFit)
-   [center](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ISphereShapeData.html#center)
-   [disabled](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ISphereShapeData.html#disabled)
-   [radius](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ISphereShapeData.html#radius)

## [#](#Properties-2) Properties

### [#](#autoFit) autoFit

• `Optional` **autoFit**: `boolean`

轮廓是否自动贴合[Mesh组件](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Mesh.html)或[GLTF组件](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTF.html)的大小。 如果当前元素下不存在Mesh组件和GLTF组件则不生效。

> [MeshShape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html)永远会开启这项。

**`default`** false

#### [#](#Inherited-from) Inherited from

[IShapeData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html).[autoFit](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html#autoFit)

* * *

### [#](#center) center

• `Optional` **center**: \[`number`, `number`, `number`\]

轮廓中心相对元素[Transform](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html)中心的偏移量。

**`default`** \[0, 0, 0\]

#### [#](#Inherited-from-2) Inherited from

[IShapeData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html).[center](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html#center)

* * *

### [#](#disabled) disabled

• `Optional` **disabled**: `boolean`

是否禁用shape。

**`default`** false

#### [#](#Inherited-from-3) Inherited from

[IShapeData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html).[disabled](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html#disabled)

* * *

### [#](#radius) radius

• `Optional` **radius**: `number`

球形轮廓的半径。

**`default`** 1
