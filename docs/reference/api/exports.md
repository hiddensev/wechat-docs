---
source: https://developers.weixin.qq.com/miniprogram/dev/reference/api/exports.html
title: "# Object exports"
---
# [#](#Object-exports) Object exports

module.exports 的引用

## [#](#示例代码) 示例代码

```js
// common.js
function sayHello(name) {
  console.log(`Hello ${name} !`)
}
function sayGoodbye(name) {
  console.log(`Goodbye ${name} !`)
}

module.exports.sayHello = sayHello
exports.sayGoodbye = sayGoodbye

```
