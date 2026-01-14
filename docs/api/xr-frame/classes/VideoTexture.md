---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html
title: "# Class: VideoTexture"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / VideoTexture

# [#](#Class-VideoTexture) Class: VideoTexture

视频纹理。

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#constructor)

### [#](#Properties) Properties

-   [onEnd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#onEnd)

### [#](#Accessors) Accessors

-   [autoPause](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#autoPause)
-   [height](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#height)
-   [state](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#state)
-   [texture](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#texture)
-   [width](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#width)

### [#](#Methods) Methods

-   [pause](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#pause)
-   [play](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#play)
-   [release](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#release)
-   [resume](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#resume)
-   [seek](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#seek)
-   [stop](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html#stop)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new VideoTexture**(`scene`, `options`, `onReady`, `onEnd?`)

#### [#](#Parameters) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `scene` | [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html) | \- |
| `options` | [`IVideoTextureOptions`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IVideoTextureOptions.html) | \- |
| `onReady` | (`vt`: [`VideoTexture`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/VideoTexture.html), `error?`: `Error`) => `void` | 创建成功时的回调。 |
| `onEnd?` | () => `void` | 播放结束时的回调。 |

## [#](#Properties-2) Properties

### [#](#onEnd) onEnd

• `Optional` **onEnd**: () => `void`

#### [#](#Type-declaration) Type declaration

▸ (): `void`

##### [#](#Returns) Returns

`void`

## [#](#Accessors-2) Accessors

### [#](#autoPause) autoPause

• `get` **autoPause**(): `boolean`

#### [#](#Returns-2) Returns

`boolean`

* * *

### [#](#height) height

• `get` **height**(): `number`

#### [#](#Returns-3) Returns

`number`

* * *

### [#](#state) state

• `get` **state**(): [`EVideoState`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EVideoState.html)

当前视频纹理播放状态。

#### [#](#Returns-4) Returns

[`EVideoState`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EVideoState.html)

* * *

### [#](#texture) texture

• `get` **texture**(): `default`

#### [#](#Returns-5) Returns

`default`

* * *

### [#](#width) width

• `get` **width**(): `number`

#### [#](#Returns-6) Returns

`number`

## [#](#Methods-2) Methods

### [#](#pause) pause

▸ **pause**(): `Promise`<`void`\>

暂停当前播放的视频。 需要在基础库`v2.33.0`及以上支持。

#### [#](#Returns-7) Returns

`Promise`<`void`\>

* * *

### [#](#play) play

▸ **play**(): `Promise`<`void`\>

播放视频。

#### [#](#Returns-8) Returns

`Promise`<`void`\>

* * *

### [#](#release) release

▸ **release**(): `void`

释放视频。

#### [#](#Returns-9) Returns

`void`

* * *

### [#](#resume) resume

▸ **resume**(): `Promise`<`void`\>

唤醒已暂停的视频。 需要在基础库`v2.33.0`及以上支持。

#### [#](#Returns-10) Returns

`Promise`<`void`\>

* * *

### [#](#seek) seek

▸ **seek**(`pos`): `Promise`<`any`\>

从某处开始播放。

#### [#](#Parameters-2) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `pos` | `number` | 事件，单位为s |

#### [#](#Returns-11) Returns

`Promise`<`any`\>

* * *

### [#](#stop) stop

▸ **stop**(): `void`

停止播放视频。

#### [#](#Returns-12) Returns

`void`
