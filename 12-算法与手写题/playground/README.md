# 前端手写题练习场

这个目录用于真正编写、运行和调试手写题。练习代码与参考答案完全分开：

- `src/exercises`：练习区，只有函数签名、题目要求和 `TODO`。
- `src/solutions`：参考答案，完成并通过测试后再查看。
- `src/contracts`：练习与答案共用的测试契约。
- `src/playgrounds`：React 与 CSS 浏览器实验区。

## 开始使用

```bash
npm install
npm run dev
```

浏览器实验区默认由 Vite 启动，可直接修改 `src/playgrounds` 下的文件观察热更新。

## 练一道题

建议始终传入题名，只运行当前题目的测试：

```bash
npm run practice -- debounce
npm run practice -- promiseAll
npm run practice -- useInterval
```

测试默认处于监听模式。实现完成后按 `q` 退出。

一次性运行一道练习：

```bash
npm run practice:run -- debounce
```

刚创建时练习区包含 `TODO`，因此练习测试失败是预期行为。它会明确指出尚未满足的用例。

## 验证参考答案

```bash
npm test
npm run build
```

`npm test` 只测试 `src/solutions`，应该保持全部通过；`npm run build` 会同时检查练习文件、答案和页面的 TypeScript 类型。

## 推荐流程

1. 打开 `src/exercises` 中的对应实现文件，阅读函数签名和要求。
2. 执行 `npm run practice -- 题名`，观察失败用例。
3. 在实现文件中完成 `TODO`，直到测试全部通过。
4. 主动补充边界测试，再打开 `src/solutions` 对照实现。
5. 清空自己的实现，隔几天重新限时完成。
