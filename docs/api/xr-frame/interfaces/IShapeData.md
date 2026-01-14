---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html
title: "# Interface: IShapeData"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IShapeData

# [#](#Interface-IShapeData) Interface: IShapeData

## [#](#Hierarchy) Hierarchy

-   **`IShapeData`**
    
    ↳ [`ISphereShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ISphereShapeData.html)
    
    ↳ [`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html)
    
    ↳ [`ICapsuleShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICapsuleShapeData.html)
    
    ↳ [`ICubeShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ICubeShapeData.html)
    

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [autoFit](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html#autoFit)
-   [center](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html#center)
-   [disabled](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html#disabled)

## [#](#Properties-2) Properties

### [#](#autoFit) autoFit

• `Optional` **autoFit**: `boolean`

轮廓是否自动贴合[Mesh组件](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Mesh.html)或[GLTF组件](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTF.html)的大小。 如果当前元素下不存在Mesh组件和GLTF组件则不生效。

> [MeshShape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html)永远会开启这项。

**`default`** false

* * *

### [#](#center) center

• `Optional` **center**: \[`number`, `number`, `number`\]

轮廓中心相对元素[Transform](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Transform.html)中心的偏移量。

**`default`** \[0, 0, 0\]

* * *

### [#](#disabled) disabled

• `Optional` **disabled**: `boolean`

是否禁用shape。

**`default`** false
