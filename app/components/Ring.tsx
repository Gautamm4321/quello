"use client";

import { useEffect, useRef, useState } from "react";

// square (1:1) service cards
const SERVICES = [
  { img: "/assets/about/we-are.webp", name: "Strategy" },
  { img: "/assets/services/branding.webp", name: "Branding" },
  { img: "/assets/services/creative.webp", name: "Creative" },
  { img: "/assets/services/digital-marketing.webp", name: "Digital Marketing" },
  { img: "/assets/services/consultation.webp", name: "Consulting" },
];
// loop the services twice so the ring reads full; duplicates sit 180° apart
const CARDS = [...SERVICES, ...SERVICES];
const N = CARDS.length;
const STEPDEG = 360 / N;
const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);

export default function Ring() {
  const ringRef = useRef<HTMLDivElement>(null);
  const vpRef = useRef<HTMLDivElement>(null);
  const [dim, setDim] = useState({ cardH: 420, radius: 520, persp: 1280 });

  const angle = useRef(0);
  const vel = useRef(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const lastFront = useRef(0);
  const [frontIdx, setFrontIdx] = useState(0);

  useEffect(() => {
    const measure = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const cardH = clamp(Math.round(Math.min(vh * 0.52, vw * 0.44)), 240, 480);
      const radius = Math.round((cardH / 2) / Math.tan(Math.PI / N) * 1.16);
      const persp = Math.round(radius * 2.3);
      setDim({ cardH, radius, persp });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      if (!dragging.current) {
        angle.current += 0.1 + vel.current;
        vel.current *= 0.93;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-dim.radius}px) rotateY(${angle.current}deg)`;
      }
      const fi = ((Math.round(-angle.current / STEPDEG) % N) + N) % N;
      if (fi !== lastFront.current) {
        lastFront.current = fi;
        setFrontIdx(fi);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [dim.radius]);

  useEffect(() => {
    const vp = vpRef.current;
    if (!vp) return;
    const down = (e: PointerEvent) => {
      dragging.current = true;
      lastX.current = e.clientX;
      vel.current = 0;
      vp.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging.current) return;
      const dx = e.clientX - lastX.current;
      lastX.current = e.clientX;
      const da = dx * 0.28;
      angle.current += da;
      vel.current = da;
    };
    const up = (e: PointerEvent) => {
      dragging.current = false;
      try { vp.releasePointerCapture(e.pointerId); } catch {}
    };
    vp.addEventListener("pointerdown", down);
    vp.addEventListener("pointermove", move);
    vp.addEventListener("pointerup", up);
    vp.addEventListener("pointercancel", up);
    return () => {
      vp.removeEventListener("pointerdown", down);
      vp.removeEventListener("pointermove", move);
      vp.removeEventListener("pointerup", up);
      vp.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <section className="ring-sec" id="services">
      <div className="ring-head">
        <h2 className="ring-title">Everything your<br />brand needs</h2>
      </div>

      <div
        ref={vpRef}
        className="ring-vp"
        style={{ height: dim.cardH * 1.2, perspective: `${dim.persp}px`, touchAction: "pan-y" }}
      >
        <div className="ring-fade-l" />
        <div className="ring-fade-r" />
        <div
          ref={ringRef}
          className="ring-stage"
          style={{ transformStyle: "preserve-3d", transform: `translateZ(${-dim.radius}px)` }}
        >
          {CARDS.map((s, i) => (
            <div
              key={i}
              className="ring-card"
              style={{
                width: dim.cardH,
                height: dim.cardH,
                marginLeft: -dim.cardH / 2,
                marginTop: -dim.cardH / 2,
                transform: `rotateY(${i * STEPDEG}deg) translateZ(${dim.radius}px)`,
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >
              <div className="inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt={s.name} draggable={false} loading="lazy" />
                <div className="cap"><span>{s.name}</span><span className="dot" /></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="ring-name">
        <span key={frontIdx} className="namefade">{CARDS[frontIdx].name}</span>
      </div>
    </section>
  );
}
