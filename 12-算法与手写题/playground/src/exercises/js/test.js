// function myNew(Constructor, ...args) {
//   if (typeof Constructor !== "function") {
//     throw new TypeError("Constructor must be a function");
//   }

//   const instance = Object.create(Constructor.prototype);
//   const result = Constructor.apply(instance, args);

//   if (
//     result !== null &&
//     (typeof result === "object" || typeof result === "function")
//   ) {
//     return result;
//   }

//   return instance;
// }

function deepClone(value, cache = new WeakMap()) {
  if (value === null || typeof value !== "object") {
    return value;
  }

  if (cache.has(value)) {
    return cache.get(value);
  }

  if (value instanceof Date) {
    const result = new Date(value.getTime());
    cache.set(value, result);
    return result;
  }

  if (value instanceof RegExp) {
    const result = new RegExp(value.source, value.flags);
    cache.set(value, result);
    return result;
  }

  if (value instanceof Map) {
    const result = new Map();
    cache.set(value, result);

    value.forEach((item, key) => {
      result.set(deepClone(key, cache), deepClone(item, cache));
    });
    return result;
  }

  if (value instanceof Set) {
    const result = new Set();
    cache.set(value, result);

    value.forEach((item) => {
      result.add(deepClone(item, cache));
    });
    return result;
  }

  const result = Array.isArray(value) ? new Array(value.length) : {};
  cache.set(value, result);

  for (const key of Object.keys(value)) {
    result[key] = deepClone(value[key], cache);
  }

  return result;
}
