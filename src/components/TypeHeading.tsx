"use client";

import { useEffect, useRef, useState } from "react";

/** Types a heading out once it is on screen. Full text is always in the DOM for screen readers. */
export default function TypeHeading({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [n, setN] = useState(text.length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let iv: ReturnType<typeof setInterval>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let i = 0;
        setN(0);
        setTyping(true);
        iv = setInterval(() => {
          i++;
          setN(i);
          if (i >= text.length) clearInterval(iv);
        }, 48);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(iv);
    };
  }, [text]);

  return (
    <h2 ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      {typing && <span className="caret" aria-hidden="true" />}
    </h2>
  );
}
