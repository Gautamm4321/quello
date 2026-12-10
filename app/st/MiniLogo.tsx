"use client";

import { useEffect, useRef, useState } from "react";
import LogoSticker from "./LogoSticker";

/** Quello logo pinned top-left. Turns white on dark sections and blue on light ones. */
export default function MiniLogo() {
  const ref = useRef<HTMLAnchorElement>(null);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    let raf = 0, lastY = -1, lastT = "";
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const el = ref.current;
      if (!el) return;
      const y = window.scrollY;
      if (y === lastY) return;
      lastY = y;
      const r = el.getBoundingClientRect();
      el.style.visibility = "hidden";
      const under = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      el.style.visibility = "";
      const tone = (under?.closest("[data-tone]") as HTMLElement | null)?.dataset.tone || "light";
      if (tone !== lastT) {
        lastT = tone;
        setDark(tone === "dark");
      }
    };
    raf = requestAnimationFrame(loop);
    const nudge = () => (lastY = -1);
    window.addEventListener("st:tone", nudge);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("st:tone", nudge);
    };
  }, []);
  return (
    <a ref={ref} href="#top" className={`st-minilogo${dark ? " dark" : ""}`} aria-label="Quello, back to top">
      <LogoSticker />
    </a>
  );
}
