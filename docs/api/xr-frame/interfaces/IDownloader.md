---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IDownloader.html
title: "# Interface: IDownloader"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IDownloader

# [#](#Interface-IDownloader) Interface: IDownloader

下载器。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [REAL\_DOWNLOADER](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IDownloader.html#REAL_DOWNLOADER)
-   [inWX](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IDownloader.html#inWX)

### [#](#Methods) Methods

-   [LOAD](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IDownloader.html#LOAD)

## [#](#Properties-2) Properties

### [#](#REAL-DOWNLOADER) REAL\_DOWNLOADER

• **REAL\_DOWNLOADER**: [`IRealDownloader`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IRealDownloader.html)

* * *

### [#](#inWX) inWX

• **inWX**: `boolean`

## [#](#Methods-2) Methods

### [#](#LOAD) LOAD

▸ **LOAD**(`options`): `void`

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
