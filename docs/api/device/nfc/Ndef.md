---
source: https://developers.weixin.qq.com/miniprogram/dev/api/device/nfc/Ndef.html
title: "# Ndef"
---
# [#](#Ndef) Ndef

> 基础库 2.11.2 开始支持，低版本需做[兼容处理](https://developers.weixin.qq.com/miniprogram/dev/framework/compatibility.html)。

> 相关文档: [近场通信 (NFC)](https://developers.weixin.qq.com/miniprogram/dev/framework/device/nfc.html)

Ndef 标签

## [#](#方法) 方法

### [#](#Ndef-connect) [Ndef.connect()](https://developers.weixin.qq.com/miniprogram/dev/api/device/nfc/Ndef.connect.html)

连接 NFC 标签

### [#](#Ndef-close) [Ndef.close()](https://developers.weixin.qq.com/miniprogram/dev/api/device/nfc/Ndef.close.html)

断开连接

### [#](#Ndef-setTimeout-Object-object) [Ndef.setTimeout(Object object)](https://developers.weixin.qq.com/miniprogram/dev/api/device/nfc/Ndef.setTimeout.html)

设置超时时间

### [#](#Ndef-isConnected) [Ndef.isConnected()](https://developers.weixin.qq.com/miniprogram/dev/api/device/nfc/Ndef.isConnected.html)

检查是否已连接

### [#](#Ndef-onNdefMessage-function-callback) [Ndef.onNdefMessage(function callback)](https://developers.weixin.qq.com/miniprogram/dev/api/device/nfc/Ndef.onNdefMessage.html)

监听 Ndef 消息

### [#](#Ndef-offNdefMessage-function-callback) [Ndef.offNdefMessage(function callback)](https://developers.weixin.qq.com/miniprogram/dev/api/device/nfc/Ndef.offNdefMessage.html)

取消监听 Ndef 消息

### [#](#Ndef-writeNdefMessage-Object-object) [Ndef.writeNdefMessage(Object object)](https://developers.weixin.qq.com/miniprogram/dev/api/device/nfc/Ndef.writeNdefMessage.html)

重写 Ndef 标签内容
