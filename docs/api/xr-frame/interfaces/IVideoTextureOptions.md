---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureOptions.html
title: "# Interface: IVideoTextureOptions"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IVideoTextureOptions

# [#](#Interface-IVideoTextureOptions) Interface: IVideoTextureOptions

视频纹理[VideoTexture](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html)的创建参数。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [abortAudio](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureOptions.html#abortAudio)
-   [autoPause](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureOptions.html#autoPause)
-   [autoPlay](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureOptions.html#autoPlay)
-   [loop](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureOptions.html#loop)
-   [placeHolder](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureOptions.html#placeHolder)
-   [src](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureOptions.html#src)

## [#](#Properties-2) Properties

### [#](#abortAudio) abortAudio

• `Optional` **abortAudio**: `boolean`

是否禁止音频，默认禁止。

* * *

### [#](#autoPause) autoPause

• `Optional` **autoPause**: `boolean`

是否在小程序压后台时自动暂停，默认暂停。

* * *

### [#](#autoPlay) autoPlay

• `Optional` **autoPlay**: `boolean`

是否要在加载完毕后自动播放。

* * *

### [#](#loop) loop

• `Optional` **loop**: `boolean`

是否要循环播放。

* * *

### [#](#placeHolder) placeHolder

• `Optional` **placeHolder**: [`IImage`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IImage.html)

视频未加载成功时，可选的首帧图片地址。

* * *

### [#](#src) src

• **src**: `string`

视频地址。
