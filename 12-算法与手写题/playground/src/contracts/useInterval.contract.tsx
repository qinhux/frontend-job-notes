import { act, renderHook } from "@testing-library/react";

export type UseIntervalImplementation = (
  callback: () => void,
  delay: number | null
) => void;

export function runUseIntervalContract(useInterval: UseIntervalImplementation) {
  describe("useInterval", () => {
    beforeEach(() => vi.useFakeTimers());

    it("按间隔调用最新回调", () => {
      const first = vi.fn();
      const latest = vi.fn();
      const { rerender } = renderHook(
        ({ callback }) => useInterval(callback, 100),
        { initialProps: { callback: first } }
      );

      act(() => vi.advanceTimersByTime(100));
      expect(first).toHaveBeenCalledOnce();

      rerender({ callback: latest });
      act(() => vi.advanceTimersByTime(100));
      expect(first).toHaveBeenCalledOnce();
      expect(latest).toHaveBeenCalledOnce();
    });

    it("delay 为 null 时暂停", () => {
      const callback = vi.fn();
      renderHook(() => useInterval(callback, null));
      act(() => vi.advanceTimersByTime(500));
      expect(callback).not.toHaveBeenCalled();
    });
  });
}
