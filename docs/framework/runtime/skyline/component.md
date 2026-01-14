---
source: https://developers.weixin.qq.com/miniprogram/dev/framework/runtime/skyline/component.html
title: "# Skyline 基础组件支持与差异"
---
# [#](#Skyline-基础组件支持与差异) Skyline 基础组件支持与差异

## [#](#通用特性) 通用特性

| 特性 | 支持情况 |
| --- | --- |
| 无障碍访问 | 暂只支持 aria-role / label / hidden / disabled |
| DarkMode | 支持 |
| 原生组件 | 均支持同层渲染 |
| WeUI v2 | 支持 |

## [#](#组件支持情况) 组件支持情况

总体来说，高频组件基本已支持，已标记为废弃的特性在 Skyline 下不会考虑支持。以下列出基础组件的整体情况，具体细节可跳转到对应组件文档查看

| 
组件

 | 支持情况 | 组件差异与备注 |
| --- | --- | --- |
| [text](https://developers.weixin.qq.com/miniprogram/dev/component/text?property=skyline) | 基本支持 | 内联文本只能用 text 组件；可通过 span 组件与 text / image 内联； |
| [view](https://developers.weixin.qq.com/miniprogram/dev/component/view.html) / [cover-view](https://developers.weixin.qq.com/miniprogram/dev/component/cover-view.html) | 完全支持 | 涉及文本节点见 text 组件 |
| [image](https://developers.weixin.qq.com/miniprogram/dev/component/image?property=skyline) / [cover-image](https://developers.weixin.qq.com/miniprogram/dev/component/cover-image?property=skyline) | 基本支持 | SVG 支持度已完善；部分低频 mode 未支持 |
| [button](https://developers.weixin.qq.com/miniprogram/dev/component/button?property=skyline) | 完全支持 |  |
| [scroll-view](https://developers.weixin.qq.com/miniprogram/dev/component/scroll-view?property=skyline) | 完全支持 | 需显式指定 `type="list"`；部分属性无需对齐；额外支持大量新特性 |
| [swiper](https://developers.weixin.qq.com/miniprogram/dev/component/swiper?property=skyline) / [swiper-item](https://developers.weixin.qq.com/miniprogram/dev/component/swiper-item?property=skyline) | 完全支持 | 增强大量特性 |
| [input](https://developers.weixin.qq.com/miniprogram/dev/component/input?property=skyline) / [textarea](https://developers.weixin.qq.com/miniprogram/dev/component/textarea?property=skyline) | 完全支持 | 光标选区、菜单略有不同 |
| [navigator](https://developers.weixin.qq.com/miniprogram/dev/component/navigator.html) | 完全支持 | 只能嵌套 text 组件或文本节点；可通过 span 组件与 text/image 内联 |
| [map](https://developers.weixin.qq.com/miniprogram/dev/component/map.html) | 完全支持 | 开发者工具暂未支持调试，请使用真机预览 |
| [canvas](https://developers.weixin.qq.com/miniprogram/dev/component/canvas.html) | 完全支持 | 开发者工具暂未支持调试，请使用真机预览 |
| [radio](https://developers.weixin.qq.com/miniprogram/dev/component/label.html) / [radio-group](https://developers.weixin.qq.com/miniprogram/dev/component/radio-group.html) | 完全支持 |  |
| [label](https://developers.weixin.qq.com/miniprogram/dev/component/label.html) | 完全支持 |  |
| [video](https://developers.weixin.qq.com/miniprogram/dev/component/video?property=skyline) | 基本支持 | 全屏在 3.3.0 已支持，投屏暂未支持，开发者工具暂未支持调试，请使用真机预览 |
| [checkbox](https://developers.weixin.qq.com/miniprogram/dev/component/checkbox?property=skyline) / [checkbox-group](https://developers.weixin.qq.com/miniprogram/dev/component/checkbox-group?property=skyline) | 完全支持 |  |
| [picker](https://developers.weixin.qq.com/miniprogram/dev/component/picker?property=skyline) | 完全支持 |  |
| [camera](https://developers.weixin.qq.com/miniprogram/dev/component/camera?property=skyline) | 完全支持 | 开发者工具暂未支持调试，请使用真机预览 |
| [root-portal](https://developers.weixin.qq.com/miniprogram/dev/component/root-portal?property=skyline) | 完全支持 |  |
| [form](https://developers.weixin.qq.com/miniprogram/dev/component/form?property=skyline) | 完全支持 |  |
| [ad](https://developers.weixin.qq.com/miniprogram/dev/component/ad?property=skyline) | 完全支持 |  |
| [official-account](https://developers.weixin.qq.com/miniprogram/dev/component/official-account?property=skyline) | 完全支持 |  |
| [functional-page-navigator](https://developers.weixin.qq.com/miniprogram/dev/component/functional-page-navigator?property=skyline) | 支持中 |  |
| [live-player](https://developers.weixin.qq.com/miniprogram/dev/component/live-player?property=skyline) / [live-pusher](https://developers.weixin.qq.com/miniprogram/dev/component/live-pusher?property=skyline) | 完全支持 |  |
| [picker-view](https://developers.weixin.qq.com/miniprogram/dev/component/picker-view?property=skyline) | 基本支持 | indicator-class/mask-style 属性暂未支持 |
| [voip-room](https://developers.weixin.qq.com/miniprogram/dev/component/voip-room?property=skyline) | 完全支持 |  |
| [rich-text](https://developers.weixin.qq.com/miniprogram/dev/component/rich-text?property=skyline) | 完全支持 | 渲染结果可能略为不同，涉及到样式支持度；mode=web 时则完全对齐 webview |
| [match-media](https://developers.weixin.qq.com/miniprogram/dev/component/match-media?property=skyline) | 待考虑 |  |
| [keyboard-accessary](https://developers.weixin.qq.com/miniprogram/dev/component/keyboard-accessary?property=skyline) | 待考虑 | 可通过 input 的 worklet:onkeyboardheightchange 回调实现 |
| [page-meta](https://developers.weixin.qq.com/miniprogram/dev/component/page-meta?property=skyline) | 基本支持 | 与全局滚动相关的属性不支持 |
| [editor](https://developers.weixin.qq.com/miniprogram/dev/component/editor?property=skyline) | 暂不考虑 |  |
| [web-view](https://developers.weixin.qq.com/miniprogram/dev/component/web-view?property=skyline) | 暂不考虑 | 建议承载 web-view 的页面单独配置 `"renderer": "webview"` |
| [movable-area](https://developers.weixin.qq.com/miniprogram/dev/component/movable-area?property=skyline) / [movable-view](https://developers.weixin.qq.com/miniprogram/dev/component/movable-view?property=skyline) | 暂不考虑 | 可用手势 + worklet 动画方案替代 |
| [page-container](https://developers.weixin.qq.com/miniprogram/dev/component/page-container?property=skyline) | 基本支持 |  |
| [share-element](https://developers.weixin.qq.com/miniprogram/dev/framework/runtime/skyline/share-element) | 完全支持 | 与 WebView 使用方式有异，特性有所增强 |
| [icon](https://developers.weixin.qq.com/miniprogram/dev/component/icon?property=skyline) | 完全支持 |  |
| [progress](https://developers.weixin.qq.com/miniprogram/dev/component/progress?property=skyline) | 暂不考虑 |  |
| [slider](https://developers.weixin.qq.com/miniprogram/dev/component/slider?property=skyline) | 完全支持 |  |
| [switch](https://developers.weixin.qq.com/miniprogram/dev/component/switch?property=skyline) | 完全支持 |  |
| [xr-frame](https://developers.weixin.qq.com/miniprogram/dev/framework/runtime/skyline/\(xr-frame\)) | 暂未支持 |  |
| [navigation-bar](https://developers.weixin.qq.com/miniprogram/dev/component/navigation-bar?property=skyline) | 不考虑 | Skyline 只能用自定义导航 |
| [open-data](https://developers.weixin.qq.com/miniprogram/dev/component/open-data?property=skyline) | 完全支持 | 已废弃特性不支持 |

## [#](#Skyline-新增组件) Skyline 新增组件

| 
组件

 | 组件说明 |
| --- | --- |
| [span](https://developers.weixin.qq.com/miniprogram/dev/component/span.html) | 用于支持内联文本和 image / navigator 的混排 |
| [snapshot](https://developers.weixin.qq.com/miniprogram/dev/component/snapshot.html) | 截图组件 |
| [sticky-header](https://developers.weixin.qq.com/miniprogram/dev/component/sticky-header.html)、[sticky-section](https://developers.weixin.qq.com/miniprogram/dev/component/sticky-section.html) | 吸顶布局容器 |
| [nested-scroll-header](https://developers.weixin.qq.com/miniprogram/dev/component/nested-scroll-header.html)、[nested-scroll-body](https://developers.weixin.qq.com/miniprogram/dev/component/nested-scroll-body.html) | 嵌套 [scroll-view](https://developers.weixin.qq.com/miniprogram/dev/component/scroll-view.html) 场景中使用的节点，仅支持作为 `<scroll-view type="nested">` 模式的直接子节点 |
| [list-view](https://developers.weixin.qq.com/miniprogram/dev/component/list-view.html) | 列表布局容器，仅支持作为 `<scroll-view type="custom">` 模式的直接子节点或 [sticky-section](https://developers.weixin.qq.com/miniprogram/dev/component/sticky-section.html) 组件直接子节点 |
| [grid-view](https://developers.weixin.qq.com/miniprogram/dev/component/grid-view.html) | Skyline 下网格布局容器 和 瀑布流布局容器 |
| [draggable-sheet](https://developers.weixin.qq.com/miniprogram/dev/component/draggable-sheet.html) | 半屏可拖拽组件 |
| [double-tap-gesture-handler](https://developers.weixin.qq.com/miniprogram/dev/component/double-tap-gesture-handler.html) | 双击时触发手势 |
| [force-press-gesture-handler](https://developers.weixin.qq.com/miniprogram/dev/component/force-press-gesture-handler.html) | iPhone 设备重按时触发手势 |
| [horizontal-drag-gesture-handler](https://developers.weixin.qq.com/miniprogram/dev/component/horizontal-drag-gesture-handler.html) | 横向滑动时触发手势 |
| [long-press-gesture-handler](https://developers.weixin.qq.com/miniprogram/dev/component/long-press-gesture-handler.html) | 长按时触发手势 |
| [pan-gesture-handler](https://developers.weixin.qq.com/miniprogram/dev/component/pan-gesture-handler.html) | 拖动（横向/纵向）时触发手势 |
| [scale-gesture-handler](https://developers.weixin.qq.com/miniprogram/dev/component/scale-gesture-handler.html) | 多指缩放时触发手势 |
| [tap-gesture-handler](https://developers.weixin.qq.com/miniprogram/dev/component/tap-gesture-handler.html) | 点击时触发手势 |
| [vertical-drag-gesture-handler](https://developers.weixin.qq.com/miniprogram/dev/component/vertical-drag-gesture-handler.html) | 纵向滑动时触发手势 |
