---
source: https://developers.weixin.qq.com/miniprogram/dev/api/media/audio/WebAudioContext.createDelay.html
title: "# DelayNode WebAudioContext.createDelay(number maxDelayTime)"
---
# [#](#DelayNode-WebAudioContext-createDelay-number-maxDelayTime) DelayNode WebAudioContext.createDelay(number maxDelayTime)

> **小程序插件**：不支持

## [#](#功能描述) 功能描述

创建一个DelayNode

## [#](#参数) 参数

### [#](#number-maxDelayTime) number maxDelayTime

最大延迟时间

## [#](#返回值) 返回值

### [#](#DelayNode) DelayNode

## [#](#示例代码) 示例代码

示例代码

```javascript

let audioCtx = wx.createWebAudioContext()
const delayNode = audioCtx.createDelay(5)

```
