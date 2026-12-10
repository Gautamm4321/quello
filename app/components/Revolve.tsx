"use client";

import { useEffect, useRef } from "react";

const IMGS = [
  "/assets/case-studies/nike.webp",
  "/assets/case-studies/coca-cola.webp",
  "/assets/case-studies/red-bull.webp",
  "/assets/case-studies/starbucks.jpg",
  "/assets/case-studies/tabasco.webp",
  "/assets/case-studies/nykaa.webp",
  "/assets/case-studies/saregama.webp",
  "/assets/case-studies/tira-beauty.webp",
];
const N = IMGS.length;

export default function Revolve() {
  const secRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const items = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    let raf = 0;
    let lastY = -1;
    let base = 0;
    const tick = () => {
      const stage = stageRef.current;
      // orbit only runs while the hero is on screen (saves work on phones)
      const heroOn = secRef.current ? secRef.current.getBoundingClientRect().bottom > 0 : true;
      if (stage && heroOn) {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        const cx = w / 2;
        const cy = h * 0.22;                 // orbit centre ≈ eye level
        const mob = w < 640;                 // phones: keep the same wide, flat ellipse as desktop
        const RX = mob ? w * 0.38 : Math.min(w * 0.30, 360);  // horizontal radius
        const RY = mob ? RX * 0.46 : h * 0.17;                 // vertical radius (tilted ellipse)
        base += 0.0055;
        for (let i = 0; i < N; i++) {
          const el = items.current[i];
          if (!el) continue;
          const a = base + (i * 2 * Math.PI) / N;
          const x = cx + RX * Math.sin(a);
          const y = cy - RY * Math.cos(a);
          const f = -Math.cos(a);            // -1 = back(top), +1 = front(bottom)
          const t = (f + 1) / 2;             // 0..1
          const sc = 0.55 + 0.45 * t;
          el.style.transform = `translate(-50%,-50%) translate(${x}px, ${y}px) scale(${sc})`;
          el.style.opacity = String(0.4 + 0.6 * t);
          el.style.zIndex = f >= 0 ? String(10 + Math.round(f * 10)) : String(1 + Math.round((f + 1) * 3));
        }
      }
      // logo intro: big & centred -> shrinks to the top-left corner on scroll
      const sec = secRef.current, logo = logoRef.current;
      if (sec && logo) {
        const vw = window.innerWidth, vh = window.innerHeight;
        const scrollable = Math.max(sec.offsetHeight - vh, 1);
        const pr = Math.min(Math.max(window.scrollY / scrollable, 0), 1);
        const e = pr < 0.5 ? 2 * pr * pr : 1 - Math.pow(-2 * pr + 2, 2) / 2;
        const smallW = logo.offsetWidth || 170; // 170 desktop, smaller on phones (css)
        const hNat = (smallW * 300) / 880;
        const bigW = Math.min(vw * 0.7, 720);
        const s0 = bigW / smallW;
        const sc = s0 + (1 - s0) * e;
        const cx0 = vw / 2 - (smallW * sc) / 2;
        const cy0 = vh / 2 - (hNat * sc) / 2;
        const cornerX = Math.max(vw * 0.03, 22);
        const cornerY = Math.max(vh * 0.035, 20);
        const x = cx0 + (cornerX - cx0) * e;
        const y = cy0 + (cornerY - cy0) * e;
        logo.style.transform = `translate(${x}px, ${y}px) scale(${sc})`;
        if (window.scrollY !== lastY) {
          lastY = window.scrollY;
          let light = false, foot = false;
          if (pr > 0.98) {
            const under = document.elementFromPoint(x + (smallW * sc) / 2, y + (hNat * sc) / 2) as HTMLElement | null;
            light = !!under?.closest?.(".q-sv, .q-foot");
            // hide only while the footer's own logo would sit on top of this one
            const fl = document.querySelector(".q-foot-logo");
            if (fl) {
              const fr = fl.getBoundingClientRect();
              const lw = smallW * sc, lh = hNat * sc;
              foot = fr.bottom > y + 4 && fr.top < y + lh - 4 && fr.right > x && fr.left < x + lw;
            }
          }
          logo.classList.toggle("dark", light);
          logo.classList.toggle("hide", foot);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
    <section ref={secRef} className="q-rev-hero">
      <div className="q-rev-sticky">
        <div className="q-side q-left">
          <span className="q-eyebrow">Strategy &amp; Branding</span>
          <p>
            We craft brand strategy, positioning and identity that cut through a
            crowded market — from naming and logo design to complete brand
            guidelines that keep every touchpoint consistent, sharp and unmistakable.
          </p>
        </div>
        <div className="q-side q-right">
          <span className="q-eyebrow">Creative &amp; Digital</span>
          <p>
            Design, content, websites and performance marketing, all under one
            roof — creative that looks sharp paired with campaigns tuned to convert,
            so every rupee you invest works measurably harder for your brand.
          </p>
        </div>

        <div ref={stageRef} className="q-orbit-stage">
          <div className="q-orbit-path" />
          <div className="q-orbit-glow" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="q-boy" src="/assets/misc/boy-vr.png" alt="Quello" />
          {IMGS.map((src, i) => (
            <div key={src + i} ref={(el) => { items.current[i] = el; }} className="q-orbit-item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" draggable={false} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      <div className="q-rev-cue"><span>scroll</span></div>
    </section>
    {/* logo lives outside the hero so it stays on top of every section */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img ref={logoRef} className="q-rev-logo" src="/assets/brand/white-hd.png" alt="Quello" />
    </>
  );
}
