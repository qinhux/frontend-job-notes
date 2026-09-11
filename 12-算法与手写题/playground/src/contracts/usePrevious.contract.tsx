import { renderHook } from "@testing-library/react";

export type UsePreviousImplementation = <T>(value: T) => T | undefined;

export function runUsePreviousContract(usePrevious: UsePreviousImplementation) {
  describe("usePrevious", () => {
    it("首次返回 undefined，之后返回上一次提交的值", () => {
      const { result, rerender } = renderHook(
        ({ value }) => usePrevious(value),
        { initialProps: { value: 1 } }
      );

      expect(result.current).toBeUndefined();
      rerender({ value: 2 });
      expect(result.current).toBe(1);
      rerender({ value: 3 });
      expect(result.current).toBe(2);
    });
  });
}
