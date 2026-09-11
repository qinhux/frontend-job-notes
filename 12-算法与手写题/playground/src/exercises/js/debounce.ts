type AnyFunction = (...args: unknown[]) => void;

/**
 * 高频题：实现防抖。
 * 要求：保留最后一次参数和调用时的 this；重复调用时重新计时。
 */
export function debounce(fn: AnyFunction, delay: number): AnyFunction {
  void fn;
  void delay;
  throw new Error("TODO: implement debounce");
}
