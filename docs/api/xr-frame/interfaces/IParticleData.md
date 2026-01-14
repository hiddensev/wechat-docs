---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html
title: "# Interface: IParticleData"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / IParticleData

# [#](#Interface-IParticleData) Interface: IParticleData

[Particle](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html)组件数据接口。

## [#](#Table-of-contents) Table of contents

### [#](#Properties) Properties

-   [angle](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#angle)
-   [angularSpeed](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#angularSpeed)
-   [atlas](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#atlas)
-   [atlasFrames](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#atlasFrames)
-   [atlasLoop](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#atlasLoop)
-   [atlasRandom](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#atlasRandom)
-   [atlasSpeed](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#atlasSpeed)
-   [burstCount](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#burstCount)
-   [burstCycle](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#burstCycle)
-   [burstInterval](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#burstInterval)
-   [burstTime](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#burstTime)
-   [capacity](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#capacity)
-   [colorChange](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#colorChange)
-   [delay](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#delay)
-   [emitRate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#emitRate)
-   [emitterProps](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#emitterProps)
-   [emitterType](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#emitterType)
-   [endColor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#endColor)
-   [gravity](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#gravity)
-   [lifeTime](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#lifeTime)
-   [mesh](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#mesh)
-   [neverCull](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#neverCull)
-   [prewarmCycles](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#prewarmCycles)
-   [renderMode](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#renderMode)
-   [scaleX](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#scaleX)
-   [scaleY](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#scaleY)
-   [size](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#size)
-   [sizeChange](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#sizeChange)
-   [speed](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#speed)
-   [speedChange](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#speedChange)
-   [speedDampen](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#speedDampen)
-   [startColor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#startColor)
-   [startColor2](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#startColor2)
-   [states](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#states)
-   [stopDuration](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#stopDuration)
-   [texture](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#texture)
-   [uniforms](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html#uniforms)

## [#](#Properties-2) Properties

### [#](#angle) angle

• `Optional` **angle**: `number`\[\]

初始角度。

* * *

### [#](#angularSpeed) angularSpeed

• `Optional` **angularSpeed**: `number`\[\]

角速度。

* * *

### [#](#atlas) atlas

• `Optional` **atlas**: [`Atlas`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Atlas.html)

动画图集信息。

* * *

### [#](#atlasFrames) atlasFrames

• `Optional` **atlasFrames**: `string`\[\]

指定图集帧名。

* * *

### [#](#atlasLoop) atlasLoop

• `Optional` **atlasLoop**: `boolean`

是否循环播放图集。

* * *

### [#](#atlasRandom) atlasRandom

• `Optional` **atlasRandom**: `boolean`

是否随机播放图集。

* * *

### [#](#atlasSpeed) atlasSpeed

• `Optional` **atlasSpeed**: `number`

图集切换速度。

* * *

### [#](#burstCount) burstCount

• `Optional` **burstCount**: `number`

* * *

### [#](#burstCycle) burstCycle

• `Optional` **burstCycle**: `number`

* * *

### [#](#burstInterval) burstInterval

• `Optional` **burstInterval**: `number`

* * *

### [#](#burstTime) burstTime

• `Optional` **burstTime**: `number`

* * *

### [#](#capacity) capacity

• `Optional` **capacity**: `number`

最大粒子数目。

* * *

### [#](#colorChange) colorChange

• `Optional` **colorChange**: \[`string`, `string`\]\[\]

* * *

### [#](#delay) delay

• `Optional` **delay**: `number`

粒子系统启动延时秒数。

* * *

### [#](#emitRate) emitRate

• `Optional` **emitRate**: `number`

每秒粒子发射数。

* * *

### [#](#emitterProps) emitterProps

• `Optional` **emitterProps**: \[`string`, `string`\]\[\]

发射器属性配置。

* * *

### [#](#emitterType) emitterType

• `Optional` **emitterType**: `string`

发射器类型。

* * *

### [#](#endColor) endColor

• `Optional` **endColor**: `number`\[\]

粒子结束时颜色。

* * *

### [#](#gravity) gravity

• `Optional` **gravity**: `number`

y轴方向上的每秒位移。

* * *

### [#](#lifeTime) lifeTime

• `Optional` **lifeTime**: `number`\[\]

生命周期时长。

* * *

### [#](#mesh) mesh

• `Optional` **mesh**: [`Geometry`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Geometry.html)

网格信息。

* * *

### [#](#neverCull) neverCull

• `Optional` **neverCull**: `boolean`

* * *

### [#](#prewarmCycles) prewarmCycles

• `Optional` **prewarmCycles**: `number`

粒子预渲染周期数。

* * *

### [#](#renderMode) renderMode

• `Optional` **renderMode**: `string`

渲染模式。

* * *

### [#](#scaleX) scaleX

• `Optional` **scaleX**: `number`\[\]

粒子在x轴方向上的大小尺度。

* * *

### [#](#scaleY) scaleY

• `Optional` **scaleY**: `number`\[\]

粒子在y轴方向上的大小尺度。

* * *

### [#](#size) size

• `Optional` **size**: `number`\[\]

初始大小。

* * *

### [#](#sizeChange) sizeChange

• `Optional` **sizeChange**: \[`string`, `string`\]\[\]

* * *

### [#](#speed) speed

• `Optional` **speed**: `number`\[\]

速度。

* * *

### [#](#speedChange) speedChange

• `Optional` **speedChange**: \[`string`, `string`\]\[\]

* * *

### [#](#speedDampen) speedDampen

• `Optional` **speedDampen**: `number`

速度阻尼系数。

* * *

### [#](#startColor) startColor

• `Optional` **startColor**: `number`\[\]

粒子初始颜色左区间。

* * *

### [#](#startColor2) startColor2

• `Optional` **startColor2**: `number`\[\]

粒子初始颜色右区间。

* * *

### [#](#states) states

• `Optional` **states**: \[`string`, `string`\]\[\]

* * *

### [#](#stopDuration) stopDuration

• `Optional` **stopDuration**: `number`

粒子系统生命周期时长。

* * *

### [#](#texture) texture

• `Optional` **texture**: `default`

纹理信息。

* * *

### [#](#uniforms) uniforms

• `Optional` **uniforms**: \[`string`, `string`\]\[\]
