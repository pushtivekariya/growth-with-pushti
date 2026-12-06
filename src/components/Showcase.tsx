"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ProjectImage } from "@/lib/site";

const INTERVAL = 3800;

const reducedQuery = () => matchMedia("(prefers-reduced-motion: reduce)");
function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const q = reducedQuery();
      q.addEventListener("change", cb);
      return () => q.removeEventListener("change", cb);
    },
    () => reducedQuery().matches,
    () => false,
  );
}

/** Browser-style frame that cycles through a project's screenshots with a cross-fade. */
export default function Showcase({ title, images }: { title: string; images: ProjectImage[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const n = images.length;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = n > 1 && !paused && visible && !reduced;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), INTERVAL);
    return () => clearTimeout(t);
  }, [playing, i, n]);

  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);
  const idx = Math.min(i, n - 1);

  return (
    <div
      className="show"
      ref={box}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
    >
      <div className="show-bar" aria-hidden="true">
        <i /><i /><i /><span>{title}</span>
      </div>
      <div className="show-stage">
        {images.map((im, k) => (
          <div className={`slide${k === idx ? " on" : ""}`} key={im.src} aria-hidden={k !== idx}>
            <Image src={im.src} alt={im.alt} fill sizes="(max-width: 1000px) 100vw, 720px" priority={k === 0} />
          </div>
        ))}
      </div>
      {n > 1 && (
        <div className="show-ctl">
          <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot">‹</button>
          <div className="show-dots">
            {images.map((im, k) => (
              <button type="button" key={im.src} className={k === idx ? "on" : ""} onClick={() => setI(k)} aria-label={`Screenshot ${k + 1} of ${n}`} aria-current={k === idx}>
                <span key={playing ? `p${idx}` : `s${idx}`} style={{ animationDuration: `${INTERVAL}ms` }} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(1)} aria-label="Next screenshot">›</button>
        </div>
      )}
    </div>
  );
}
