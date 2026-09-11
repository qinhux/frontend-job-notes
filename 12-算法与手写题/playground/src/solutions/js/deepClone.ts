export function deepClone<T>(value: T, cache = new WeakMap<object, unknown>()): T {
  if (value === null || typeof value !== "object") return value;
  if (cache.has(value)) return cache.get(value) as T;

  if (value instanceof Date) return new Date(value.getTime()) as T;
  if (value instanceof RegExp) return new RegExp(value.source, value.flags) as T;

  if (value instanceof Map) {
    const result = new Map();
    cache.set(value, result);
    value.forEach((item, key) => {
      result.set(deepClone(key, cache), deepClone(item, cache));
    });
    return result as T;
  }

  if (value instanceof Set) {
    const result = new Set();
    cache.set(value, result);
    value.forEach((item) => result.add(deepClone(item, cache)));
    return result as T;
  }

  const result: object = Array.isArray(value)
    ? []
    : Object.create(Object.getPrototypeOf(value));
  cache.set(value, result);

  Reflect.ownKeys(value).forEach((key) => {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    if (!descriptor) return;
    if ("value" in descriptor) {
      descriptor.value = deepClone(descriptor.value, cache);
    }
    Object.defineProperty(result, key, descriptor);
  });

  return result as T;
}
