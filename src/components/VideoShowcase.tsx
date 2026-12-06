"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectVideo } from "@/lib/site";

const INTERVAL = 3800;

/** Animated poster that cycles through highlights; click opens the Drive video in a modal. */
export default function VideoShowcase({ title, video }: { title: string; video: ProjectVideo }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const n = video.slides.length;

  useEffect(() => {
    if (paused || open) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused, open, n]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", key);
    const trigger = btn.current;
    return () => {
      document.body.style.overflow = prev;
      removeEventListener("keydown", key);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <div className="show vid" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="show-bar" aria-hidden="true">
          <i /><i /><i /><span>{title} · video</span>
        </div>
        <button type="button" ref={btn} className="vid-stage" onClick={() => setOpen(true)} aria-label={`Play video: ${video.label}`}>
          {video.slides.map((s, k) => (
            <span className={`vid-slide${k === i ? " on" : ""}`} key={s.k} aria-hidden={k !== i}>
              <em>{s.k}</em>
              <strong>{s.t}</strong>
            </span>
          ))}
          <span className="vid-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
          <span className="vid-hint">Watch the walkthrough</span>
        </button>
        <div className="show-ctl">
          <div className="show-dots">
            {video.slides.map((s, k) => (
              <button type="button" key={s.k} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={`Highlight ${k + 1} of ${n}`}>
                <span key={paused ? `s${i}` : `p${i}`} style={{ animationDuration: `${INTERVAL}ms` }} />
              </button>
            ))}
          </div>
        </div>
      </div>
      {open && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={video.label} onClick={() => setOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-x" onClick={() => setOpen(false)} aria-label="Close video">×</button>
            <iframe
              src={`https://drive.google.com/file/d/${video.drive}/preview`}
              title={video.label}
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}
