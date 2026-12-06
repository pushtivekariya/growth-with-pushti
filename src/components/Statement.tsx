"use client";

import { useRef } from "react";
import { useScrollProgress } from "@/lib/useScrollProgress";

const words = "Your idea is already good enough. What it needs now is someone who ships.".split(" ");

export default function Statement() {
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const ref = useScrollProgress<HTMLElement>((p) => {
    const lit = (p / 0.85) * words.length;
    els.current.forEach((el, i) => el?.classList.toggle("on", lit > i));
  });

  return (
    <section className="say" ref={ref} aria-label="Statement">
      <div className="sticky">
        <p>
          {words.map((w, i) => (
            <span key={i}>
              <span className="w" ref={(el) => { els.current[i] = el; }}>{w}</span>{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
