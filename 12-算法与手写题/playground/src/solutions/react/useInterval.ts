import { useEffect, useRef } from "react";

export function useInterval(callback: () => void, delay: number | null): void {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return undefined;
    const timer = setInterval(() => callbackRef.current(), delay);
    return () => clearInterval(timer);
  }, [delay]);
}
