---
source: https://developers.weixin.qq.com/miniprogram/dev/api/base/performance/EntryList.html
title: "# EntryList"
---
# [#](#EntryList) EntryList

> 基础库 2.11.0 开始支持，低版本需做[兼容处理](https://developers.weixin.qq.com/miniprogram/dev/framework/compatibility.html)。

EntryList 对象

## [#](#方法) 方法

### [#](#Array-PerformanceEntry-EntryList-getEntries) [Array.<PerformanceEntry> EntryList.getEntries()](https://developers.weixin.qq.com/miniprogram/dev/api/base/performance/EntryList.getEntries.html)

该方法返回当前列表中的所有性能数据

### [#](#Array-PerformanceEntry-EntryList-getEntriesByType-string-entryType) [Array.<PerformanceEntry> EntryList.getEntriesByType(string entryType)](https://developers.weixin.qq.com/miniprogram/dev/api/base/performance/EntryList.getEntriesByType.html)

获取当前列表中所有类型为 \[entryType\] 的性能数据

### [#](#Array-PerformanceEntry-EntryList-getEntriesByName-string-name-string-entryType) [Array.<PerformanceEntry> EntryList.getEntriesByName(string name, string entryType)](https://developers.weixin.qq.com/miniprogram/dev/api/base/performance/EntryList.getEntriesByName.html)

获取当前列表中所有名称为 \[name\] 且类型为 \[entryType\] 的性能数据
