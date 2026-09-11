import { act, renderHook } from "@testing-library/react";

export type UseDebounceImplementation = <T>(value: T, delay: number) => T;

export function runUseDebounceContract(useDebounce: UseDebounceImplementation) {
  describe("useDebounce", () => {
    beforeEach(() => vi.useFakeTimers());

    it("延迟更新并只保留最后一个值", () => {
      const { result, rerender } = renderHook(
        ({ value }) => useDebounce(value, 200),
        { initialProps: { value: "first" } }
      );

      rerender({ value: "second" });
      act(() => vi.advanceTimersByTime(100));
      rerender({ value: "last" });
      act(() => vi.advanceTimersByTime(199));
      expect(result.current).toBe("first");

      act(() => vi.advanceTimersByTime(1));
      expect(result.current).toBe("last");
    });
  });
}
