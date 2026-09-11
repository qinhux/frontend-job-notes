export type PromiseAllImplementation = <T>(
  values: Iterable<T | PromiseLike<T>>
) => Promise<Awaited<T>[]>;

export function runPromiseAllContract(promiseAll: PromiseAllImplementation) {
  describe("promiseAll", () => {
    it("兼容普通值并保持输入顺序", async () => {
      const result = await promiseAll([
        new Promise<number>((resolve) => setTimeout(() => resolve(1), 20)),
        Promise.resolve(2),
        3,
      ]);

      expect(result).toEqual([1, 2, 3]);
    });

    it("空输入直接返回空数组", async () => {
      await expect(promiseAll([])).resolves.toEqual([]);
    });

    it("任意任务失败时返回失败原因", async () => {
      const error = new Error("failed");
      await expect(
        promiseAll([Promise.resolve(1), Promise.reject(error)])
      ).rejects.toBe(error);
    });
  });
}
