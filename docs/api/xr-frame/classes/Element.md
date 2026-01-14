---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html
title: "# Class: Element"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / Element

# [#](#Class-Element) Class: Element

元素，系统核心之一。

本质上就是对应于`xml`中标签，所有的标签的实现都是继承自`Element`的，其一般不包含逻辑，仅仅是通过`defaultComponents`和`dataMapping`定义组件的集合与映射。 自定义元素最后使用{#@link registerElement}。

## [#](#Hierarchy) Hierarchy

-   **`Element`**
    
    ↳ [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)
    
    ↳ [`XRNode`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html)
    
    ↳ [`XRShadow`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRShadow.html)
    
    ↳ [`XRCamera`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRCamera.html)
    
    ↳ [`XRMesh`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRMesh.html)
    
    ↳ [`XRLight`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRLight.html)
    
    ↳ [`XRMaterial`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRMaterial.html)
    
    ↳ [`XRAssetRenderTexture`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRAssetRenderTexture.html)
    
    ↳ [`XRAssetLoad`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRAssetLoad.html)
    
    ↳ [`XRAssets`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRAssets.html)
    
    ↳ [`XREnv`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XREnv.html)
    
    ↳ [`XRARTracker`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRARTracker.html)
    
    ↳ [`XRText`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRText.html)
    
    ↳ [`XRParticle`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRParticle.html)
    
    ↳ [`XRAssetPostProcess`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRAssetPostProcess.html)
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#constructor)

### [#](#Properties) Properties

-   [dataMapping](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#dataMapping)
-   [defaultComponents](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#defaultComponents)
-   [TYPE](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#TYPE)

### [#](#Accessors) Accessors

-   [event](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#event)
-   [id](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#id)
-   [inXML](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#inXML)
-   [name](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#name)
-   [parent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#parent)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#scene)

### [#](#Methods) Methods

-   [addChild](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#addChild)
-   [addComponent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#addComponent)
-   [dfs](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#dfs)
-   [getChildAtIndex](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildAtIndex)
-   [getChildByClass](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildByClass)
-   [getChildByFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildByFilter)
-   [getChildByName](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildByName)
-   [getChildrenByFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildrenByFilter)
-   [getChildrenByName](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildrenByName)
-   [getComponent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getComponent)
-   [release](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#release)
-   [removeChild](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#removeChild)
-   [removeComponent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#removeComponent)
-   [setAttribute](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#setAttribute)
-   [setId](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#setId)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new Element**(`_type`, `triggerEvent`)

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `_type` | `string` |
| `triggerEvent` | `TFrameworkEventTrigger` |

## [#](#Properties-2) Properties

### [#](#dataMapping) dataMapping

• `Readonly` **dataMapping**: `Object`

`Element`的数据映射。它是为了给组件的属性提供一个方便的用法，比如：

```ts
{
  position: [transform, position]
}

```

就是将`xml`中写在这个`Element`的`position`直接映射到了`transform`组件的`position`属性上。

**通常来讲，所有的驼峰如`nodeId`都会被映射为小写加中划线`node-id`**。

#### [#](#Index-signature) Index signature

▪ \[key: `string`\]: `string`\[\]

* * *

### [#](#defaultComponents) defaultComponents

• `Readonly` **defaultComponents**: [`IEntityComponents`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEntityComponents.html)

`Element`的默认组件集合，详见[IEntityComponents](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEntityComponents.html)。

* * *

### [#](#TYPE) TYPE

▪ `Static` **TYPE**: `string` = `'element'`

## [#](#Accessors-2) Accessors

### [#](#event) event

• `get` **event**(): [`EventManager`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EventManager.html)

事件管理器。

#### [#](#Returns) Returns

[`EventManager`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/EventManager.html)

* * *

### [#](#id) id

• `get` **id**(): `string`

写在`xml`上的那个`id`，要求唯一。

#### [#](#Returns-2) Returns

`string`

* * *

### [#](#inXML) inXML

• `get` **inXML**(): `boolean`

元素是否在`xml`中，若是`xr-shadow`下的节点，则为`false`。

#### [#](#Returns-3) Returns

`boolean`

* * *

### [#](#name) name

• `get` **name**(): `string`

名字，写在`xml`上的那个`name`，不唯一。

#### [#](#Returns-4) Returns

`string`

• `set` **name**(`value`): `void`

名字，写在`xml`上的那个`name`，不唯一。

#### [#](#Parameters-2) Parameters

| Name | Type |
| --- | --- |
| `value` | `string` |

#### [#](#Returns-5) Returns

`void`

* * *

### [#](#parent) parent

• `get` **parent**(): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

父元素。

#### [#](#Returns-6) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)

* * *

### [#](#scene) scene

• `get` **scene**(): [`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

场景实例。

#### [#](#Returns-7) Returns

[`Scene`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Scene.html)

## [#](#Methods-2) Methods

### [#](#addChild) addChild

▸ **addChild**(`child`): `void`

手动添加一个子节点，**注意需要保证当前节点是`xr-shadow`或其子节点**。

#### [#](#Parameters-3) Parameters

| Name | Type |
| --- | --- |
| `child` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |

#### [#](#Returns-8) Returns

`void`

* * *

### [#](#addComponent) addComponent

▸ **addComponent**<`T`\>(`clz`, `options?`): `T`

手动添加一个`Component`。

#### [#](#Type-parameters) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<`any`, `T`\> |

#### [#](#Parameters-4) Parameters

| Name | Type |
| --- | --- |
| `clz` | () => `T` |
| `options?` | `T`\[`"__DATA_TYPE"`\] |

#### [#](#Returns-9) Returns

`T`

* * *

### [#](#dfs) dfs

▸ **dfs**<`T`\>(`callback`, `defaultParams?`, `excludeRoot?`, `stop?`): `void`

递归遍历元素的所有子孙节点。

#### [#](#Type-parameters-2) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends `unknown` |

#### [#](#Parameters-5) Parameters

| Name | Type |
| --- | --- |
| `callback` | (`element`: [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html), `params?`: `T`) => `T` |
| `defaultParams?` | `T` |
| `excludeRoot?` | `boolean` |
| `stop` | (`element`: [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html), `params?`: `T`) => `boolean` |

#### [#](#Returns-10) Returns

`void`

* * *

### [#](#getChildAtIndex) getChildAtIndex

▸ **getChildAtIndex**<`T`\>(`index`): `T`

获取第`index`个子元素。

#### [#](#Type-parameters-3) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)<`T`\> = [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |

#### [#](#Parameters-6) Parameters

| Name | Type |
| --- | --- |
| `index` | `number` |

#### [#](#Returns-11) Returns

`T`

* * *

### [#](#getChildByClass) getChildByClass

▸ **getChildByClass**<`T`\>(`clz`): `T`

通过元素的类获取子元素。

#### [#](#Type-parameters-4) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)<`T`\> = [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |

#### [#](#Parameters-7) Parameters

| Name | Type |
| --- | --- |
| `clz` | (...`args`: `any`\[\]) => `T` |

#### [#](#Returns-12) Returns

`T`

* * *

### [#](#getChildByFilter) getChildByFilter

▸ **getChildByFilter**<`T`\>(`filter`): `T`

通过`filter`获取子元素。

#### [#](#Type-parameters-5) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)<`T`\> = [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |

#### [#](#Parameters-8) Parameters

| Name | Type |
| --- | --- |
| `filter` | (`child`: [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)) => `boolean` |

#### [#](#Returns-13) Returns

`T`

* * *

### [#](#getChildByName) getChildByName

▸ **getChildByName**<`T`\>(`name`): `T`

通过元素的名字`name`获取子元素。

#### [#](#Type-parameters-6) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)<`T`\> = [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |

#### [#](#Parameters-9) Parameters

| Name | Type |
| --- | --- |
| `name` | `string` |

#### [#](#Returns-14) Returns

`T`

* * *

### [#](#getChildrenByFilter) getChildrenByFilter

▸ **getChildrenByFilter**(`filter`): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)\[\]

通过`filter`获取子元素列表。

#### [#](#Parameters-10) Parameters

| Name | Type |
| --- | --- |
| `filter` | (`child`: [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)) => `boolean` |

#### [#](#Returns-15) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)\[\]

* * *

### [#](#getChildrenByName) getChildrenByName

▸ **getChildrenByName**(`name`): [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)\[\]

通过元素的名字`name`获取子元素们。

#### [#](#Parameters-11) Parameters

| Name | Type |
| --- | --- |
| `name` | `string` |

#### [#](#Returns-16) Returns

[`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)\[\]

* * *

### [#](#getComponent) getComponent

▸ **getComponent**<`T`\>(`clzName`): `T`

获取一个`Component`，可以使用类或者名字获取。

#### [#](#Type-parameters-7) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<`any`, `T`\> |

#### [#](#Parameters-12) Parameters

| Name | Type |
| --- | --- |
| `clzName` | `string` |

#### [#](#Returns-17) Returns

`T`

▸ **getComponent**<`T`\>(`clz`): `T`

#### [#](#Type-parameters-8) Type parameters

| Name | Type |
| --- | --- |
| `T` | extends [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<`any`, `T`\> |

#### [#](#Parameters-13) Parameters

| Name | Type |
| --- | --- |
| `clz` | () => `T` |

#### [#](#Returns-18) Returns

`T`

* * *

### [#](#release) release

▸ **release**(): `void`

仅限自己创建的节点使用，否则后果自负。

#### [#](#Returns-19) Returns

`void`

* * *

### [#](#removeChild) removeChild

▸ **removeChild**(`child`): `void`

手动移除一个子节点，**注意需要保证当前节点是`xr-shadow`或其子节点**。 **只调用removeChild没有办法走进子节点的onRelease里**，需要手动调用子节点的release才行。

#### [#](#Parameters-14) Parameters

| Name | Type |
| --- | --- |
| `child` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |

#### [#](#Returns-20) Returns

`void`

* * *

### [#](#removeComponent) removeComponent

▸ **removeComponent**(`clz`): `void`

手动移除一个`Component`，注意保证其不在`xml`上。

#### [#](#Parameters-15) Parameters

| Name | Type |
| --- | --- |
| `clz` | () => [`Component`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Component.html)<`any`\> |

#### [#](#Returns-21) Returns

`void`

* * *

### [#](#setAttribute) setAttribute

▸ **setAttribute**(`name`, `value`): `void`

设置一个属性，对应于`xml`标签中的那些属性，值为字符串。 **一般建议使用`component`的`setData`方法**！！！

#### [#](#Parameters-16) Parameters

| Name | Type |
| --- | --- |
| `name` | `string` |
| `value` | `string` |

#### [#](#Returns-22) Returns

`void`

* * *

### [#](#setId) setId

▸ **setId**(`id`): `void`

仅限自己创建的节点使用，否则后果自负。

#### [#](#Parameters-17) Parameters

| Name | Type |
| --- | --- |
| `id` | `string` |

#### [#](#Returns-23) Returns

`void`
