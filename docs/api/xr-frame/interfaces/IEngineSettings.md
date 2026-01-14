---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html
title: "# Interface: IEngineSettings"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IEngineSettings

# [#](#Interface-IEngineSettings) Interface: IEngineSettings

index.ts

**`author`** : hikaridai(hikaridai@tencent.com)

**`date`** : 2020/8/18 下午4:48:36

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [alpha](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#alpha)
-   [audio](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#audio)
-   [backupURLs](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#backupURLs)
-   [baseURL](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#baseURL)
-   [cacheDelimiter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#cacheDelimiter)
-   [cacheSizeLimit](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#cacheSizeLimit)
-   [designHeight](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#designHeight)
-   [designWidth](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#designWidth)
-   [fixedDeltaTime](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#fixedDeltaTime)
-   [gfxIgnoreAssert](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#gfxIgnoreAssert)
-   [globalHTTPRetry](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#globalHTTPRetry)
-   [gravity](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#gravity)
-   [logFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#logFilter)
-   [logLevel](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#logLevel)
-   [mainScreenMSAA](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#mainScreenMSAA)
-   [physics3DLayerCollisionMatrix](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#physics3DLayerCollisionMatrix)
-   [profileGfx](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#profileGfx)
-   [realSizeLimit](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#realSizeLimit)
-   [renderHeight](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#renderHeight)
-   [renderWidth](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#renderWidth)
-   [shaderGlobalProperties](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#shaderGlobalProperties)
-   [useEngineSubcontext](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#useEngineSubcontext)
-   [workerPath](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#workerPath)
-   [workerTimeout](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEngineSettings.html#workerTimeout)

## [#](#Properties-2) Properties

### [#](#alpha) alpha

• `Optional` **alpha**: `boolean`

是否开启透明通道输出

* * *

### [#](#audio) audio

• `Optional` **audio**: `Object`

音频全局定义

#### [#](#Type-declaration) Type declaration

| Name | Type | Description |
| --- | --- | --- |
| `globalVolume?` | `number` | 全局音量 |
| `maxRealVoices?` | `number` | 真实音频数量上限 |

* * *

### [#](#backupURLs) backupURLs

• **backupURLs**: `string`\[\]

如果baseURL找不到并且重试次数`globalHTTPRetry`大于0，则会依次尝试使用

* * *

### [#](#baseURL) baseURL

• **baseURL**: `string`

loader下载文件的默认根路径

* * *

### [#](#cacheDelimiter) cacheDelimiter

• **cacheDelimiter**: `string`

拼缓存的文件名的

* * *

### [#](#cacheSizeLimit) cacheSizeLimit

• **cacheSizeLimit**: `number`

最大缓存极限

* * *

### [#](#designHeight) designHeight

• **designHeight**: `number`

设计分辨率高

* * *

### [#](#designWidth) designWidth

• **designWidth**: `number`

设计分辨率宽

* * *

### [#](#fixedDeltaTime) fixedDeltaTime

• **fixedDeltaTime**: `number`

物理引擎的模拟步进固定间隔

* * *

### [#](#gfxIgnoreAssert) gfxIgnoreAssert

• **gfxIgnoreAssert**: `boolean`

* * *

### [#](#globalHTTPRetry) globalHTTPRetry

• **globalHTTPRetry**: `string`

全局loader下载文件重试次数

* * *

### [#](#gravity) gravity

• **gravity**: `number`

物理引擎的重力

* * *

### [#](#logFilter) logFilter

• **logFilter**: `boolean`

log过滤器

* * *

### [#](#logLevel) logLevel

• **logLevel**: `string`

log等级

* * *

### [#](#mainScreenMSAA) mainScreenMSAA

• **mainScreenMSAA**: `boolean`

是否开启MSAA

* * *

### [#](#physics3DLayerCollisionMatrix) physics3DLayerCollisionMatrix

• **physics3DLayerCollisionMatrix**: `string`

物理碰撞矩阵，以十六进制字符串表示

* * *

### [#](#profileGfx) profileGfx

• **profileGfx**: `string`

* * *

### [#](#realSizeLimit) realSizeLimit

• **realSizeLimit**: `number`

是否开启MSAA

* * *

### [#](#renderHeight) renderHeight

• **renderHeight**: `number`

渲染分辨率高

* * *

### [#](#renderWidth) renderWidth

• **renderWidth**: `number`

渲染分辨率宽

* * *

### [#](#shaderGlobalProperties) shaderGlobalProperties

• **shaderGlobalProperties**: { `default`: `string` | `number` | `number`\[\] ; `key`: `string` ; `type`: `"Float"` | `"Vector2"` | `"Vector3"` | `"Vector4"` | `"Matrix4"` | `"Texture"` }\[\]

全局Uniform定义

* * *

### [#](#useEngineSubcontext) useEngineSubcontext

• **useEngineSubcontext**: `boolean`

* * *

### [#](#workerPath) workerPath

• **workerPath**: `string`

自动生成的worker文件入口路径

* * *

### [#](#workerTimeout) workerTimeout

• **workerTimeout**: `number`

worker执行任务超时时间
