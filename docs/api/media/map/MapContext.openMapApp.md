---
source: https://developers.weixin.qq.com/miniprogram/dev/api/media/map/MapContext.openMapApp.html
title: "# MapContext.openMapApp(Object object)"
---
# [#](#MapContext-openMapApp-Object-object) MapContext.openMapApp(Object object)

> 基础库 2.14.0 开始支持，低版本需做[兼容处理](https://developers.weixin.qq.com/miniprogram/dev/framework/compatibility.html)。

> **以 [Promise 风格](https://developers.weixin.qq.com/miniprogram/dev/framework/app-service/api.html#%E5%BC%82%E6%AD%A5-API-%E8%BF%94%E5%9B%9E-Promise) 调用**：不支持
> 
> **小程序插件**：支持
> 
> **微信 鸿蒙 OS 版**：支持

> 相关文档: [map](https://developers.weixin.qq.com/miniprogram/dev/component/map.html)

## [#](#功能描述) 功能描述

拉起地图APP选择导航。

## [#](#参数) 参数

### [#](#Object-object) Object object

|  | 属性 | 类型 | 默认值 | 必填 | 说明 |
| --- | --- | --- | --- | --- | --- |
|  | longitude | Number |  | 是 | 目的地经度 |
|  | latitude | Number |  | 是 | 目的地纬度 |
|  | destination | String |  | 是 | 目的地名称 |
|  | preferApplication | String |  | 否 | 指定推荐使用的地图 App |
|  | 
| 合法值 | 说明 |
| --- | --- |
| baidu | 百度地图 |
| google | 谷歌地图 |
| amap | 高德地图 |
| tencent | 腾讯地图 |
| petal | 花瓣地图 |
| apple | 苹果地图 |

 |
|  | poiId | Object |  | 否 | 传递给地图App的poi参数 |
|  | 

|  | 结构属性 | 类型 | 默认值 | 必填 | 说明 |
| --- | --- | --- | --- | --- | --- |
|  | baidu | String |  | 否 | 百度地图 |
|  | google | String |  | 否 | 谷歌地图 |
|  | amap | String |  | 否 | 高德地图 |
|  | tencent | String |  | 否 | 腾讯地图 |
|  | petal | String |  | 否 | 花瓣地图 |
|  | apple | String |  | 否 | 苹果地图 |

 |
|  | success | function |  | 否 | 接口调用成功的回调函数 |
|  | fail | function |  | 否 | 接口调用失败的回调函数 |
|  | complete | function |  | 否 | 接口调用结束的回调函数（调用成功、失败都会执行） |
