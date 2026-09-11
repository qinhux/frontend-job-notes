/**
 * 高频题：实现 Promise.all。
 * 要求：兼容普通值、保持顺序、空输入成功、任一失败时快速失败。
 */
export function promiseAll<T>(
  values: Iterable<T | PromiseLike<T>>
): Promise<Awaited<T>[]> {
  void values;
  throw new Error("TODO: implement promiseAll");
}
