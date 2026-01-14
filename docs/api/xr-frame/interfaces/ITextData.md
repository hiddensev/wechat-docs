---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html
title: "# Interface: ITextData"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / ITextData

# [#](#Interface-ITextData) Interface: ITextData

`Text`数据接口。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [anchor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#anchor)
-   [color](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#color)
-   [height](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#height)
-   [horzAlign](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#horzAlign)
-   [lineHeight](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#lineHeight)
-   [neverCull](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#neverCull)
-   [padding](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#padding)
-   [size](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#size)
-   [states](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#states)
-   [uniforms](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#uniforms)
-   [value](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#value)
-   [vertAlign](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#vertAlign)
-   [width](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/ITextData.html#width)

## [#](#Properties-2) Properties

### [#](#anchor) anchor

• `Optional` **anchor**: `number`\[\]

文本轴点 `xml`中的数据类型为`number-array`，默认为`0 1`。

* * *

### [#](#color) color

• `Optional` **color**: `number`\[\]

文本颜色 `xml`中的数据类型为`number-array`，默认为`0 0 0 1`。

* * *

### [#](#height) height

• `Optional` **height**: `number`

文本框高度 `xml`中的数据类型为`number`

* * *

### [#](#horzAlign) horzAlign

• `Optional` **horzAlign**: `string`

文本水平定位 `xml`中的数据类型为`string`，默认为`left`。

* * *

### [#](#lineHeight) lineHeight

• `Optional` **lineHeight**: `number`

文本框行高，为比例 `xml`中的数据类型为`number`

* * *

### [#](#neverCull) neverCull

• `Optional` **neverCull**: `boolean`

是否不参与剔除，默认false(即参与剔除)。

* * *

### [#](#padding) padding

• `Optional` **padding**: `number`\[\]

文本内边距 `xml`中的数据类型为`number-array`，默认为`0 0 0`。

* * *

### [#](#size) size

• `Optional` **size**: `number`

文本大小 `xml`中的数据类型为`number`

* * *

### [#](#states) states

• `Optional` **states**: \[`string`, `string`\]\[\]

覆盖`material`中的默认`states`，如果覆盖了，则会先创建一个材质副本。 `xml`中同{@link IMaterialData.states}。

* * *

### [#](#uniforms) uniforms

• `Optional` **uniforms**: \[`string`, `string`\]\[\]

覆盖`material`中的默认`uniforms`，如果覆盖了，则会先创建一个材质副本。 `xml`中同{@link IMaterialData.uniforms}。

* * *

### [#](#value) value

• `Optional` **value**: `string`

文本内容 `xml`中的数据类型为`string`

* * *

### [#](#vertAlign) vertAlign

• `Optional` **vertAlign**: `string`

文本垂直定位 `xml`中的数据类型为`string`，默认为`top`。

* * *

### [#](#width) width

• `Optional` **width**: `number`

文本框宽度 `xml`中的数据类型为`number`
