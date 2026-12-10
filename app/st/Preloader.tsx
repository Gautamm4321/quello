"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import LogoSticker from "./LogoSticker";

// colour sheets under the lime sheet, bottom → top. They lift one after another with an arched edge.
const LAYERS = ["#3A1A0E", "#F05A29", "#E1C6AB", "#F05A29", "#3A1A0E"];
const COLS = 6;

type W = Window & { __stReady?: boolean };

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      (window as W).__stReady = true;
      setGone(true);
      return;
    }
    document.documentElement.setAttribute("data-loading", "");
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const el = ref.current;
    const html = document.documentElement;
    if (!el || !html.hasAttribute("data-loading")) return;
    const timers: number[] = [];
    const raf = requestAnimationFrame(() => el.classList.add("in"));

    const fonts: Promise<unknown> = (document as Document & { fonts?: FontFaceSet }).fonts?.ready ?? Promise.resolve();
    const minShow = new Promise((r) => timers.push(window.setTimeout(r, 1900)));
    const loaded = new Promise<void>((r) => {
      if (document.readyState === "complete") r();
      else window.addEventListener("load", () => r(), { once: true });
      timers.push(window.setTimeout(r, 4000));
    });

    let alive = true;
    Promise.all([fonts, minShow, loaded]).then(() => {
      if (!alive) return;
      el.classList.add("go");
      timers.push(
        window.setTimeout(() => {
          html.removeAttribute("data-loading");
          (window as W).__stReady = true;
          window.dispatchEvent(new Event("st:ready"));
        }, 420)
      );
      timers.push(window.setTimeout(() => setGone(true), 1750));
    });
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={ref} className="st-pre" aria-hidden="true">
      {LAYERS.map((c, i) => (
        <div
          key={i}
          className="st-pre-layer st-arc"
          style={{ background: c, zIndex: i + 1, "--d": `${(LAYERS.length - i) * 80}ms` } as CSSProperties}
        />
      ))}
      <div className="st-pre-sheet st-arc st-paper" style={{ zIndex: 20 }}>
        <div className="st-pre-mark">
          {Array.from({ length: COLS }).map((_, i) => (
            <div
              key={i}
              className="st-pre-col"
              style={{
                "--c": i,
                clipPath: `inset(-30% ${i === COLS - 1 ? "-30%" : `calc(${((COLS - 1 - i) * 100) / COLS}% - 0.5px)`} -30% ${i === 0 ? "-30%" : `calc(${(i * 100) / COLS}% - 0.5px)`})`,
                transformOrigin: `${((i + 0.5) * 100) / COLS}% 50%`,
              } as CSSProperties}
            >
              <LogoSticker />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
