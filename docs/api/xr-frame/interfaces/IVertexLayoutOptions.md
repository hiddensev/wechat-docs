---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVertexLayoutOptions.html
title: "# Interface: IVertexLayoutOptions"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IVertexLayoutOptions

# [#](#Interface-IVertexLayoutOptions) Interface: IVertexLayoutOptions

顶点布局解构初始化参数。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [attributes](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVertexLayoutOptions.html#attributes)
-   [step](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVertexLayoutOptions.html#step)
-   [stepRate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVertexLayoutOptions.html#stepRate)
-   [stride](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVertexLayoutOptions.html#stride)

## [#](#Properties-2) Properties

### [#](#attributes) attributes

• **attributes**: { `format`: [`EVertexFormat`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EVertexFormat.html) ; `name`: `string` ; `offset`: `number` ; `usage`: [`EVertexLayoutUsage`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EVertexLayoutUsage.html) }\[\]

顶点属性列表。

* * *

### [#](#step) step

• `Optional` **step**: [`EVertexStep`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EVertexStep.html)

步进类型。

**`default`** EVertexStep.PER\_VERTEX

* * *

### [#](#stepRate) stepRate

• `Optional` **stepRate**: `number`

步进单位。

**`default`** 1

* * *

### [#](#stride) stride

• `Optional` **stride**: `number`

步长，不设定会自动计算。
