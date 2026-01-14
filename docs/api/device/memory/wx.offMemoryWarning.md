---
source: https://developers.weixin.qq.com/miniprogram/dev/api/device/memory/wx.offMemoryWarning.html
title: "# wx.offMemoryWarning(function listener)"
---
# [#](#wx-offMemoryWarning-function-listener) wx.offMemoryWarning(function listener)

> 基础库 2.9.0 开始支持，低版本需做[兼容处理](https://developers.weixin.qq.com/miniprogram/dev/framework/compatibility.html)。

> **小程序插件**：不支持

> 相关文档: [内存优化](https://developers.weixin.qq.com/miniprogram/dev/framework/performance/tips/runtime_memory.html)

## [#](#功能描述) 功能描述

移除内存不足告警事件的监听函数

## [#](#参数) 参数

### [#](#function-listener) function listener

onMemoryWarning 传入的监听函数。不传此参数则移除所有监听函数。

## [#](#示例代码) 示例代码

```js
const listener = function (res) { console.log(res) }

wx.onMemoryWarning(listener)
wx.offMemoryWarning(listener) // 需传入与监听时同一个的函数对象

```
