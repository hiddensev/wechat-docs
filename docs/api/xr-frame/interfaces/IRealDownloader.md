---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRealDownloader.html
title: "# Interface: IRealDownloader"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IRealDownloader

# [#](#Interface-IRealDownloader) Interface: IRealDownloader

外部需要注入的下载器接口。

## [#](#Table-of-contents) Table of contents

### [#](#Methods) Methods

-   [load](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRealDownloader.html#load)

## [#](#Methods-2) Methods

### [#](#load) load

▸ **load**(`options`): `void`

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `options` | `Object` |
| `options.onError` | (`error`: `Error`) => `void` |
| `options.onLoad` | (`res`: { `data`: `ArrayBuffer` ; `filePath`: `string` }) => `void` |
| `options.encoding` | `"binary"` | `"utf-8"` |
| `options.src` | `string` |

#### [#](#Returns) Returns

`void`
