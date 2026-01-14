---
source: https://developers.weixin.qq.com/miniprogram/dev/api/open-api/werun/wx.shareToWeRun.html
title: "# wx.shareToWeRun(Object object)"
---
# [#](#wx-shareToWeRun-Object-object) wx.shareToWeRun(Object object)

> **以 [Promise 风格](https://developers.weixin.qq.com/miniprogram/dev/framework/app-service/api.html#%E5%BC%82%E6%AD%A5-API-%E8%BF%94%E5%9B%9E-Promise) 调用**：支持
> 
> **小程序插件**：不支持

> 相关文档: [分享数据到微信运动](https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/share-werun.html)

## [#](#功能描述) 功能描述

分享数据到微信运动。

## [#](#参数) 参数

### [#](#Object-object) Object object

|  | 属性 | 类型 | 默认值 | 必填 | 说明 |
| --- | --- | --- | --- | --- | --- |
|  | recordList | Array.<Object> |  | 是 | 运动数据列表 |
|  | 
|  | 结构属性 | 类型 | 默认值 | 必填 | 说明 |
| --- | --- | --- | --- | --- | --- |
|  | typeId | number |  | 是 | 运动项目id |
|  | time | number |  | 是 | 运动时长 |
|  | distance | number |  | 是 | 运动距离 |
|  | calorie | number |  | 是 | 消耗卡路里 |

 |
|  | success | function |  | 否 | 接口调用成功的回调函数 |
|  | fail | function |  | 否 | 接口调用失败的回调函数 |
|  | complete | function |  | 否 | 接口调用结束的回调函数（调用成功、失败都会执行） |
