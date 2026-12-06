"use client";

import { useRef } from "react";
import { UPWORK_URL } from "@/lib/site";

type Tile = {
  label: string;
  style: React.CSSProperties;
  art: React.ReactNode;
};

const tiles: Tile[] = [
  {
    label: "AutoAce RIS",
    style: { left: "2%", top: 0, "--r": "-4deg", "--i": 0, "--dx": "-60px", "--dy": "-80px" } as React.CSSProperties,
    art: (
      <svg viewBox="0 0 220 130" aria-hidden="true">
        <g className="a"><rect x="12" y="50" width="10" height="30" rx="3" /><rect x="30" y="34" width="10" height="62" rx="3" /><rect x="48" y="22" width="10" height="86" rx="3" /><rect x="66" y="40" width="10" height="50" rx="3" /><rect x="84" y="28" width="10" height="74" rx="3" /><rect x="102" y="46" width="10" height="38" rx="3" /></g>
        <rect className="o" x="130" y="22" width="78" height="86" rx="4" />
        <rect className="f" x="140" y="34" width="58" height="8" rx="3" /><rect className="f" x="140" y="52" width="42" height="8" rx="3" /><rect className="f" x="140" y="70" width="52" height="8" rx="3" />
      </svg>
    ),
  },
  {
    label: "AutoAce Scheduler",
    style: { left: "50%", top: 22, "--r": "3deg", "--i": 1, "--dx": "70px", "--dy": "-70px" } as React.CSSProperties,
    art: (
      <svg viewBox="0 0 220 130" aria-hidden="true">
        <rect className="o" x="12" y="14" width="196" height="102" rx="4" />
        <g className="f"><rect x="24" y="30" width="28" height="20" rx="2" /><rect x="58" y="30" width="28" height="20" rx="2" /><rect x="92" y="30" width="28" height="20" rx="2" /><rect x="126" y="30" width="28" height="20" rx="2" /><rect x="24" y="58" width="28" height="20" rx="2" /><rect x="92" y="58" width="28" height="20" rx="2" /><rect x="126" y="58" width="28" height="20" rx="2" /><rect x="160" y="58" width="36" height="20" rx="2" /><rect x="24" y="86" width="28" height="20" rx="2" /><rect x="58" y="86" width="28" height="20" rx="2" /></g>
        <rect className="a" x="58" y="58" width="28" height="20" rx="2" /><rect className="a" x="160" y="30" width="36" height="20" rx="2" />
      </svg>
    ),
  },
  {
    label: "Nearby Pets India",
    style: { left: "8%", top: 205, "--r": "2deg", "--i": 2, "--dx": "-80px", "--dy": "40px" } as React.CSSProperties,
    art: (
      <svg viewBox="0 0 220 130" aria-hidden="true">
        <rect className="f" x="12" y="14" width="120" height="30" rx="14" /><rect className="a" x="88" y="54" width="120" height="30" rx="14" /><rect className="f" x="12" y="94" width="90" height="26" rx="13" />
      </svg>
    ),
  },
  {
    label: "Pioneer Credit Solution",
    style: { left: "52%", top: 250, "--r": "-3deg", "--i": 3, "--dx": "80px", "--dy": "60px" } as React.CSSProperties,
    art: (
      <svg viewBox="0 0 220 130" aria-hidden="true">
        <path className="o" d="M12 112H208M12 112V16" />
        <polyline points="20,100 60,84 100,88 140,52 180,30" fill="none" stroke="var(--acc)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle className="a" cx="180" cy="30" r="7" />
      </svg>
    ),
  },
  {
    label: "Lehmann Insurance",
    style: { left: "4%", top: 410, "--r": "-2deg", "--i": 4, "--dx": "-50px", "--dy": "90px" } as React.CSSProperties,
    art: (
      <svg viewBox="0 0 220 130" aria-hidden="true">
        <rect className="o" x="12" y="12" width="196" height="106" rx="4" /><rect className="a" x="26" y="26" width="64" height="12" rx="3" />
        <rect className="f" x="26" y="50" width="168" height="8" rx="3" /><rect className="f" x="26" y="68" width="140" height="8" rx="3" /><rect className="f" x="26" y="86" width="100" height="8" rx="3" />
      </svg>
    ),
  },
  {
    label: "Noteez",
    style: { left: "50%", top: 440, "--r": "4deg", "--i": 5, "--dx": "60px", "--dy": "90px" } as React.CSSProperties,
    art: (
      <svg viewBox="0 0 220 130" aria-hidden="true">
        <rect className="f" x="14" y="16" width="130" height="8" rx="3" /><rect className="f" x="14" y="34" width="168" height="8" rx="3" /><rect className="f" x="14" y="52" width="110" height="8" rx="3" /><rect className="f" x="14" y="70" width="150" height="8" rx="3" />
        <rect className="o" x="150" y="86" width="56" height="34" rx="4" /><circle className="a" cx="178" cy="103" r="8" />
      </svg>
    ),
  },
];

function DragTile({ tile, bringToFront }: { tile: Tile; bringToFront: () => number }) {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, sx: 0, sy: 0, down: false });

  return (
    <div
      ref={ref}
      className="tile"
      style={tile.style}
      onPointerDown={(e) => {
        const p = pos.current;
        p.down = true;
        p.sx = e.clientX - p.x;
        p.sy = e.clientY - p.y;
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.style.zIndex = String(bringToFront());
        e.currentTarget.classList.add("drag");
      }}
      onPointerMove={(e) => {
        const p = pos.current;
        if (!p.down) return;
        p.x = e.clientX - p.sx;
        p.y = e.clientY - p.sy;
        e.currentTarget.style.translate = `${p.x}px ${p.y}px`;
      }}
      onPointerUp={(e) => {
        pos.current.down = false;
        e.currentTarget.classList.remove("drag");
      }}
      onPointerCancel={(e) => {
        pos.current.down = false;
        e.currentTarget.classList.remove("drag");
      }}
    >
      {tile.art}
      <span>{tile.label}</span>
    </div>
  );
}

export default function Hero() {
  const z = useRef(5);
  const bringToFront = () => ++z.current;

  return (
    <section className="hero" id="top">
      <div className="wrap herogrid">
        <div>
          <p className="eyebrow">Senior AI full stack developer</p>
          <h1>
            <span className="ln"><span>I build the product</span></span>
            <span className="ln"><span>behind your <mark>idea.</mark></span></span>
          </h1>
          <p className="lead">
            AI voice agents, multi tenant SaaS and web apps, built end to end with Next.js, TypeScript and Supabase.
          </p>
          <div className="chips">
            <span className="chip"><b>Top Rated</b> on Upwork</span>
            <span className="chip"><b>100%</b> Job Success Score</span>
            <span className="chip"><b>5.0</b> on every completed job</span>
          </div>
          <div className="cta">
            <a className="btn" href={UPWORK_URL} target="_blank" rel="noopener">Hire me on Upwork</a>
            <a className="btn ghost" href="#work">See selected work</a>
          </div>
        </div>
        <div className="tiles" aria-label="Project sketches you can drag">
          {tiles.map((t) => (
            <DragTile key={t.label} tile={t} bringToFront={bringToFront} />
          ))}
          <p className="note">Sketches of the project interfaces. Drag any tile.</p>
        </div>
      </div>
    </section>
  );
}
