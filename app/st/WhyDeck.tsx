"use client";

import { useEffect, useRef } from "react";
import Chars from "./Chars";

const CARDS = [
  { n: "01", t: "TAILORED SOLUTIONS", d: "Custom strategies built around your brand, your market and your goals. Never a template.", img: "/assets/journey/story.webp", c: "cream" },
  { n: "02", t: "EXPERT TEAM", d: "Skilled strategists, designers and marketers with years of experience across every channel.", img: "/assets/journey/team.webp", c: "oak" },
  { n: "03", t: "PROVEN RESULTS", d: "We focus on outcomes you can actually measure, and we keep you in the loop at every step.", img: "/assets/journey/deliver.webp", c: "deep" },
];
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/** Pinned: three cards fly up and stack in 3D; covered cards sink back and dim. */
export default function WhyDeck() {
  const secRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    const cards = Array.from(sec.querySelectorAll<HTMLElement>(".sty-card"));
    const dots = Array.from(sec.querySelectorAll<HTMLElement>(".sty-dot"));
    let raf = 0, cur = -1;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -50 || r.top > vh + 50) return;
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh)));
      const e = CARDS.map((_, k) => (k === 0 ? ease(Math.max(0, Math.min(1, (p + 0.12) / 0.14))) : ease(Math.max(0, Math.min(1, (p - 0.1 - (k - 1) * 0.36) / 0.3)))));
      cards.forEach((c, k) => {
        const ek = e[k];
        const covered = (e[k + 1] || 0) + (e[k + 2] || 0);
        const ty = (1 - ek) * 85;
        const rx = (1 - ek) * -60;
        const rz = (1 - ek) * (k % 2 ? -14 : 14) + (k - 1) * 2.5;
        const tz = -covered * 90;
        const s = 1 - covered * 0.07;
        c.style.transform = `translate3d(0, ${ty.toFixed(2)}vh, ${tz.toFixed(1)}px) translateY(${(-covered * 2.2).toFixed(2)}vw) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${s.toFixed(3)})`;
        c.style.filter = `brightness(${(1 - covered * 0.22).toFixed(3)})`;
        c.style.opacity = ek < 0.01 ? "0" : "1";
      });
      const a = e.filter((v) => v > 0.5).length - 1;
      if (a !== cur) {
        cur = a;
        dots.forEach((d, i) => d.classList.toggle("on", i === a));
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="sty st-sheet st-paper" id="why" ref={secRef} data-tone="dark">
      <div className="sty-stage">
        <div className="sty-copy">
          <span className="st-chip sty-chip">WHY CHOOSE US</span>
          <Chars as="h2" className="sty-h2" text={"BUILT TO TAKE\nYOUR BRAND TO\nTHE NEXT LEVEL."} />
          <ol className="sty-prog">
            {CARDS.map((c) => (
              <li key={c.n} className="sty-dot"><b>{c.n}</b>{c.t}</li>
            ))}
          </ol>
        </div>
        <div className="sty-deck">
          {CARDS.map((c, i) => (
            <article key={c.n} className={`sty-card sty-card--${c.c}`} style={{ zIndex: i + 1 }}>
              <img src={c.img} alt="" loading="lazy" />
              <div className="sty-card-body">
                <b className="sty-n">{c.n}</b>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
