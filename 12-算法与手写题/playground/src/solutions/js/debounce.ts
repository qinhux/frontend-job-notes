type AnyFunction = (...args: unknown[]) => void;

export function debounce(fn: AnyFunction, delay: number): AnyFunction {
  let timer: ReturnType<typeof setTimeout> | undefined;

  return function debounced(this: unknown, ...args: unknown[]) {
    const context = this;
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(context, args), delay);
  };
}
