# JavaScript 高频核心

这篇是 JavaScript 面试学习总览。先把这些核心点学清楚，再去刷八股文，效率会高很多。

本页问题的顺序就是学习优先级，建议从第 1 个问题开始依次学习、整理和复述。

## 1. 数据类型

必须掌握：

- JavaScript 有哪些数据类型
- 基本类型和引用类型的区别
- `null` 和 `undefined` 的区别
- `Symbol` 和 `BigInt` 的使用场景
- 为什么 `typeof null === "object"`

常见面试问法：

- JavaScript 有哪些数据类型？
- 基本类型和引用类型有什么区别？
- `null` 和 `undefined` 有什么区别？
- `typeof` 能判断哪些类型？

重点结论：

- 基本类型保存的是值。
- 引用类型保存的是对象在内存中的引用地址。
- `typeof` 适合判断基本类型，但不能精确判断对象、数组、日期等引用类型。

## 2. 类型判断

必须掌握：

- `typeof`
- `instanceof`
- `Object.prototype.toString.call`
- `Array.isArray`

常见面试问法：

- 如何判断一个变量是不是数组？
- `typeof` 和 `instanceof` 的区别是什么？
- `instanceof` 的原理是什么？

重点结论：

- `typeof` 主要判断基本类型。
- `instanceof` 判断对象的原型链上是否能找到构造函数的 `prototype`。
- `Object.prototype.toString.call(value)` 是更通用的类型判断方式。

## 3. 类型转换

必须掌握：

- 显式类型转换
- 隐式类型转换
- `==` 和 `===` 的区别
- 对象转基本类型的规则
- `valueOf`、`toString`、`Symbol.toPrimitive`

常见面试问法：

- `==` 和 `===` 有什么区别？
- `[] == false` 为什么是 `true`？
- 对象参与运算时如何转换？

重点结论：

- 面试中推荐优先使用 `===`，避免隐式转换带来的不确定性。
- 对象转基本类型时，会优先调用 `Symbol.toPrimitive`，再根据场景调用 `valueOf` 或 `toString`。

## 4. 作用域

必须掌握：

- 全局作用域
- 函数作用域
- 块级作用域
- 词法作用域
- 作用域链

常见面试问法：

- 什么是作用域链？
- `var`、`let`、`const` 有什么区别？
- 什么是暂时性死区？

重点结论：

- JavaScript 使用词法作用域，函数的作用域在定义时决定，不是在调用时决定。
- 查找变量时，会从当前作用域开始，沿着作用域链向外查找。

## 5. 闭包

必须掌握：

- 闭包是什么
- 闭包为什么能访问外部函数变量
- 闭包的使用场景
- 闭包可能导致的问题

常见面试问法：

- 什么是闭包？
- 闭包有哪些应用场景？
- 闭包会造成内存泄漏吗？
- 循环中使用闭包会出现什么问题？

重点结论：

- 闭包是函数和其词法环境的组合。
- 内部函数引用了外部函数的变量，即使外部函数执行结束，这些变量也不会被释放。
- 闭包常用于数据私有化、函数缓存、防抖节流、模块化封装。

## 6. this

必须掌握：

- 默认绑定
- 隐式绑定
- 显式绑定
- `new` 绑定
- 箭头函数的 `this`
- `call`、`apply`、`bind`

常见面试问法：

- `this` 指向由什么决定？
- 箭头函数的 `this` 有什么特点？
- `call`、`apply`、`bind` 的区别是什么？
- 手写 `bind` 怎么实现？

重点结论：

- 普通函数的 `this` 由调用方式决定。
- 箭头函数没有自己的 `this`，它的 `this` 来自定义时的外层作用域。
- `new` 绑定优先级通常高于显式绑定和隐式绑定。

## 7. 原型与原型链

必须掌握：

- `prototype`
- `__proto__`
- `constructor`
- 原型链查找规则
- 构造函数
- `new` 的执行过程
- 继承方式

常见面试问法：

- 原型和原型链是什么？
- `prototype` 和 `__proto__` 有什么区别？
- `new` 操作符做了什么？
- 如何实现继承？
- 手写 `new` 怎么实现？

重点结论：

- 每个函数都有 `prototype` 属性。
- 每个对象都有内部原型，可以通过 `__proto__` 访问。
- 对象访问属性时，会先找自身，找不到再沿原型链向上找。

## 8. 异步

必须掌握：

- 同步任务
- 异步任务
- 回调函数
- Promise
- async/await
- 宏任务
- 微任务

常见面试问法：

- JavaScript 为什么需要异步？
- Promise 解决了什么问题？
- async/await 和 Promise 是什么关系？
- setTimeout、Promise、async/await 的执行顺序是什么？

重点结论：

- JavaScript 是单线程语言，异步机制用来处理耗时任务，避免阻塞主线程。
- `async/await` 本质上是 Promise 的语法糖。

## 9. Promise

必须掌握：

- Promise 三种状态
- 状态不可逆
- `then`
- `catch`
- `finally`
- `Promise.all`
- `Promise.race`
- `Promise.allSettled`
- `Promise.any`

常见面试问法：

- Promise 有哪些状态？
- Promise 状态可以改变几次？
- `then` 为什么可以链式调用？
- `Promise.all` 和 `Promise.allSettled` 有什么区别？
- 手写 Promise 怎么实现？

重点结论：

