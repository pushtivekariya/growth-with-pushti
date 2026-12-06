"use client";

import { useState } from "react";
import { useScrollProgress } from "@/lib/useScrollProgress";

const pillars = [
  { h: "Web apps and SaaS", p: "Multi tenant SaaS and web apps on Next.js, Node.js and PostgreSQL." },
  { h: "AI and voice agents", p: "Voice agents and AI features built with Retell AI, LangChain and LangGraph." },
  { h: "Automation", p: "Workflows and integrations with n8n and WhatsApp that remove manual work." },
  { h: "MVP to launch", p: "Web apps and PWAs taken from first scope to a launched version, phase by phase." },
];

export default function Pillars() {
  const [on, setOn] = useState(0);
  const ref = useScrollProgress<HTMLElement>((p) => setOn(Math.min(pillars.length - 1, Math.floor(p * pillars.length))));

  return (
    <section className="pillars" id="what" ref={ref}>
      <div className="sticky">
        <p className="eyebrow ptop">What I do</p>
        {pillars.map((x, i) => (
          <div className={`pill${on === i ? " on" : ""}`} key={x.h}>
            <b className="gnum" aria-hidden="true">{i + 1}</b>
            <h2>{x.h}</h2>
            <i className="ul" />
            <p>{x.p}</p>
          </div>
        ))}
        <ol className="dots" aria-hidden="true">
          {pillars.map((x, i) => <li key={x.h} className={on === i ? "on" : ""} />)}
        </ol>
      </div>
    </section>
  );
}
