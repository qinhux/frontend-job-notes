/**
 * 高频题：按输入顺序返回结果，同时最多执行 limit 个异步任务。
 * 注意：参数是任务函数，而不是已经开始执行的 Promise。
 */
export function runWithLimit<T>(
  tasks: Array<() => Promise<T>>,
  limit: number
): Promise<T[]> {
  void tasks;
  void limit;
  throw new Error("TODO: implement runWithLimit");
}
