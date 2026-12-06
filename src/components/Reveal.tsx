"use client";

import { useEffect, useRef, useState } from "react";

/** Fades an element up once it scrolls into view. Content stays visible without JS. */
export default function Reveal({
  as: Tag = "div",
  className = "",
  children,
}: {
  as?: "div" | "article" | "blockquote";
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return;
    setState("hidden");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={`${className} rv${state === "hidden" ? " rv-hide" : ""}`}
    >
      {children}
    </Tag>
  );
}
