"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    let raf = 0;
    const tick = () => {
      const hero = heroRef.current;
      const logo = logoRef.current;
      if (hero && logo) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const scrollable = Math.max(hero.offsetHeight - vh, 1);
        const p = Math.min(Math.max(window.scrollY / scrollable, 0), 1);
        const e = ease(p);
        const smallW = 170;
        const hNat = (smallW * 300) / 880;
        const bigW = Math.min(vw * 0.7, 720);
        const s0 = bigW / smallW;
        const s = s0 + (1 - s0) * e;
        const cx0 = vw / 2 - (smallW * s) / 2;
        const cy0 = vh / 2 - (hNat * s) / 2;
        const cornerX = Math.max(vw * 0.03, 22);
        const cornerY = Math.max(vh * 0.035, 20);
        const x = cx0 + (cornerX - cx0) * e;
        const y = cy0 + (cornerY - cy0) * e;
        logo.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section ref={heroRef} className="q-hero">
      <div className="q-hero-stick">
        <div className="q-hero-bg" />
        <div className="q-hero-overlay" />
        <div className="q-hero-cue"><span>scroll</span></div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={logoRef} className="q-hero-logo" src="/assets/brand/white-hd.png" alt="Quello" />
    </section>
  );
}
