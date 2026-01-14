---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IComponentSchema.html
title: "# Interface: IComponentSchema"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IComponentSchema

# [#](#Interface-IComponentSchema) Interface: IComponentSchema

`Component`属性的注解接口。

`key`是可以写在组件对应于`xml`中的属性的名字。 `type`是属性的类型，由[registerDataValue](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#registerDataValue)注册。 可选的`defaultValue`可以定义默认值。

## [#](#Indexable) Indexable

▪ \[key: `string`\]: { `defaultValue?`: `any` ; `type`: `string` }
