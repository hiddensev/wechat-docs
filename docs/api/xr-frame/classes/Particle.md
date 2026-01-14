---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html
title: "# Class: Particle"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / Particle

# [#](#Class-Particle) Class: Particle

## [#](#Hierarchy) Hierarchy

-   `BasicParticle`
    
    ↳ **`Particle`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#onUpdate)

### [#](#Properties) Properties

-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#priority)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#schema)
-   [subEmitters](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#subEmitters)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#EVENTS)

### [#](#Accessors) Accessors

-   [billboardMode](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#billboardMode)
-   [data](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#data)
-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#el)
-   [emitterPosition](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#emitterPosition)
-   [id](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#id)
-   [material](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#material)
-   [particleEmitter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#particleEmitter)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#scene)
-   [spriteChangeSpeed](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#spriteChangeSpeed)
-   [useBillboard](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#useBillboard)
-   [useRampGradients](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#useRampGradients)
-   [useRandomSpriteCellIndex](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#useRandomSpriteCellIndex)
-   [useSpriteCellLoop](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#useSpriteCellLoop)
-   [useSpriteSheet](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#useSpriteSheet)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#version)

### [#](#Methods) Methods

-   [addAlphaGradient](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#addAlphaGradient)
-   [addColorGradient](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#addColorGradient)
-   [addColorRemapGradient](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#addColorRemapGradient)
-   [addDragGradient](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#addDragGradient)
-   [addLimitSpeedGradient](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#addLimitSpeedGradient)
-   [addRampGradient](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#addRampGradient)
-   [addSizeGradient](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#addSizeGradient)
-   [addSpeedScaleGradient](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#addSpeedScaleGradient)
-   [clone](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#clone)
-   [createBoxEmitter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#createBoxEmitter)
-   [createPointEmitter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#createPointEmitter)
-   [createSphereEmitter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#createSphereEmitter)
-   [createSubEmitter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#createSubEmitter)
-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#getData)
-   [initParticle](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#initParticle)
-   [resetParticle](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#resetParticle)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#setDataOne)
-   [start](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#start)
-   [stop](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html#stop)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new Particle**()

#### [#](#Inherited-from) Inherited from

BasicParticle.constructor

## [#](#Events-2) Events

### [#](#onAdd) onAdd

• **onAdd**:

* * *

### [#](#onRelease) onRelease

• **onRelease**:

* * *

### [#](#onRemove) onRemove

• **onRemove**:

* * *

### [#](#onTick) onTick

• **onTick**:

* * *

### [#](#onUpdate) onUpdate

• **onUpdate**:

## [#](#Properties-2) Properties

### [#](#priority) priority

• `Readonly` **priority**: `number` = `300`

#### [#](#Overrides) Overrides

BasicParticle.priority

* * *

### [#](#schema) schema

• `Readonly` **schema**: [`IComponentSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IComponentSchema.html)

详见[ParticleSchema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#ParticleSchema)。

#### [#](#Inherited-from-2) Inherited from

BasicParticle.schema

* * *

### [#](#subEmitters) subEmitters

• **subEmitters**: `any` = `null`

* * *

### [#](#EVENTS) EVENTS

▪ `Static` **EVENTS**: `string`\[\]

#### [#](#Overrides-2) Overrides

BasicParticle.EVENTS

## [#](#Accessors-2) Accessors

### [#](#billboardMode) billboardMode

• `get` **billboardMode**(): `number`

#### [#](#Returns) Returns

`number`

• `set` **billboardMode**(`value`): `void`

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `value` | `number` |

#### [#](#Returns-2) Returns

`void`

* * *

### [#](#data) data

• `get` **data**(): [`IParticleData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html)

#### [#](#Returns-3) Returns

[`IParticleData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html)

• `set` **data**(`value`): `void`

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `value` | [`IParticleData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html) |

#### [#](#Returns-4) Returns

`void`

* * *

### [#](#el) el

• `get` **el**(): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

挂载的元素。

#### [#](#Returns-5) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#emitterPosition) emitterPosition

• `get` **emitterPosition**(): [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

#### [#](#Returns-6) Returns

[`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html)

• `set` **emitterPosition**(`value`): `void`

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `value` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) |

#### [#](#Returns-7) Returns

`void`

* * *

### [#](#id) id

• `get` **id**(): `number`

#### [#](#Returns-8) Returns

`number`

* * *

### [#](#material) material

• `get` **material**(): [`Material`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Material.html)

#### [#](#Returns-9) Returns

[`Material`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Material.html)

• `set` **material**(`value`): `void`

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `value` | [`Material`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Material.html) |

#### [#](#Returns-10) Returns

`void`

* * *

### [#](#particleEmitter) particleEmitter

• `get` **particleEmitter**(): `BasicShapeEmitter`

#### [#](#Returns-11) Returns

`BasicShapeEmitter`

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-12) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#spriteChangeSpeed) spriteChangeSpeed

• `get` **spriteChangeSpeed**(): `number`

#### [#](#Returns-13) Returns

`number`

* * *

### [#](#useBillboard) useBillboard

• `get` **useBillboard**(): `boolean`

#### [#](#Returns-14) Returns

`boolean`

• `set` **useBillboard**(`value`): `void`

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `value` | `boolean` |

#### [#](#Returns-15) Returns

`void`

* * *

### [#](#useRampGradients) useRampGradients

• `get` **useRampGradients**(): `boolean`

#### [#](#Returns-16) Returns

`boolean`

• `set` **useRampGradients**(`value`): `void`

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `value` | `boolean` |

#### [#](#Returns-17) Returns

`void`

* * *

### [#](#useRandomSpriteCellIndex) useRandomSpriteCellIndex

• `get` **useRandomSpriteCellIndex**(): `boolean`

#### [#](#Returns-18) Returns

`boolean`

* * *

### [#](#useSpriteCellLoop) useSpriteCellLoop

• `get` **useSpriteCellLoop**(): `boolean`

#### [#](#Returns-19) Returns

`boolean`

* * *

### [#](#useSpriteSheet) useSpriteSheet

• `get` **useSpriteSheet**(): `boolean`

#### [#](#Returns-20) Returns

`boolean`

• `set` **useSpriteSheet**(`value`): `void`

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `value` | `boolean` |

#### [#](#Returns-21) Returns

`void`

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-22) Returns

`number`

## [#](#Methods-2) Methods

### [#](#addAlphaGradient) addAlphaGradient

▸ **addAlphaGradient**(`gradient`, `alpha`, `alpha2?`): `void`

添加粒子运动过程中的透明度变化规则。

#### [#](#Parameters-8) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `gradient` | `number` | 指定所处粒子生命周期的阶段 |
| `alpha` | `number` | 指定粒子颜色透明度的左区间\[0-1\] |
| `alpha2?` | `number` | 指定粒子颜色透明度的右区间\[0-1\] |

#### [#](#Returns-23) Returns

`void`

#### [#](#Inherited-from-3) Inherited from

BasicParticle.addAlphaGradient

* * *

### [#](#addColorGradient) addColorGradient

▸ **addColorGradient**(`gradient`, `color1`, `color2?`): `void`

添加粒子运动过程中的颜色变化规则。

#### [#](#Parameters-9) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `gradient` | `number` | 指定所处粒子生命周期的阶段 |
| `color1` | [`Vector4`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector4.html) | 指定粒子颜色的左区间 |
| `color2?` | [`Vector4`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector4.html) | 指定粒子颜色的右区间 |

#### [#](#Returns-24) Returns

`void`

#### [#](#Inherited-from-4) Inherited from

BasicParticle.addColorGradient

* * *

### [#](#addColorRemapGradient) addColorRemapGradient

▸ **addColorRemapGradient**(`gradient`, `min`, `max?`): `void`

添加粒子运动过程中的透明度变化范围。

#### [#](#Parameters-10) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `gradient` | `number` | 指定所处粒子生命周期的阶段 |
| `min` | `number` | 指定粒子透明度值的左区间 |
| `max?` | `number` | 指定粒子透明度值的右区间 |

#### [#](#Returns-25) Returns

`void`

#### [#](#Inherited-from-5) Inherited from

BasicParticle.addColorRemapGradient

* * *

### [#](#addDragGradient) addDragGradient

▸ **addDragGradient**(`gradient`, `drag`, `drag2?`): `void`

添加粒子运动过程中的阻力规则。

#### [#](#Parameters-11) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `gradient` | `number` | 指定所处粒子生命周期的阶段 |
| `drag` | `number` | \- |
| `drag2?` | `number` | \- |

#### [#](#Returns-26) Returns

`void`

#### [#](#Inherited-from-6) Inherited from

BasicParticle.addDragGradient

* * *

### [#](#addLimitSpeedGradient) addLimitSpeedGradient

▸ **addLimitSpeedGradient**(`gradient`, `limitSpeed`, `limitSpeed2?`): `void`

添加粒子运动过程中的速度限制规则。

#### [#](#Parameters-12) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `gradient` | `number` | 指定所处粒子生命周期的阶段 |
| `limitSpeed` | `number` | 指定粒子限制速度的左区间 |
| `limitSpeed2?` | `number` | 指定粒子限制速度的右区间 |

#### [#](#Returns-27) Returns

`void`

#### [#](#Inherited-from-7) Inherited from

BasicParticle.addLimitSpeedGradient

* * *

### [#](#addRampGradient) addRampGradient

▸ **addRampGradient**(`gradient`, `color`): `void`

添加粒子运动过程中的根据透明度影响的颜色变化规则，将通过颜色变化图纹理进行采样。

#### [#](#Parameters-13) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `gradient` | `any` | 指定粒子颜色变化图的具体位置，对应具体值应为(1-alpha) |
| `color` | `any` | 指定该位置的颜色 |

#### [#](#Returns-28) Returns

`void`

#### [#](#Inherited-from-8) Inherited from

BasicParticle.addRampGradient

* * *

### [#](#addSizeGradient) addSizeGradient

▸ **addSizeGradient**(`gradient`, `size`, `size2?`): `void`

添加粒子运动过程中的尺寸变化规则。

#### [#](#Parameters-14) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `gradient` | `number` | 指定所处粒子生命周期的阶段 |
| `size` | `number` | 指定粒子尺寸的左区间 |
| `size2?` | `number` | 指定粒子尺寸的右区间 |

#### [#](#Returns-29) Returns

`void`

#### [#](#Inherited-from-9) Inherited from

BasicParticle.addSizeGradient

* * *

### [#](#addSpeedScaleGradient) addSpeedScaleGradient

▸ **addSpeedScaleGradient**(`gradient`, `speed`, `speed2?`): `void`

添加粒子运动过程中的速度变化规则。

#### [#](#Parameters-15) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `gradient` | `number` | 指定所处粒子生命周期的阶段 |
| `speed` | `number` | 指定粒子速度的左区间 |
| `speed2?` | `number` | 指定粒子速度的右区间 |

#### [#](#Returns-30) Returns

`void`

#### [#](#Inherited-from-10) Inherited from

BasicParticle.addSpeedScaleGradient

* * *

### [#](#clone) clone

▸ **clone**(): [`Particle`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html)

获取一个拷贝的粒子系统。

#### [#](#Returns-31) Returns

[`Particle`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Particle.html)

#### [#](#Inherited-from-11) Inherited from

BasicParticle.clone

* * *

### [#](#createBoxEmitter) createBoxEmitter

▸ **createBoxEmitter**(`direction1`, `direction2`, `minEmitBox`, `maxEmitBox`): `default`

创建一个箱形发射器。

#### [#](#Parameters-16) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `direction1` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) | 粒子运动方向左区间 |
| `direction2` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) | 粒子运动方向右区间 |
| `minEmitBox` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) | 粒子生成位置最小允许坐标 |
| `maxEmitBox` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) | 粒子生成位置最大允许坐标 |

#### [#](#Returns-32) Returns

`default`

箱形发射器

#### [#](#Inherited-from-12) Inherited from

BasicParticle.createBoxEmitter

* * *

### [#](#createPointEmitter) createPointEmitter

▸ **createPointEmitter**(`direction1`, `direction2`): `default`

创建一个点发射器。

#### [#](#Parameters-17) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `direction1` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) | 粒子运动方向左区间 |
| `direction2` | [`Vector3`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Vector3.html) | 粒子运动方向右区间 |

#### [#](#Returns-33) Returns

`default`

点发射器

#### [#](#Inherited-from-13) Inherited from

BasicParticle.createPointEmitter

* * *

### [#](#createSphereEmitter) createSphereEmitter

▸ **createSphereEmitter**(`radius`, `radiusRange`, `arc`, `randomizeDirection`): `default`

创建一个球形发射器。

#### [#](#Parameters-18) Parameters

| Name | Type | Description |
| --- | --- | --- |
| `radius` | `number` | 球形半径 |
| `radiusRange` | `number` | 球形区域内的覆盖范围\[0-1\] |
| `arc` | `number` | 粒子在球形内生成的角度区间\[0-360\] |
| `randomizeDirection` | `number` | 粒子运动方向偏离程度\[0-1\] |

#### [#](#Returns-34) Returns

`default`

球形发射器

#### [#](#Inherited-from-14) Inherited from

BasicParticle.createSphereEmitter

* * *

### [#](#createSubEmitter) createSubEmitter

▸ **createSubEmitter**(`data`): `SubEmitter`

获取一个粒子子发射器。

#### [#](#Parameters-19) Parameters

| Name | Type |
| --- | --- |
| `data` | [`IParticleData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html) |

#### [#](#Returns-35) Returns

`SubEmitter`

#### [#](#Inherited-from-15) Inherited from

BasicParticle.createSubEmitter

* * *

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): [`IParticleData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html)\[`T`\]

获取一个当前值。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`IParticleData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html) |

#### [#](#Parameters-20) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-36) Returns

[`IParticleData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html)\[`T`\]

#### [#](#Inherited-from-16) Inherited from

BasicParticle.getData

* * *

### [#](#initParticle) initParticle

▸ **initParticle**(`data`): `void`

初始化粒子系统的状态。

#### [#](#Parameters-21) Parameters

| Name | Type |
| --- | --- |
| `data` | [`IParticleData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html) |

#### [#](#Returns-37) Returns

`void`

* * *

### [#](#resetParticle) resetParticle

▸ **resetParticle**(): `void`

重置粒子系统的状态。

#### [#](#Returns-38) Returns

`void`

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-22) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<[`IParticleData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html)\> |

#### [#](#Returns-39) Returns

`void`

#### [#](#Inherited-from-17) Inherited from

BasicParticle.setData

* * *

### [#](#setDataOne) setDataOne

▸ **setDataOne**<`T`\>(`key`, `value`): `void`

设置一个数据。

#### [#](#Type-parameters-2) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`IParticleData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html) |

#### [#](#Parameters-23) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | [`IParticleData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IParticleData.html)\[`T`\] |

#### [#](#Returns-40) Returns

`void`

#### [#](#Inherited-from-18) Inherited from

BasicParticle.setDataOne

* * *

### [#](#start) start

▸ **start**(`delay?`): `void`

粒子系统开始播放。

#### [#](#Parameters-24) Parameters

| Name | Type | Default value | Description |
| --- | --- | --- | --- |
| `delay` | `number` | `0` | 设定粒子延时几秒后再播放。 |

#### [#](#Returns-41) Returns

`void`

* * *

### [#](#stop) stop

▸ **stop**(): `void`

停止粒子系统与其子发射器的播放。

#### [#](#Returns-42) Returns

`void`
