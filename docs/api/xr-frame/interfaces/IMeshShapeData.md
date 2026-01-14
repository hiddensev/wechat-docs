---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html
title: "# Interface: IMeshShapeData"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IMeshShapeData

# [#](#Interface-IMeshShapeData) Interface: IMeshShapeData

**`see`** [MeshShape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html)

## [#](#Hierarchy) Hierarchy

-   [`IShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html)
    
    ↳ **`IMeshShapeData`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [autoFit](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html#autoFit)
-   [center](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html#center)
-   [convex](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html#convex)
-   [disabled](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html#disabled)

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

### [#](#convex) convex

• `Optional` **convex**: `boolean`

是否使用凸多边形来包围Mesh。 _如果元素有`shape-interact`属性，则会强制开启。_

**`default`** false

* * *

### [#](#disabled) disabled

• `Optional` **disabled**: `boolean`

是否禁用shape。

**`default`** false

#### [#](#Inherited-from-3) Inherited from

[IShapeData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html).[disabled](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html#disabled)
