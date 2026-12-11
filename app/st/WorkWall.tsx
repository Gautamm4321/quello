"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { BRANDS } from "./data";
import Chars from "./Chars";

// product cut-out widths (vw), tuned per shape so they all read at a similar size
const PW: Record<string, number> = { lipstick: 3.4, sofa: 16.5, shoe: 11, radio: 10.5, cup: 8, tabasco: 7.6, cola: 7, redbull: 7, tube: 7 };

const TILTS = [-4, 3, -2, 5, -5, 2, 4, -3, 3];

/** Case studies as taped posters on a pin board; columns drift at different speeds. */
export default function WorkWall() {
  const secRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    const cols = Array.from(sec.querySelectorAll<HTMLElement>(".stk-col"));
    let raf = 0, lastY = -1;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const y = window.scrollY;
      if (y === lastY) return;
      lastY = y;
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const c = r.top + r.height / 2 - vh / 2;
      const mob = window.innerWidth < 744;
      cols.forEach((col, i) => {
        const f = mob ? [0.04, -0.04][i % 2] : [0.06, -0.05, 0.1][i % 3];
        col.style.translate = `0 ${(c * f).toFixed(1)}px`;
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const card = (b: (typeof BRANDS)[number], i: number) => (
    <figure
      className="stk-card st-hoverable"
      key={b.name}
      data-reveal="wait"
      style={{ "--r": `${TILTS[i % TILTS.length]}deg`, "--bc": b.color, "--i": i % 3 } as CSSProperties}
    >
      <img src={b.img} alt={`${b.name} marketing case study by Quello`} loading="lazy" />
      <figcaption className="stk-tag">
        <span className="st-chip">{b.name.toUpperCase()}</span>
      </figcaption>
      <img className="stk-prod" src={b.prod} alt="" loading="lazy" style={{ "--pw": PW[b.prod.split("/").pop()!.replace(".webp", "")] ?? 8.5 } as CSSProperties} />
    </figure>
  );

  return (
    <section className="stk st-paper" id="work" ref={secRef} data-tone="dark">
      <span className="stk-brow" aria-hidden="true" />
      <div className="stk-head">
        <span className="st-chip stk-chip">SELECTED WORK</span>
        <Chars as="h2" className="stk-h2" text={"BRANDS THAT\nGREW WITH US."} />
        <p className="stk-sub st-hand">a few of the stories we&apos;ve helped tell ↓</p>
      </div>
      <div className="stk-grid">
        {[0, 1, 2].map((c) => (
          <div className={`stk-col stk-col--${c}`} key={c}>
            {BRANDS.filter((_, i) => i % 3 === c).map((b) => card(b, BRANDS.indexOf(b)))}
          </div>
        ))}
      </div>
    </section>
  );
}
