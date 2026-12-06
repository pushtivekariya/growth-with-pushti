"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/site";
import Reveal from "./Reveal";
import Showcase from "./Showcase";

const firstWithImages = PROJECTS.findIndex((p) => p.images && p.images.length > 0);

export default function Work() {
  const [active, setActive] = useState(Math.max(0, firstWithImages));
  const hasStage = firstWithImages >= 0;
  const current = PROJECTS[active];
  const stageImages = current.images && current.images.length > 0 ? current.images : null;

  return (
    <section className="work" id="work">
      <div className="wrap">
        <p className="eyebrow">Selected work</p>
        <h2>Things I have built</h2>
        <div className={hasStage ? "wk has-stage" : "wk"}>
          {hasStage && (
            <div className="wk-stage">
              {stageImages ? (
                <Showcase key={current.n} title={current.title} images={stageImages} />
              ) : (
                <div className="show-empty">Screenshots for this project are private.</div>
              )}
            </div>
          )}
          <div className="rows">
            {PROJECTS.map((p, i) => (
              <Reveal
                className={`row${hasStage && i === active ? " cur" : ""}`}
                key={p.n}
              >
                <span
                  className="row-in"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  tabIndex={hasStage ? 0 : undefined}
                >
                  <span className="no">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}<small>{p.tags}</small></p>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M8 6h10v10" /></svg>
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
