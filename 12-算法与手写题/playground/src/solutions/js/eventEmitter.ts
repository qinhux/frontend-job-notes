import type { EventHandler } from "../../contracts/eventEmitter.contract";

export class EventEmitter {
  private events = new Map<string, Set<EventHandler>>();

  on(eventName: string, handler: EventHandler): () => void {
    const handlers = this.events.get(eventName) ?? new Set<EventHandler>();
    handlers.add(handler);
    this.events.set(eventName, handlers);
    return () => this.off(eventName, handler);
  }

  off(eventName: string, handler: EventHandler): void {
    const handlers = this.events.get(eventName);
    if (!handlers) return;
    handlers.delete(handler);
    if (handlers.size === 0) this.events.delete(eventName);
  }

  emit(eventName: string, ...args: unknown[]): boolean {
    const handlers = this.events.get(eventName);
    if (!handlers) return false;
    [...handlers].forEach((handler) => handler(...args));
    return true;
  }

  once(eventName: string, handler: EventHandler): () => void {
    const unsubscribe = this.on(eventName, (...args) => {
      unsubscribe();
      handler(...args);
    });
    return unsubscribe;
  }
}
