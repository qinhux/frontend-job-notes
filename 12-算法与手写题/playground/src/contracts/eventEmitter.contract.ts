export type EventHandler = (...args: unknown[]) => void;

export interface EventEmitterLike {
  on(eventName: string, handler: EventHandler): () => void;
  off(eventName: string, handler: EventHandler): void;
  emit(eventName: string, ...args: unknown[]): boolean;
  once(eventName: string, handler: EventHandler): () => void;
}

export type EventEmitterConstructor = new () => EventEmitterLike;

export function runEventEmitterContract(EventEmitter: EventEmitterConstructor) {
  describe("EventEmitter", () => {
    it("订阅并发布事件", () => {
      const emitter = new EventEmitter();
      const handler = vi.fn();
      emitter.on("change", handler);

      expect(emitter.emit("change", 1, 2)).toBe(true);
      expect(handler).toHaveBeenCalledWith(1, 2);
    });

    it("支持取消订阅", () => {
      const emitter = new EventEmitter();
      const handler = vi.fn();
      const unsubscribe = emitter.on("change", handler);
      unsubscribe();
      emitter.emit("change");

      expect(handler).not.toHaveBeenCalled();
    });

    it("once 监听器只执行一次", () => {
      const emitter = new EventEmitter();
      const handler = vi.fn();
      emitter.once("ready", handler);
      emitter.emit("ready");
      emitter.emit("ready");

      expect(handler).toHaveBeenCalledOnce();
    });
  });
}
