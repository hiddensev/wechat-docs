---
source: https://developers.weixin.qq.com/miniprogram/dev/api/base/app/app-event/wx.offUnhandledRejection.html
title: "# wx.offUnhandledRejection(function listener)"
---
# [#](#wx-offUnhandledRejection-function-listener) wx.offUnhandledRejection(function listener)

> 基础库 2.10.0 开始支持，低版本需做[兼容处理](https://developers.weixin.qq.com/miniprogram/dev/framework/compatibility.html)。

> **小程序插件**：不支持
> 
> **微信 鸿蒙 OS 版**：支持

## [#](#功能描述) 功能描述

移除未处理的 Promise 拒绝事件的监听函数

## [#](#参数) 参数

### [#](#function-listener) function listener

onUnhandledRejection 传入的监听函数。不传此参数则移除所有监听函数。

## [#](#示例代码) 示例代码

```js
const listener = function (res) { console.log(res) }

wx.onUnhandledRejection(listener)
wx.offUnhandledRejection(listener) // 需传入与监听时同一个的函数对象

```
