"use client";

import { useEffect, useRef } from "react";

const TEXT = "FASTER IDEATION ✦ FASTER EXECUTION ✦ FASTER RESULTS ✦ ";

/** A tilted lime tape band on a wave; its words slide along the curve as you scroll. */
export default function WaveBand() {
  const secRef = useRef<HTMLElement>(null);
  const tpRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const sec = secRef.current, tp = tpRef.current;
    if (!sec || !tp) return;
    let raf = 0, off = 0, drift = 0, last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(64, now - last);
      last = now;
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -400 || r.top > vh + 400) return;
      drift += dt * 0.02;
      const target = -((vh - r.top) * 0.9) - drift;
      off += (target - off) * 0.2;
      // the text is repeated, wrap within one repeat length (~2550 user units)
      const L = 2550;
      const o = ((off % L) + L) % L - L;
      tp.setAttribute("startOffset", o.toFixed(1));
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="stw" ref={secRef} aria-label="Faster ideation, faster execution, faster results">
      <svg viewBox="0 0 1760 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <path id="stwPath" d="M-200 330 C 160 120, 520 90, 880 250 S 1560 470, 1980 210" />
          <linearGradient id="stwGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFF8F0" />
            <stop offset="0.45" stopColor="#F3E3D1" />
            <stop offset="1" stopColor="#D9BB9C" />
          </linearGradient>
          <filter id="stwShadow" x="-10%" y="-30%" width="120%" height="160%">
            <feDropShadow dx="0" dy="10" stdDeviation="0" floodColor="#000" floodOpacity=".22" />
          </filter>
        </defs>
        <use href="#stwPath" className="stw-tape" filter="url(#stwShadow)" />
        <use href="#stwPath" className="stw-shine" />
        <text className="stw-text" dy="52">
          <textPath href="#stwPath" ref={tpRef} startOffset="0">
            {TEXT.repeat(6)}
          </textPath>
        </text>
      </svg>
    </section>
  );
}
