export type DebounceImplementation = (
  fn: (...args: unknown[]) => void,
  delay: number
) => (...args: unknown[]) => void;

export function runDebounceContract(debounce: DebounceImplementation) {
  describe("debounce", () => {
    beforeEach(() => vi.useFakeTimers());

    it("连续调用时只执行最后一次", () => {
      const callback = vi.fn();
      const debounced = debounce(callback, 200);

      debounced("first");
      vi.advanceTimersByTime(100);
      debounced("last");
      vi.advanceTimersByTime(199);

      expect(callback).not.toHaveBeenCalled();
      vi.advanceTimersByTime(1);
      expect(callback).toHaveBeenCalledOnce();
      expect(callback).toHaveBeenCalledWith("last");
    });

    it("保留调用时的 this", () => {
      const contexts: unknown[] = [];
      const context = { id: 7 };
      const callback = function (this: unknown) {
        contexts.push(this);
      };
      const debounced = debounce(callback, 100);

      debounced.call(context);
      vi.runAllTimers();
      expect(contexts).toEqual([context]);
    });
  });
}
