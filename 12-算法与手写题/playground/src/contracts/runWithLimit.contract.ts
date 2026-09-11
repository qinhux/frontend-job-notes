export type RunWithLimitImplementation = <T>(
  tasks: Array<() => Promise<T>>,
  limit: number
) => Promise<T[]>;

export function runConcurrencyContract(runWithLimit: RunWithLimitImplementation) {
  describe("runWithLimit", () => {
    it("不超过并发上限并保持结果顺序", async () => {
      let running = 0;
      let maxRunning = 0;
      const delays = [30, 5, 15, 10];
      const tasks = delays.map((delay, index) => async () => {
        running += 1;
        maxRunning = Math.max(maxRunning, running);
        await new Promise((resolve) => setTimeout(resolve, delay));
        running -= 1;
        return index;
      });

      await expect(runWithLimit(tasks, 2)).resolves.toEqual([0, 1, 2, 3]);
      expect(maxRunning).toBeLessThanOrEqual(2);
    });

    it("拒绝无效的并发数", async () => {
      await expect(runWithLimit([], 0)).rejects.toThrow();
    });
  });
}
