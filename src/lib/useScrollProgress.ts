"use client";

import { useEffect, useRef } from "react";

/** Calls `onProgress(0..1)` as a tall section scrolls past its sticky child. */
export function useScrollProgress<T extends HTMLElement>(onProgress: (p: number) => void) {
  const ref = useRef<T>(null);
  const cb = useRef(onProgress);
  useEffect(() => {
    cb.current = onProgress;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cb.current(1);
      return;
    }
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      cb.current(span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0);
    };
    const tick = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    return () => {
      removeEventListener("scroll", tick);
      removeEventListener("resize", tick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
}
