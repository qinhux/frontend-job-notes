/**
 * 高频题：实现声明式 setInterval。
 * 要求：调用最新 callback；delay 为 null 时暂停；卸载时清理定时器。
 */
export function useInterval(callback: () => void, delay: number | null): void {
  void callback;
  void delay;
  throw new Error("TODO: implement useInterval");
}
