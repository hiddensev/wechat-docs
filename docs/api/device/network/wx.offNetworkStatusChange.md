---
source: https://developers.weixin.qq.com/miniprogram/dev/api/device/network/wx.offNetworkStatusChange.html
title: "# wx.offNetworkStatusChange(function listener)"
---
# [#](#wx-offNetworkStatusChange-function-listener) wx.offNetworkStatusChange(function listener)

> 基础库 2.9.3 开始支持，低版本需做[兼容处理](https://developers.weixin.qq.com/miniprogram/dev/framework/compatibility.html)。

> **小程序插件**：支持，需要小程序基础库版本不低于 [2.9.1](https://developers.weixin.qq.com/miniprogram/dev/framework/compatibility.html)

> 相关文档: [弱网体验优化](https://developers.weixin.qq.com/miniprogram/dev/framework/performance/weak-network.html)、[网络调优](https://developers.weixin.qq.com/miniprogram/dev/framework/performance/network.html)

## [#](#功能描述) 功能描述

移除网络状态变化事件的监听函数

## [#](#参数) 参数

### [#](#function-listener) function listener

onNetworkStatusChange 传入的监听函数。不传此参数则移除所有监听函数。

## [#](#示例代码) 示例代码

```js
const listener = function (res) { console.log(res) }

wx.onNetworkStatusChange(listener)
wx.offNetworkStatusChange(listener) // 需传入与监听时同一个的函数对象

```
