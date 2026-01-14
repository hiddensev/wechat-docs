---
source: https://developers.weixin.qq.com/miniprogram/dev/api/share/wx.onCopyUrl.html
title: "# wx.onCopyUrl(function listener)"
---
# [#](#wx-onCopyUrl-function-listener) wx.onCopyUrl(function listener)

> 基础库 2.14.3 开始支持，低版本需做[兼容处理](https://developers.weixin.qq.com/miniprogram/dev/framework/compatibility.html)。

> **小程序插件**：不支持

## [#](#功能描述) 功能描述

监听用户点击右上角菜单的「复制链接」按钮时触发的事件。

## [#](#参数) 参数

### [#](#function-listener) function listener

用户点击右上角菜单的「复制链接」按钮时触发的事件的监听函数

#### [#](#参数-2) 参数

##### [#](#Object-res) Object res

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| query | string | 用短链打开小程序时当前页面携带的查询字符串。小程序中使用时，应在进入页面时调用 `wx.onCopyUrl` 自定义 `query`，退出页面时调用 `wx.offCopyUrl`，防止影响其它页面。 |

## [#](#示例代码) 示例代码

```javascript

  // 绑定分享参数
  wx.onCopyUrl(() => {
    return { query: 'a=1&b=2' }
  })

  // 取消绑定分享参数
  wx.offCopyUrl()

```
