import { useEffect, useRef, useState } from "react";

/** Eases a list of numbers towards new values, so drawings grow and shrink instead of jumping. */
export function useTween(target: number[], ms = 480) {
  const [value, setValue] = useState(target);
  const current = useRef(target);
  const key = target.join(",");
  useEffect(() => {
    const goal = key.split(",").map(Number);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = goal;
      setValue(goal);
      return;
    }
    const from = current.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      current.current = goal.map((g, i) => (from[i] ?? g) + (g - (from[i] ?? g)) * e);
      setValue(current.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, ms]);
  return value;
}
