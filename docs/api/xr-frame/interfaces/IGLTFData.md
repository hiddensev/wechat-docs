---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IGLTFData.html
title: "# Interface: IGLTFData"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IGLTFData

# [#](#Interface-IGLTFData) Interface: IGLTFData

**`see`** [GLTF](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTF.html)

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [castShadow](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IGLTFData.html#castShadow)
-   [model](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IGLTFData.html#model)
-   [neverCull](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IGLTFData.html#neverCull)
-   [receiveShadow](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IGLTFData.html#receiveShadow)
-   [states](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IGLTFData.html#states)

## [#](#Properties-2) Properties

### [#](#castShadow) castShadow

• `Optional` **castShadow**: `boolean`

是否投射阴影，默认false。

* * *

### [#](#model) model

• **model**: [`GLTFModel`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTFModel.html)

已加载完毕的GLTF模型。

* * *

### [#](#neverCull) neverCull

• `Optional` **neverCull**: `boolean`

是否不参与剔除，默认false(即参与剔除)。

* * *

### [#](#receiveShadow) receiveShadow

• `Optional` **receiveShadow**: `boolean`

是否接受阴影，默认false。

* * *

### [#](#states) states

• `Optional` **states**: \[`string`, `string`\]\[\]

修改GLTF的默认renderStates。
