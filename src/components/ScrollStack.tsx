"use client";

import { useRef } from "react";
import { useScrollProgress } from "@/lib/useScrollProgress";

const cards = [
  { n: "SITUATION 1", h: "I have an idea but no developer.", p: "I turn a rough idea into a working product, scoped in clear phases so you always know what comes next.", x: -150, y: -110, r: -4 },
  { n: "SITUATION 2", h: "My product is stuck half built.", p: "I review the existing codebase, fix what blocks you and take the project over from there.", x: 60, y: -10, r: 3 },
  { n: "SITUATION 3", h: "I need AI or automation inside my product.", p: "Voice agents, WhatsApp flows and AI features connected to a real backend, not a demo.", x: -20, y: 90, r: -2 },
];
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function ScrollStack() {
  const els = useRef<(HTMLElement | null)[]>([]);
  const ref = useScrollProgress<HTMLElement>((p) => {
    els.current.forEach((el, i) => {
      if (!el) return;
      const c = cards[i];
      const e = ease(clamp((p - i * 0.26) / 0.26));
      el.style.transform = `translate(${c.x}px, ${(1 - e) * innerHeight * 0.95 + c.y}px) rotate(${c.r}deg)`;
    });
  });

  return (
    <section className="stack" ref={ref} aria-label="Common situations">
      <div className="sticky">
        <h2>Good ideas stall <mark>before they ship.</mark></h2>
        {cards.map((c, i) => (
          <article className="card" key={c.n} ref={(el) => { els.current[i] = el; }}>
            <div className="n">{c.n}</div>
            <h3>{c.h}</h3>
            <p>{c.p}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
