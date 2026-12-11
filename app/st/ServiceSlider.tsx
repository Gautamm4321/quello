"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { SERVICES } from "./data";
import Arrow from "./Arrow";

const N = SERVICES.length;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Services: big name + ticked points on the left, a 3D stack of photo cards on the right.
 * Next/prev flicks the top card away and pulls the next one forward; tabs jump anywhere.
 */
export default function ServiceSlider() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  const go = useCallback((idx: number) => {
    setActive((cur) => {
      const next = ((idx % N) + N) % N;
      if (next !== cur) setDir(next > cur || (cur === N - 1 && next === 0) ? 1 : -1);
      return next;
    });
  }, []);

  useEffect(() => {
    window.dispatchEvent(new Event("st:tone"));
    const tab = tabsRef.current?.children[active] as HTMLElement | undefined;
    const bar = tabsRef.current;
    if (tab && bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  // pointer tilt on the stack
  useEffect(() => {
    const el = stackRef.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--tx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
      el.style.setProperty("--ty", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
    };
    const leave = () => {
      el.style.setProperty("--tx", "0");
      el.style.setProperty("--ty", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const s = SERVICES[active];
  // cards: the one that just left (-1 when moving forward), the front (0) and two waiting behind
  const offs = dir > 0 ? [-1, 0, 1, 2] : [0, 1, 2, 3];
  const cards = offs.map((o) => ({ o, i: (((active + o) % N) + N) % N }));
  if (dir < 0) cards[3] = { o: -1, i: (active + N - 1) % N };

  return (
    <section
      className="sts2 st-paper"
      id="services"
      data-tone={s.tone}
      style={{ "--bg": s.bg, "--tint": s.tint, "--dk": s.deep, "--ink": s.ink } as CSSProperties}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") touch.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={(e) => {
        const t = touch.current;
        touch.current = null;
        if (!t) return;
        const dx = e.clientX - t.x, dy = e.clientY - t.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(active + (dx < 0 ? 1 : -1));
      }}
    >
      <span className="sts2-glow" aria-hidden="true" />
      <div className="sts2-grid">
        <div className="sts2-left">
          <div className="sts2-top">
            <span className="st-chip sts2-chip">WHAT WE DO</span>
            <span className="sts2-count" aria-hidden="true"><b>{pad(active + 1)}</b><i>/{pad(N)}</i></span>
          </div>
          <div className="sts2-namebox">
          <h2 className="sts2-name" key={`n-${active}`} style={{ "--nl": s.name.length } as CSSProperties}>
            {s.name.split(" ").map((w, i) => (
              <span key={i} className="sts2-w" style={{ "--k": i } as CSSProperties}><span>{w}</span></span>
            ))}
          </h2>
          </div>
          <p className="sts2-desc" key={`d-${active}`}>{s.desc}</p>
          <ul className="sts2-tags" key={`t-${active}`}>
            {s.tags.map((t, i) => (
              <li key={t} style={{ "--k": i } as CSSProperties}>
                <i aria-hidden="true">
                  <svg viewBox="0 0 16 16"><path d="M3.5 8.5 L6.8 11.5 L12.5 4.8" /></svg>
                </i>
                {t}
              </li>
            ))}
          </ul>
          <div className="sts2-ctrl">
            <button type="button" className="sts2-arrow" onClick={() => go(active - 1)} aria-label="Previous service"><Arrow dir="left" /></button>
            <button type="button" className="sts2-arrow" onClick={() => go(active + 1)} aria-label="Next service"><Arrow /></button>
            <a href="#contact" className="sts2-cta">START A PROJECT <i><Arrow dir="up-right" /></i></a>
          </div>
        </div>

        <div className="sts2-right">
          <div className="sts2-stack" ref={stackRef} data-cursor="NEXT" onClick={() => go(active + 1)}>
            {cards.map(({ o, i }) => {
              const sv = SERVICES[i];
              return (
                <figure
                  key={sv.key}
                  className={`sts2-card${o === 0 ? " is-front" : ""}${o < 0 ? " is-out" : ""}`}
                  style={{ "--o": Math.max(0, o), zIndex: 10 - Math.abs(o) } as CSSProperties}
                  aria-hidden={o !== 0}
                >
                  <img src={sv.img} alt={o === 0 ? `${sv.name} at Quello` : ""} />
                  <figcaption><b>{pad(i + 1)}</b>{sv.name}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>

      <div className="sts2-tabs" ref={tabsRef} role="tablist" aria-label="Services">
        {SERVICES.map((sv, i) => (
          <button key={sv.key} type="button" role="tab" aria-selected={i === active} className={i === active ? "on" : ""} onClick={() => go(i)}>
            <span>{pad(i + 1)}</span>{sv.name}
          </button>
        ))}
      </div>
    </section>
  );
}
