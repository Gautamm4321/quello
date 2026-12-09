"use client";

import { useEffect, useRef, useState } from "react";

const PROJECTS = [
  { img: "/assets/case-studies/nike.webp", name: "Nike", tag: "Branding" },
  { img: "/assets/case-studies/coca-cola.webp", name: "Coca-Cola", tag: "Branding" },
  { img: "/assets/case-studies/red-bull.webp", name: "Red Bull", tag: "Branding" },
  { img: "/assets/case-studies/starbucks.jpg", name: "Starbucks", tag: "Branding" },
  { img: "/assets/case-studies/tabasco.webp", name: "Tabasco", tag: "Branding" },
  { img: "/assets/case-studies/saregama.webp", name: "Saregama", tag: "Branding" },
  { img: "/assets/case-studies/tira-beauty.webp", name: "Tira Beauty", tag: "Branding" },
];
const N = PROJECTS.length;
const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);

export default function Work() {
  const secRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fillRef = useRef<HTMLDivElement>(null);

  const [dim, setDim] = useState({ cardW: 460, cardH: 600, gap: 48, range: 1200, secH: 2000, sidePad: 490 });
  const [active, setActive] = useState(0);
  const lastActive = useRef(0);

  useEffect(() => {
    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cardH = clamp(Math.round(vh * 0.6), 360, 640);
      const cardW = Math.round(cardH * 0.76);
      const gap = clamp(Math.round(vw * 0.03), 28, 60);
      const sidePad = Math.max((vw - cardW) / 2, 24);
      const trackW = N * cardW + (N - 1) * gap + sidePad * 2;
      const range = Math.max(trackW - vw, 1);
      const secH = Math.round(vh + range);
      setDim({ cardW, cardH, gap, range, secH, sidePad });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const sec = secRef.current;
      const track = trackRef.current;
      if (sec && track) {
        const vw = window.innerWidth;
        const rect = sec.getBoundingClientRect();
        const p = clamp(-rect.top / dim.range, 0, 1);
        track.style.transform = `translateX(${-p * dim.range}px)`;
        if (fillRef.current) fillRef.current.style.width = `${p * 100}%`;

        const cx = vw / 2;
        cardRefs.current.forEach((c) => {
          if (!c) return;
          const r = c.getBoundingClientRect();
          const norm = (r.left + r.width / 2 - cx) / vw;
          const ry = clamp(-norm * 26, -34, 34);
          const sc = 1 - Math.min(Math.abs(norm), 0.6) * 0.16;
          const z = -Math.abs(norm) * 130;
          const op = 1 - Math.min(Math.abs(norm), 0.75) * 0.55;
          c.style.transform = `rotateY(${ry}deg) scale(${sc}) translateZ(${z}px)`;
          c.style.opacity = `${op}`;
          c.style.zIndex = `${100 - Math.round(Math.abs(norm) * 100)}`;
        });

        const a = clamp(Math.round(p * (N - 1)), 0, N - 1);
        if (a !== lastActive.current) {
          lastActive.current = a;
          setActive(a);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [dim.range]);


  return (
    <section ref={secRef} className="work-sec" id="work" style={{ height: dim.secH }}>
      <div className="work-sticky">
        <div className="work-top">
          <div>
            <span className="work-label">Selected work</span>
            <h2 className="work-title">Work that moves brands</h2>
          </div>
          <div className="work-count">
            <span className="wc-now">{String(active + 1).padStart(2, "0")}</span>
            <span className="wc-sep">/</span>
            <span className="wc-tot">{String(N).padStart(2, "0")}</span>
          </div>
        </div>

        <div className="work-vp">
          <div
            ref={trackRef}
            className="work-track"
            style={{ paddingLeft: dim.sidePad, paddingRight: dim.sidePad, columnGap: dim.gap }}
          >
            {PROJECTS.map((p, i) => (
              <div
                key={p.img}
                ref={(el) => { cardRefs.current[i] = el; }}
                className="work-card"
                style={{ width: dim.cardW, height: dim.cardH }}
              >
                <div className="wc-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={p.name} draggable={false} loading="lazy" />
                  <span className="wc-idx">{String(i + 1).padStart(2, "0")}</span>
                  <div className="wc-meta">
                    <span className="wc-tag">{p.tag}</span>
                    <h3 className="wc-name">{p.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="work-bar"><div ref={fillRef} className="work-fill" /></div>
      </div>
    </section>
  );
}
