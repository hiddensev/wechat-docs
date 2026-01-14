---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html
title: "# Class: MeshShape"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / MeshShape

# [#](#Class-MeshShape) Class: MeshShape

利用当前元素下的[Mesh组件](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Mesh.html)或[GLTF组件](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/GLTF.html)，创建一个完全贴合的轮廓。如果当前元素下不存在Mesh组件或GLTF组件，则不生效。 可通过在标签上添加`mesh-shape`属性来为元素添加该组件。

> ⚠️ 如果Mesh或GLTF内部结构非常复杂，创建和维持该组件可能会占用较多的资源。如果发现该组件会导致小程序性能下降，可以考虑改用其他轮廓类型，并开启[autoFit](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html#autoFit)属性。

> ⚠️ MeshShape使用的Mesh的顶点数量不能超过65535个。如果超过了，推荐使用CubeShape+autoFit来代替。

**`see`** [IMeshShapeData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html)

## [#](#Hierarchy) Hierarchy

-   [`Shape`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)<[`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html)\>
    
    ↳ **`MeshShape`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#constructor)

### [#](#Events) Events

-   [onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#onAdd)
-   [onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#onRelease)
-   [onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#onRemove)
-   [onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#onTick)
-   [onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#onUpdate)

### [#](#Properties) Properties

-   [implType](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#implType)
-   [priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#priority)
-   [schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#schema)
-   [shadowRoot](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#shadowRoot)
-   [EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#EVENTS)

### [#](#Accessors) Accessors

-   [el](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#el)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#scene)
-   [type](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#type)
-   [version](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#version)

### [#](#Methods) Methods

-   [getBasicImpl](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#getBasicImpl)
-   [getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#getData)
-   [getGLTFRootShape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#getGLTFRootShape)
-   [getShadowShapes](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#getShadowShapes)
-   [initDelegates](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#initDelegates)
-   [resetListeners](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#resetListeners)
-   [setAsShadow](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#setAsShadow)
-   [setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#setData)
-   [setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/MeshShape.html#setDataOne)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new MeshShape**()

#### [#](#Inherited-from) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#constructor)

## [#](#Events-2) Events

### [#](#onAdd) onAdd

▸ **onAdd**(`parent`, `data`): `void`

所挂载的`element`被挂载到场景时触发的回调。

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `parent` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |
| `data` | [`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html) |

#### [#](#Returns) Returns

`void`

#### [#](#Inherited-from-2) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[onAdd](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#onAdd)

* * *

### [#](#onRelease) onRelease

▸ **onRelease**(`data`): `void`

从被挂载的`element`上被移除，或是`element`被销毁时，触发的回调。 一般用于释放持有的资源。

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `data` | [`IShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html) |

#### [#](#Returns-2) Returns

`void`

#### [#](#Inherited-from-3) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[onRelease](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#onRelease)

* * *

### [#](#onRemove) onRemove

▸ **onRemove**(`parent`, `data`): `void`

所挂载的`element`从父节点`parent`被移除时，或者自己从`element`上被移除时，触发的回调。 一般用于消除功能的运作。 **如果一个组件的元素直接被销毁了，那这个组件就不会经历onRemove而是直接进入onRelease。**

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `parent` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |
| `data` | [`IShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html) |

#### [#](#Returns-3) Returns

`void`

#### [#](#Inherited-from-4) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[onRemove](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#onRemove)

* * *

### [#](#onTick) onTick

▸ **onTick**(`dateTime`, `data`): `void`

渲染每帧触发的回调。

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `dateTime` | `number` |
| `data` | [`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html) |

#### [#](#Returns-4) Returns

`void`

#### [#](#Inherited-from-5) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[onTick](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#onTick)

* * *

### [#](#onUpdate) onUpdate

▸ **onUpdate**(`data`, `preData`): `void`

数据更新时触发的回调。

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `data` | [`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html) |
| `preData` | [`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html) |

#### [#](#Returns-5) Returns

`void`

#### [#](#Inherited-from-6) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[onUpdate](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#onUpdate)

## [#](#Properties-2) Properties

### [#](#implType) implType

• **implType**: `ShapeImplType`

#### [#](#Inherited-from-7) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[implType](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#implType)

* * *

### [#](#priority) priority

• `Readonly` **priority**: `number` = `400`

自定义组件的更新优先级。

#### [#](#Inherited-from-8) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[priority](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#priority)

* * *

### [#](#schema) schema

• `Readonly` **schema**: [`IComponentSchema`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IComponentSchema.html)

自定义组件的`schema`。

#### [#](#Overrides) Overrides

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[schema](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#schema)

* * *

### [#](#shadowRoot) shadowRoot

• `Optional` **shadowRoot**: `GLTFAbstractShape`<[`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html)\>

#### [#](#Inherited-from-9) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[shadowRoot](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#shadowRoot)

* * *

### [#](#EVENTS) EVENTS

▪ `Static` **EVENTS**: `string`\[\]

#### [#](#Overrides-2) Overrides

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[EVENTS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#EVENTS)

## [#](#Accessors-2) Accessors

### [#](#el) el

• `get` **el**(): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

挂载的元素。

#### [#](#Returns-6) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

当前场景。

#### [#](#Returns-7) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

* * *

### [#](#type) type

• `get` **type**(): [`EShapeType`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EShapeType.html)

#### [#](#Returns-8) Returns

[`EShapeType`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/enums/EShapeType.html)

* * *

### [#](#version) version

• `get` **version**(): `number`

当前版本，每次有数据更新都会增加，可以用作和其他组件合作的依据。

#### [#](#Returns-9) Returns

`number`

## [#](#Methods-2) Methods

### [#](#getBasicImpl) getBasicImpl

▸ **getBasicImpl**(): `BasicShape`<[`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html)\>

#### [#](#Returns-10) Returns

`BasicShape`<[`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html)\>

#### [#](#Inherited-from-10) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[getBasicImpl](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#getBasicImpl)

* * *

### [#](#getData) getData

▸ **getData**<`T`\>(`key`): [`IShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html)\[`T`\]

获取一个当前值。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`IShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html) |

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |

#### [#](#Returns-11) Returns

[`IShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html)\[`T`\]

#### [#](#Inherited-from-11) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[getData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#getData)

* * *

### [#](#getGLTFRootShape) getGLTFRootShape

▸ **getGLTFRootShape**(): [`Shape`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)<[`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html)\>

#### [#](#Returns-12) Returns

[`Shape`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)<[`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html)\>

#### [#](#Inherited-from-12) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[getGLTFRootShape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#getGLTFRootShape)

* * *

### [#](#getShadowShapes) getShadowShapes

▸ **getShadowShapes**(): [`Shape`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)<[`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html)\>\[\]

#### [#](#Returns-13) Returns

[`Shape`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html)<[`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html)\>\[\]

#### [#](#Inherited-from-13) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[getShadowShapes](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#getShadowShapes)

* * *

### [#](#initDelegates) initDelegates

▸ **initDelegates**(`el`): `void`

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `el` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |

#### [#](#Returns-14) Returns

`void`

#### [#](#Inherited-from-14) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[initDelegates](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#initDelegates)

* * *

### [#](#resetListeners) resetListeners

▸ **resetListeners**(): `void`

#### [#](#Returns-15) Returns

`void`

#### [#](#Inherited-from-15) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[resetListeners](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#resetListeners)

* * *

### [#](#setAsShadow) setAsShadow

▸ **setAsShadow**(`root`, `transform`): `void`

#### [#](#Parameters-8) Parameters

| Name | Type |
| --- | --- |
| `root` | `GLTFAbstractShape`<[`IMeshShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IMeshShapeData.html)\> |
| `transform` | `TQS` |

#### [#](#Returns-16) Returns

`void`

#### [#](#Inherited-from-16) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[setAsShadow](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#setAsShadow)

* * *

### [#](#setData) setData

▸ **setData**(`data`): `void`

不通过`xml`而是直接设置`data`，注意值的类型需要和`schema`中一致。

#### [#](#Parameters-9) Parameters

| Name | Type |
| --- | --- |
| `data` | `Partial`<[`IShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html)\> |

#### [#](#Returns-17) Returns

`void`

#### [#](#Inherited-from-17) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[setData](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#setData)

* * *

### [#](#setDataOne) setDataOne

▸ **setDataOne**<`T`\>(`key`, `value`): `void`

设置一个数据。

#### [#](#Type-parameters-2) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends keyof [`IShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html) |

#### [#](#Parameters-10) Parameters

| Name | Type |
| --- | --- |
| `key` | `T` |
| `value` | [`IShapeData`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IShapeData.html)\[`T`\] |

#### [#](#Returns-18) Returns

`void`

#### [#](#Inherited-from-18) Inherited from

[Shape](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html).[setDataOne](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Shape.html#setDataOne)
