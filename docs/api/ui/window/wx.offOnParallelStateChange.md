---
source: https://developers.weixin.qq.com/miniprogram/dev/api/ui/window/wx.offOnParallelStateChange.html
title: "# wx.offOnParallelStateChange(function listener)"
---
# [#](#wx-offOnParallelStateChange-function-listener) wx.offOnParallelStateChange(function listener)

> 基础库 3.12.1 开始支持，低版本需做[兼容处理](https://developers.weixin.qq.com/miniprogram/dev/framework/compatibility.html)。

> **小程序插件**：不支持
> 
> **微信 Windows 版**：支持
> 
> **微信 Mac 版**：支持

## [#](#功能描述) 功能描述

移除小程序分栏状态变化事件的监听函数

## [#](#参数) 参数

### [#](#function-listener) function listener

onOnParallelStateChange 传入的监听函数。不传此参数则移除所有监听函数。

## [#](#示例代码) 示例代码

```js
const listener = function (res) { console.log(res) }

wx.onOnParallelStateChange(listener)
wx.offOnParallelStateChange(listener) // 需传入与监听时同一个的函数对象

```
