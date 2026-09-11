export function promiseAll<T>(
  values: Iterable<T | PromiseLike<T>>
): Promise<Awaited<T>[]> {
  return new Promise((resolve, reject) => {
    const items = Array.from(values);
    const results = new Array<Awaited<T>>(items.length);
    let completed = 0;

    if (items.length === 0) {
      resolve([]);
      return;
    }

    items.forEach((item, index) => {
      Promise.resolve(item).then((value) => {
        results[index] = value as Awaited<T>;
        completed += 1;
        if (completed === items.length) resolve(results);
      }, reject);
    });
  });
}
