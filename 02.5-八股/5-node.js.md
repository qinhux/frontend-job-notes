## Node.js 是什么？有什么特点？
Node.js 是JavaScript **运行时环境**，使 JavaScript 可以脱离浏览器，在**服务端运行**。
它主要有以下几个特点：
1. **单线程**：JavaScript 代码主要运行在一个主线程中，避免了多线程共享数据带来的部分复杂性。
2. **事件驱动**：通过**事件循环**（Event Loop）调度和执行异步任务。
3. **非阻塞 I/O**：执行文件读写、网络请求等 I/O 操作时，可以通过**异步机制**避免阻塞主线程。
4. **高并发能力**：通过事件循环和非阻塞 I/O，Node.js 可以用较少的线程处理大量并发连接。
**Node.js 特别适合 I/O 密集型应用**，例如 RESTful API、实时聊天、WebSocket 服务和 AI Agent 后端。
但对于 **CPU 密集型**任务，例如复杂计算、视频编码等，如果直接在主线程执行，就容易**阻塞**事件循环，需要考虑 Worker Threads、子进程等方案。

## Node.js 是单线程还是多线程？

Node.js 默认使用单个主线程执行 JavaScript，但并不代表整个 Node.js 运行时只有一个线程。

它内部主要包括：
- **JavaScript 主线程**：负责执行 JavaScript 代码和事件循环回调。
- **libuv 线程池**：处理部分文件系统操作、DNS 查询、加密等任务。
- **Worker Threads**：可以创建额外线程执行 JavaScript，适合 CPU 密集型计算。

所以，Node.js 默认是单线程执行 JavaScript，但底层也使用多线程。

## Node.js 是单线程，为什么还能处理高并发？
因为 Node.js 的 JavaScript **主线程**虽然是**单线程**，但它采用了**事件循环和非阻塞 I/O 机制**。
例如，100 个 HTTP 请求同时访问数据库：
1. Node.js 接收到请求。
2. 发起异步数据库查询。
3. 查询期间，主线程不需要等待，可以继续处理其他请求。
4. 数据库返回结果后，Node.js 调度对应的回调继续执行。
因此，一个主线程就能够管理大量并发 I/O 请求，不需要为每个请求创建一个线程。

## 解释一下事件循环和非阻塞I/O机制
**首先，非阻塞 I/O** 是指 Node.js 在执行文件读写、数据库查询、网络请求等 I/O 操作时，不需要等待操作完成，而是可以继续执行其他代码。I/O 操作由底层操作系统机制或 libuv 线程池等方式处理。
**其次，事件循环** 是 Node.js 调度异步任务的核心机制。Node.js 在主线程执行 JavaScript，当遇到异步 I/O 操作时，会通过底层机制处理，不需要主线程一直等待。当异步操作完成后，事件循环会在合适的阶段**调度**对应的**回调函数**，由 JavaScript **主线程**执行。
**两者的关系是：**
- 非阻塞 I/O 让主线程不必等待耗时的 I/O 操作。    
- 事件循环负责在异步操作完成后调度回调函数。
## Node.js 为什么不适合 CPU 密集型任务？
因为 JavaScript **主线程一次**只能执行**一个同步任务**。
如果某个任务需要长时间占用 CPU，就会**阻塞**事件循环，导致其他请求无法及时得到处理。
因此，CPU 密集型任务通常需要通过 Worker Threads、子进程或独立计算服务处理。

## **Node.js 如何处理 CPU 密集型任务？**
Node.js 主线程适合处理 I/O 密集型任务。如果执行大量同步计算，就可能阻塞事件循环，导致其他请求无法及时得到处理。
可以通过 Worker Threads 把 CPU 密集型计算放到其他线程，或者通过独立进程、任务队列处理。
例如图片处理、大规模数据计算等场景，可以使用 Worker Threads，避免阻塞主线程。

## Node.js 的事件循环和 JavaScript 的事件循环一样吗？
两者本质上是同一个概念，**都是**用来**调度异步任务**的机制，但底层实现有所不同。
浏览器的事件循环主要负责处理定时器、用户交互、Promise 微任务以及页面渲染等。
Node.js 的事件循环主要基于 libuv 实现，划分为 Timers、Poll、Check 等多个阶段，用于处理定时器、网络 I/O、文件 I/O 等异步任务。
此外，Node.js 还有 process.nextTick 和 setImmediate 等特有机制。
所以，两者的核心思想相同，但是具体的调度规则和运行环境不同。

## Node.js 中微任务和宏任务有什么区别？
JavaScript 中的异步任务可以从调度角度区分为微任务和宏任务。

**微任务**主要包括：
- `Promise.then()`、`catch()`、`finally()`
- `queueMicrotask()`
- `async/await` 中 `await` 之后的异步续执行

**宏任务**是面试中常用的统称，在 Node.js 中通常指：
- `setTimeout()`
- `setInterval()`
- `setImmediate()`
- I/O 回调

执行顺序可以概括为：
1. 先执行当前同步代码。
2. 在合适的检查点处理 `process.nextTick` 队列和微任务队列。
3. 事件循环继续调度其他阶段的回调。

需要注意，Node.js 中不同宏任务的先后顺序取决于事件循环阶段，不能认为所有宏任务都有固定的全局执行顺序。

## process.nextTick() 和 Promise.then() 有什么区别？
`process.nextTick()` 和 `Promise.then()` 都可以**安排异步回调**，但它们属于不同的调度队列。

- `process.nextTick()`：加入 Node.js 专门的 nextTick 队列。
- `Promise.then()`：加入 V8 的微任务队列。

在常见的 CommonJS 顶层执行场景中，Node.js 会先处理 nextTick 队列，再处理 Promise 微任务队列。

注意，ES Module 顶层代码运行在微任务处理过程中，因此可能出现 Promise 回调先于 nextTick 回调执行的情况。

**可能追问：process.nextTick() 使用过多有什么问题？**

如果递归调用 `process.nextTick()`，不断向 nextTick 队列添加任务，就可能导致事件循环无法及时进入其他阶段，影响定时器和 I/O 回调的执行。

## `setTimeout(fn, 0)` 和 `setImmediate(fn)` 有什么区别？

两者都用于**异步执行回调**，但**调度机制**不同。

- `setTimeout(fn, 0)`：定时器达到最小延迟条件后，在事件循环的定时器处理环节执行。
- `setImmediate(fn)`：在事件循环的 check 阶段执行。

如果在主模块顶层同时调用，两者的执行顺序不能保证。

但如果在 I/O 回调中同时调用，通常 `setImmediate()` 会先执行。

例如：

```js
const fs = require("node:fs");

fs.readFile(__filename, () => {
  setTimeout(() => {
    console.log("timeout");
  }, 0);

  setImmediate(() => {
    console.log("immediate");
  });
});
```

输出：

```
immediate
timeout
```

**可能追问：setTimeout(fn, 0) 是立即执行吗？**

不是。它只是设置了一个尽可能短的延迟，并不保证回调立即执行，实际执行还需要**等待事件循环调度**。

