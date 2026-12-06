"use client";

import { useState } from "react";

const items = [
  { q: "Do you work hourly or at a fixed price?", a: "Both. We choose hourly or fixed price based on how clear the scope is." },
  { q: "Can you take over a project that is already started?", a: "Yes. I review the existing codebase first, tell you what is solid and what needs fixing, then continue from there." },
  { q: "Which technologies do you use?", a: "Next.js, React, TypeScript, Node.js, Supabase and PostgreSQL, plus Retell AI, LangChain, LangGraph and n8n for AI and automation." },
  { q: "Can I see work for confidential clients?", a: "Some work is confidential, so code and names stay private. I can walk you through it live during a call on Upwork." },
  { q: "How do we communicate?", a: "Everything happens on Upwork, from the first message to delivery." },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="faq" id="faq">
      <div className="wrap">
        <h2>Questions people ask</h2>
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div className="fq" data-open={isOpen ? "1" : "0"} key={it.q}>
              <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                <span>{it.q}</span>
                <i />
              </button>
              <div className="p" id={`faq-${i}`} role="region">
                <div><p>{it.a}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
