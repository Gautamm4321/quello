"use client";

import { useEffect, useRef } from "react";

type Case = { key: string; brand: string; cat: string; img: string };

const CASES: Case[] = [
  { key: "tira", brand: "Tira Beauty", cat: "Beauty Campaign", img: "/assets/case-studies/tira-beauty.webp" },
  { key: "nike", brand: "Nike", cat: "Creative Campaign", img: "/assets/case-studies/nike.webp" },
  { key: "cocacola", brand: "Coca-Cola", cat: "Brand Campaign", img: "/assets/case-studies/coca-cola.webp" },
  { key: "starbucks", brand: "Starbucks", cat: "Social Campaign", img: "/assets/case-studies/starbucks.jpg" },
  { key: "redbull", brand: "Red Bull", cat: "Content Series", img: "/assets/case-studies/red-bull.webp" },
  { key: "tabasco", brand: "Tabasco", cat: "Brand Film", img: "/assets/case-studies/tabasco.webp" },
  { key: "saregama", brand: "Saregama", cat: "Digital Launch", img: "/assets/case-studies/saregama.webp" },
  { key: "nykaa", brand: "Nykaa", cat: "Branding", img: "/assets/case-studies/nykaa.webp" },
  { key: "ikea", brand: "Ikea", cat: "Branding", img: "/assets/case-studies/ikea.webp" },
];

export default function CaseStudies() {
  const secRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    let raf = 0;
    const tick = () => {
      const sec = secRef.current, track = trackRef.current;
      if (sec && track) {
        const rect = sec.getBoundingClientRect();
        const scrollable = Math.max(sec.offsetHeight - window.innerHeight, 1);
        const p = clamp(-rect.top / scrollable, 0, 1);
        const vw = window.innerWidth;
        const center0 = vw / 2;
        // compute scroll distance from the real last card (flex scrollWidth drops right padding)
        const lastCard = cards.current[cards.current.length - 1];
        const maxX = lastCard ? Math.max(lastCard.offsetLeft + lastCard.offsetWidth / 2 - center0, 0) : 0;
        const x = -p * maxX;
        track.style.transform = `translateX(${x}px)`;
        if (barRef.current) barRef.current.style.transform = `scaleX(${0.08 + p * 0.92})`;
        for (const card of cards.current) {
          if (!card) continue;
          const cx = card.offsetLeft + card.offsetWidth / 2 + x;
          const d = clamp((cx - center0) / center0, -1.3, 1.3);
          const ry = -d * 30;
          const sc = 1 - Math.min(Math.abs(d), 1) * 0.16;
          const tz = -Math.abs(d) * 90;
          card.style.transform = `translateZ(${tz}px) rotateY(${ry}deg) scale(${sc})`;
          card.style.zIndex = String(100 - Math.round(Math.abs(d) * 50));
          card.style.filter = `brightness(${1 - Math.min(Math.abs(d), 1) * 0.35})`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section ref={secRef} className="q-cases" id="work">
      <div className="q-cases-sticky">
        <div className="q-cases-head">
          <h2 className="q-cases-title">Case Studies</h2>
        </div>
        <div className="q-cases-stage">
          <div className="q-cases-track" ref={trackRef}>
            {CASES.map((c, i) => (
              <article
                key={c.key}
                className="q-case-card"
                ref={(el) => { cards.current[i] = el; }}
              >
                <div className="q-case-img" style={{ backgroundImage: `url('${c.img}')` }} />
                <div className="q-case-meta">
                  <span className="q-case-brand">{c.brand}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="q-cases-progress"><span ref={barRef} className="q-cases-bar" /></div>
      </div>
    </section>
  );
}