- Promise 有 `pending`、`fulfilled`、`rejected` 三种状态。
- 状态一旦从 `pending` 变为成功或失败，就不能再改变。
- `then` 返回的是一个新的 Promise，所以可以链式调用。

## 10. 事件循环

必须掌握：

- 调用栈
- 任务队列
- 宏任务
- 微任务
- 浏览器事件循环
- Node.js 事件循环基础

常见面试问法：

- 什么是事件循环？
- 宏任务和微任务有哪些？
- 为什么 Promise 比 setTimeout 先执行？
- async/await 的执行顺序怎么判断？

重点结论：

- 同步代码先进入调用栈执行。
- 一轮宏任务执行结束后，会清空当前所有微任务。
- 常见微任务：`Promise.then`、`queueMicrotask`、`MutationObserver`。
- 常见宏任务：`setTimeout`、`setInterval`、`script`、I/O、UI 渲染。

## 11. 数组常用方法

必须掌握：

- `map`
- `filter`
- `reduce`
- `forEach`
- `some`
- `every`
- `find`
- `findIndex`
- `includes`
- `slice`
- `splice`
- `sort`

常见面试问法：

- `map` 和 `forEach` 有什么区别？
- `slice` 和 `splice` 有什么区别？
- `reduce` 可以用来做什么？
- `sort` 默认排序有什么坑？

重点结论：

- `map` 返回新数组，适合数据转换。
- `forEach` 没有返回值，适合执行副作用。
- `slice` 不改变原数组，`splice` 会改变原数组。

## 12. 对象常用方法

必须掌握：

- `Object.keys`
- `Object.values`
- `Object.entries`
- `Object.assign`
- `Object.create`
- `Object.freeze`
- `hasOwnProperty`

常见面试问法：

- 如何遍历对象？
- `Object.assign` 是深拷贝还是浅拷贝？
- 如何判断属性是对象自身的？

重点结论：

- `Object.assign` 是浅拷贝。
- 判断对象自身属性可以用 `Object.prototype.hasOwnProperty.call(obj, key)`。

## 13. ES6+

必须掌握：

- `let` 和 `const`
- 解构赋值
- 模板字符串
- 箭头函数
- 默认参数
- 剩余参数
- 展开运算符
- Set 和 Map
- Promise
- async/await
- class
- module

常见面试问法：

- `var`、`let`、`const` 的区别？
- 箭头函数和普通函数的区别？
- Set 和 Map 的区别？
- ES Module 和 CommonJS 有什么区别？

重点结论：

- `let` 和 `const` 具有块级作用域，不存在变量提升行为上的可用性。
- 箭头函数不能作为构造函数，不能使用 `arguments`，没有自己的 `this`。

## 14. 深浅拷贝

必须掌握：

- 赋值
- 浅拷贝
- 深拷贝
- JSON 深拷贝的缺陷
- 递归实现深拷贝
- 循环引用处理

常见面试问法：

- 深拷贝和浅拷贝有什么区别？
- `Object.assign` 是深拷贝吗？
- `JSON.parse(JSON.stringify(obj))` 有什么问题？
- 如何手写深拷贝？

重点结论：

- 浅拷贝只复制第一层属性。
- 深拷贝会递归复制对象内部的引用类型。
- JSON 深拷贝无法处理函数、`undefined`、`Symbol`、循环引用、日期对象等特殊情况。

## 15. 垃圾回收

必须掌握：

- 可达性
- 标记清除
- 引用计数
- 内存泄漏
- 常见内存泄漏场景

常见面试问法：

- JavaScript 垃圾回收机制是什么？
- 什么情况会造成内存泄漏？
- 如何排查内存泄漏？

重点结论：

- 现代 JavaScript 引擎主要使用标记清除思路判断对象是否可回收。
- 常见内存泄漏来源包括全局变量、未清理的定时器、未解绑的事件监听、闭包长期持有大对象、DOM 引用未释放。

## 16. 模块化

必须掌握：

- CommonJS
- ES Module
- 默认导出
- 命名导出
- 动态导入
- Tree Shaking

常见面试问法：

- CommonJS 和 ES Module 有什么区别？
- 为什么 ES Module 更适合 Tree Shaking？
- `import` 和 `require` 有什么区别？

重点结论：

- CommonJS 主要是运行时加载。
- ES Module 是静态结构，编译阶段可以分析依赖关系。

## 建议学习路线

第一轮只求理解：

1. 数据类型
2. 类型判断
3. 作用域
4. 闭包
5. this
6. 原型链
7. Promise
8. 事件循环

第二轮开始手写：

1. 手写 `new`
2. 手写 `call`
3. 手写 `apply`
4. 手写 `bind`
5. 手写防抖
6. 手写节流
7. 手写深拷贝
8. 手写 Promise
9. 手写并发控制

第三轮开始面试表达：

1. 每个知识点用自己的话讲一遍
2. 每个知识点准备一个代码例子
3. 每个知识点准备一个项目中的应用场景
4. 每个知识点整理 3 个常见追问

## 第一周任务

- [ ] 写完数据类型笔记
- [ ] 写完类型判断笔记
- [ ] 写完作用域笔记
- [ ] 写完闭包笔记
- [ ] 写完 this 笔记
- [ ] 写完原型链笔记
- [ ] 做 5 道事件循环题
- [ ] 手写防抖和节流
