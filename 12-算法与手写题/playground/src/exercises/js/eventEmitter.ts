import type { EventHandler } from "../../contracts/eventEmitter.contract";

/** 高频题：实现 on、off、emit、once。 */
export class EventEmitter {
  on(eventName: string, handler: EventHandler): () => void {
    void eventName;
    void handler;
    throw new Error("TODO: implement EventEmitter.on");
  }

  off(eventName: string, handler: EventHandler): void {
    void eventName;
    void handler;
    throw new Error("TODO: implement EventEmitter.off");
  }

  emit(eventName: string, ...args: unknown[]): boolean {
    void eventName;
    void args;
    throw new Error("TODO: implement EventEmitter.emit");
  }

  once(eventName: string, handler: EventHandler): () => void {
    void eventName;
    void handler;
    throw new Error("TODO: implement EventEmitter.once");
  }
}
