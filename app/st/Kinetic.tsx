"use client";

import { useEffect, useRef } from "react";

const ROWS = [
  { t: "FASTER IDEATION", c: "o" },
  { t: "FASTER EXECUTION", c: "f" },
  { t: "FASTER RESULTS", c: "d" },
];

/** Three giant lines on a tilted 3D plane, sliding in opposite directions and leaning with scroll speed. */
export default function Kinetic() {
  const secRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    const rows = Array.from(sec.querySelectorAll<HTMLElement>(".stx-row"));
    let raf = 0, lastY = window.scrollY, vel = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const y = window.scrollY;
      vel += (y - lastY - vel) * 0.15;
      lastY = y;
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = (vh - r.top) / (vh + r.height);
      const skew = Math.max(-14, Math.min(14, vel * 0.25));
      rows.forEach((row, i) => {
        const dir = i % 2 ? 1 : -1;
        const x = dir * (p * 46) - (dir > 0 ? 46 : 8);
        row.style.transform = `translate3d(${x.toFixed(2)}vw, 0, 0) skewX(${(skew * dir).toFixed(2)}deg)`;
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="stx st-sheet" ref={secRef} data-tone="dark" aria-label="Faster ideation, faster execution, faster results">
      <div className="stx-plane" aria-hidden="true">
        {ROWS.map((r) => (
          <div key={r.t} className={`stx-row stx-row--${r.c}`}>
            {Array.from({ length: 5 }).map((_, k) => (
              <span key={k}>{r.t}<i>✦</i></span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
