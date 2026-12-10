"use client";

import { useEffect, useRef } from "react";

const TEXT = "INNOVATIVE STRATEGIES, CREATIVE EXECUTION, TAILORED SOLUTIONS. WE TAKE YOUR BRAND TO NEW HEIGHTS.";
const HOT = new Set(["CREATIVE", "TAILORED", "NEW", "HEIGHTS."]);
const CARDS = [
  { src: "/assets/about/we-are.webp", cap: "THE TEAM AT WORK", pos: "50% 50%" },
  { src: "/assets/misc/founder.png", cap: "OUR FOUNDER", pos: "50% 22%" },
  { src: "/assets/journey/execution.webp", cap: "CREATIVE REVIEWS", pos: "50% 50%" },
];
const ease = (t: number) => t * t * (3 - 2 * t);

/** Pinned: the statement lights up word by word while a 3D stack of photos fans open. */
export default function WhoWeAre() {
  const secRef = useRef<HTMLElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = secRef.current, group = groupRef.current;
    if (!sec || !group) return;
    const words = Array.from(sec.querySelectorAll<HTMLElement>(".stw2-w"));
    const cards = Array.from(group.querySelectorAll<HTMLElement>(".stw2-card"));
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const m = { x: 0, y: 0, sx: 0, sy: 0 };
    const onMove = (e: PointerEvent) => {
      m.x = e.clientX / window.innerWidth - 0.5;
      m.y = e.clientY / window.innerHeight - 0.5;
    };
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    let raf = 0, lit = -1;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -50 || r.top > vh + 50) return;
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh)));
      const n = Math.round(Math.min(1, p * 1.25) * words.length);
      if (n !== lit) {
        lit = n;
        words.forEach((w, i) => w.classList.toggle("on", i < n));
      }
      m.sx += (m.x - m.sx) * 0.08;
      m.sy += (m.y - m.sy) * 0.08;
      group.style.transform = `rotateX(${(m.sy * -12).toFixed(2)}deg) rotateY(${(m.sx * 16).toFixed(2)}deg)`;
      const mob = window.innerWidth < 744;
      const spread = mob ? 25 : 12.5;
      const f = ease(Math.max(0, Math.min(1, (p - 0.05) * 1.7)));
      cards.forEach((c, k) => {
        const o = k - 1;
        const tx = o * f * spread;
        const ty = (1 - f) * (k - 1) * -1.4 + Math.abs(o) * f * 2;
        const rz = o * f * 10 + (1 - f) * (k * 4 - 4);
        const ry = o * f * -24;
        const tz = (1 - f) * -k * 50 - Math.abs(o) * f * 70;
        c.style.transform = `translate3d(${tx.toFixed(2)}vw, ${ty.toFixed(2)}vw, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      });
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="stw2 st-sheet st-paper" id="about" ref={secRef} data-tone="dark">
      <div className="stw2-stage">
        <div className="stw2-copy">
          <span className="st-chip stw2-chip">WHO WE ARE</span>
          <p className="stw2-text" aria-label={TEXT}>
            {TEXT.split(" ").map((w, i) => (
              <span key={i} aria-hidden="true" className={`stw2-w${HOT.has(w) ? " hot" : ""}`}>{w} </span>
            ))}
          </p>
          <p className="stw2-sub">A full-service marketing agency in Mumbai, built around you. Strategy, branding, creative, digital and consulting under one roof.</p>
        </div>
        <div className="stw2-stack">
          <div className="stw2-group" ref={groupRef}>
            {CARDS.map((c, i) => (
              <figure key={c.src} className="stw2-card" style={{ zIndex: i === 1 ? 3 : 2 - i }}>
                <img src={c.src} alt={c.cap.toLowerCase()} loading="lazy" style={{ objectPosition: c.pos }} />
                <figcaption>{c.cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
