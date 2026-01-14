---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshData.html
title: "# Interface: IMeshData"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IMeshData

# [#](#Interface-IMeshData) Interface: IMeshData

`Mesh`数据接口。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [castShadow](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshData.html#castShadow)
-   [envData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshData.html#envData)
-   [geometry](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshData.html#geometry)
-   [material](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshData.html#material)
-   [neverCull](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshData.html#neverCull)
-   [receiveShadow](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshData.html#receiveShadow)
-   [states](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshData.html#states)
-   [uniforms](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshData.html#uniforms)

## [#](#Properties-2) Properties

### [#](#castShadow) castShadow

• `Optional` **castShadow**: `boolean`

在主光源产生阴影开启阴影时，是否要产生阴影。 `xml`中的数据类型为`boolean`，默认为`false`。

* * *

### [#](#envData) envData

• `Optional` **envData**: [`EnvData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EnvData.html)

用于覆盖`material`中的，全局的、材质维度的环境数据。

-   `xml`中同[IAssetMaterialData.envData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IAssetMaterialData.html#envData)。

* * *

### [#](#geometry) geometry

• **geometry**: [`Geometry`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Geometry.html)

渲染使用的几何数据。 `xml`中的数据类型为`geometry`资源。

* * *

### [#](#material) material

• `Optional` **material**: [`Material`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Material.html)

渲染使用的材质数据。 `xml`中的数据类型为`material`资源。

* * *

### [#](#neverCull) neverCull

• `Optional` **neverCull**: `boolean`

是否强制不被剔除。 `xml`中的数据类型为`boolean`，默认为`false`。

* * *

### [#](#receiveShadow) receiveShadow

• `Optional` **receiveShadow**: `boolean`

在主光源产生阴影开启阴影时，是否要接受阴影。 `xml`中的数据类型为`boolean`，默认为`false`。

* * *

### [#](#states) states

• `Optional` **states**: \[`string`, `string`\]\[\]

覆盖`material`中的默认`states`，如果覆盖了，则会先创建一个材质副本。 `xml`中同[IAssetMaterialData.states](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IAssetMaterialData.html#states)。

* * *

### [#](#uniforms) uniforms

• `Optional` **uniforms**: \[`string`, `string`\]\[\]

覆盖`material`中的默认`uniforms`，如果覆盖了，则会先创建一个材质副本。 `xml`中同[IAssetMaterialData.uniforms](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IAssetMaterialData.html#uniforms)。
