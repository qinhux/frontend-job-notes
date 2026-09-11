export type DeepCloneImplementation = <T>(value: T) => T;

export function runDeepCloneContract(deepClone: DeepCloneImplementation) {
  describe("deepClone", () => {
    it("递归复制对象和数组", () => {
      const source = { name: "frontend", nested: { values: [1, 2, 3] } };
      const result = deepClone(source);

      expect(result).toEqual(source);
      expect(result).not.toBe(source);
      expect(result.nested).not.toBe(source.nested);
      expect(result.nested.values).not.toBe(source.nested.values);
    });

    it("处理循环引用", () => {
      const source: { value: number; self?: unknown } = { value: 1 };
      source.self = source;
      const result = deepClone(source);

      expect(result).not.toBe(source);
      expect(result.self).toBe(result);
    });

    it("复制 Date、Map 和 Set", () => {
      const key = { id: 1 };
      const source = {
        date: new Date("2026-01-01"),
        map: new Map([[key, { active: true }]]),
        set: new Set([key]),
      };
      const result = deepClone(source);
      const resultKey = [...result.map.keys()][0];

      expect(result.date).not.toBe(source.date);
      expect(result.date.getTime()).toBe(source.date.getTime());
      expect(result.map).not.toBe(source.map);
      expect(resultKey).not.toBe(key);
      expect([...result.set][0]).not.toBe(key);
    });
  });
}
