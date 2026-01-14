---
source: https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html
title: "# Class: XRNode"
---
[xr-frame](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/) / [Exports](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html) / XRNode

# [#](#Class-XRNode) Class: XRNode

标签为`xr-node`，场景中所有3D节点的基础。

默认组件见[NodeDefaultComponents](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#NodeDefaultComponents)，属性映射见[NodeDataMapping](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/modules.html#NodeDataMapping)。

## [#](#Hierarchy) Hierarchy

-   [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html)
    
    ↳ **`XRNode`**
    

## [#](#Table-of-contents) Table of contents

### [#](#Constructors) Constructors

-   [constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#constructor)

### [#](#Properties) Properties

-   [dataMapping](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#dataMapping)
-   [defaultComponents](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#defaultComponents)
-   [isXRNode](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#isXRNode)
-   [TYPE](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#TYPE)

### [#](#Accessors) Accessors

-   [event](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#event)
-   [id](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#id)
-   [inXML](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#inXML)
-   [name](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#name)
-   [parent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#parent)
-   [scene](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#scene)

### [#](#Methods) Methods

-   [addChild](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#addChild)
-   [addComponent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#addComponent)
-   [dfs](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#dfs)
-   [getChildAtIndex](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#getChildAtIndex)
-   [getChildByClass](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#getChildByClass)
-   [getChildByFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#getChildByFilter)
-   [getChildByName](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#getChildByName)
-   [getChildrenByFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#getChildrenByFilter)
-   [getChildrenByName](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#getChildrenByName)
-   [getComponent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#getComponent)
-   [release](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#release)
-   [removeChild](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#removeChild)
-   [removeComponent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#removeComponent)
-   [setAttribute](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#setAttribute)
-   [setId](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#setId)
-   [IS](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/XRNode.html#IS)

## [#](#Constructors-2) Constructors

### [#](#constructor) constructor

• **new XRNode**(`_type`, `triggerEvent`)

#### [#](#Parameters) Parameters

| Name | Type |
| --- | --- |
| `_type` | `string` |
| `triggerEvent` | `TFrameworkEventTrigger` |

#### [#](#Inherited-from) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[constructor](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#constructor)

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

#### [#](#Overrides) Overrides

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[dataMapping](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#dataMapping)

* * *

### [#](#defaultComponents) defaultComponents

• `Readonly` **defaultComponents**: [`IEntityComponents`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEntityComponents.html)

`Element`的默认组件集合，详见[IEntityComponents](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/interfaces/IEntityComponents.html)。

#### [#](#Overrides-2) Overrides

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[defaultComponents](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#defaultComponents)

* * *

### [#](#isXRNode) isXRNode

• `Readonly` **isXRNode**: `boolean` = `true`

* * *

### [#](#TYPE) TYPE

▪ `Static` **TYPE**: `string` = `'element'`

#### [#](#Inherited-from-2) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[TYPE](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#TYPE)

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

#### [#](#Inherited-from-3) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[addChild](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#addChild)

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

#### [#](#Inherited-from-4) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[addComponent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#addComponent)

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

#### [#](#Inherited-from-5) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[dfs](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#dfs)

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

#### [#](#Inherited-from-6) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[getChildAtIndex](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildAtIndex)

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

#### [#](#Inherited-from-7) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[getChildByClass](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildByClass)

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

#### [#](#Inherited-from-8) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[getChildByFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildByFilter)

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

#### [#](#Inherited-from-9) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[getChildByName](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildByName)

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

#### [#](#Inherited-from-10) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[getChildrenByFilter](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildrenByFilter)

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

#### [#](#Inherited-from-11) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[getChildrenByName](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getChildrenByName)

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

#### [#](#Inherited-from-12) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[getComponent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getComponent)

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

#### [#](#Inherited-from-13) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[getComponent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#getComponent)

* * *

### [#](#release) release

▸ **release**(): `void`

仅限自己创建的节点使用，否则后果自负。

#### [#](#Returns-19) Returns

`void`

#### [#](#Inherited-from-14) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[release](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#release)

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

#### [#](#Inherited-from-15) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[removeChild](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#removeChild)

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

#### [#](#Inherited-from-16) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[removeComponent](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#removeComponent)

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

#### [#](#Inherited-from-17) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[setAttribute](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#setAttribute)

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

#### [#](#Inherited-from-18) Inherited from

[Element](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html).[setId](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html#setId)

* * *

### [#](#IS) IS

▸ `Static` **IS**(`element`): element is XRNode

#### [#](#Parameters-18) Parameters

| Name | Type |
| --- | --- |
| `element` | [`Element`](https://developers.weixin.qq.com/miniprogram/dev/api/xr-frame/classes/Element.html) |

#### [#](#Returns-24) Returns

element is XRNode
