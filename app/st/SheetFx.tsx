"use client";

import { useEffect } from "react";

/** Sections marked .st-sheet slide in as rounded sheets that widen to full bleed as they arrive. */
export default function SheetFx() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".st-sheet"));
    let raf = 0, lastY = -1, lastH = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const y = window.scrollY, vh = window.innerHeight;
      if (y === lastY && vh === lastH) return;
      lastY = y;
      lastH = vh;
      for (const el of els) {
        const t = el.getBoundingClientRect().top;
        const p = Math.max(0, Math.min(1, (vh - t) / (vh * 0.75)));
        el.style.setProperty("--in", p.toFixed(3));
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return null;
}
