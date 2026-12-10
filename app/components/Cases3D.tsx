"use client";

import { useEffect, useRef } from "react";

type Brand = { name: string; tag: string; img: string; color: [number, number, number]; emo: string[]; prod?: string };

const BRANDS: Brand[] = [
  { name: "Nike",        tag: "More Than Just Shoes",   img: "/assets/case-studies/nike.webp",        color: [200, 16, 46], prod: "/assets/case-elements/shoe.webp",  emo: ["\u{1F45F}", "⚡", "\u{1F3C0}"] },
  { name: "Starbucks",   tag: "Brewing Connections",    img: "/assets/case-studies/starbucks.jpg", prod: "/assets/case-elements/cup.webp",    color: [0, 112, 74],   emo: ["☕", "\u{1FAD8}", "\u{1F375}"] },
  { name: "Nykaa",       tag: "More Than Makeup",       img: "/assets/case-studies/nykaa.webp", prod: "/assets/case-elements/lipstick.webp",       color: [224, 0, 110],  emo: ["\u{1F484}", "\u{1F48B}", "✨"] },
  { name: "Red Bull",    tag: "Fueling Success",        img: "/assets/case-studies/red-bull.webp", prod: "/assets/case-elements/redbull.webp",    color: [37, 74, 150],  emo: ["\u{1F964}", "⚡", "\u{1FABD}"] },
  { name: "Tira Beauty", tag: "Beauty Beyond Skin",     img: "/assets/case-studies/tira-beauty.webp", prod: "/assets/case-elements/tube.webp", color: [240, 140, 20], emo: ["\u{1F9F4}", "✨", "\u{1F4A7}"] },
  { name: "Coca-Cola",   tag: "Quenching Thirst",       img: "/assets/case-studies/coca-cola.webp", prod: "/assets/case-elements/cola.webp",   color: [24, 20, 24],   emo: ["\u{1F964}", "\u{1F9CA}", "❄️"] },
  { name: "Saregama",    tag: "Carvaan To Mobile",      img: "/assets/case-studies/saregama.webp", prod: "/assets/case-elements/radio.webp",    color: [28, 46, 107],  emo: ["\u{1F3B5}", "\u{1F4FB}", "\u{1F3B6}"] },
  { name: "Tabasco",     tag: "Ignite Your Curiosity",  img: "/assets/case-studies/tabasco.webp", prod: "/assets/case-elements/tabasco.webp",     color: [46, 160, 70],  emo: ["\u{1F336}️", "\u{1F525}", "\u{1F345}"] },
  { name: "IKEA",        tag: "Designing Dreams",       img: "/assets/case-studies/ikea.webp", prod: "/assets/case-elements/sofa.webp",        color: [230, 74, 38],  emo: ["\u{1F6CB}️", "\u{1FA91}", "\u{1F4E6}"] },
];

const POS: [number, number][] = [[20, 30], [80, 24], [22, 73], [78, 70]];
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;

export default function Cases3D() {
  const secRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const emoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const st = useRef({ cur: 0, px: 0, py: 0, mx: 0, my: 0 });

  useEffect(() => {
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const N = BRANDS.length;
    let raf = 0;

    const show = (idx: number) => {
      const s = st.current;
      if (idx === s.cur) return;
      const prevEmo = emoRefs.current[s.cur];
      if (prevEmo) prevEmo.style.transform = "";
      s.cur = idx;
      slideRefs.current.forEach((el, i) => el && el.classList.toggle("on", i === idx));
      dotRefs.current.forEach((d, i) => d && d.classList.toggle("on", i === idx));
      if (stickyRef.current) stickyRef.current.style.backgroundColor = rgb(BRANDS[idx].color);
    };

    const onMove = (e: MouseEvent) => {
      st.current.mx = (e.clientX / window.innerWidth - 0.5) * 2;
      st.current.my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    // returns true when the section is near the viewport
    const update = () => {
      const sec = secRef.current;
      if (!sec) return false;
      const vh = window.innerHeight;
      const r = sec.getBoundingClientRect();
      if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) return false;
      const scrollable = Math.max(sec.offsetHeight - vh, 1);
      const raw = clamp(-r.top / scrollable, 0, 1) * (N - 1);
      const s = st.current;
      // switch brand only once clearly past the midpoint (no flicker at the edge)
      if (raw > s.cur + 0.55 || raw < s.cur - 0.55) show(clamp(Math.round(raw), 0, N - 1));
      return true;
    };
    const onScroll = () => { update(); };
    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      const sec = secRef.current;
      if (sec) {
        if (update()) {
          const s = st.current;
          s.px += (s.mx - s.px) * 0.08;
          s.py += (s.my - s.py) * 0.08;
          const emo = emoRefs.current[s.cur];
          if (emo) emo.style.transform = `translate3d(${s.px * 16}px, ${s.py * 12}px, 0)`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", onMove); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <section ref={secRef} className="cs2" id="work">
      <div ref={stickyRef} className="cs2-sticky" style={{ backgroundColor: rgb(BRANDS[0].color) }}>
        <h2 className="cs2-eye">Case Studies</h2>
        {BRANDS.map((b, i) => (
          <div key={b.name} ref={(el) => { slideRefs.current[i] = el; }} className={`cs2-slide${i === 0 ? " on" : ""}`}>
            <h2 className="cs2-ghost">{b.name}</h2>
            <div ref={(el) => { emoRefs.current[i] = el; }} className="cs2-emo">
              {POS.map(([x, y], k) => (
                b.prod
                  ? <img key={k} className={b.prod.includes("lipstick") ? "cs2-prod cs2-prod-sm" : "cs2-prod"} src={b.prod} alt="" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${k * 0.7}s` }} />
                  : <span key={k} className="cs2-e" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${k * 0.6}s` }}>{b.emo[k % b.emo.length]}</span>
              ))}
            </div>
            <div className="cs2-poster" style={{ backgroundImage: `url('${b.img}')` }} />
          </div>
        ))}
        <div className="cs2-dots">
          {BRANDS.map((b, i) => (<span key={b.name} ref={(el) => { dotRefs.current[i] = el; }} className={`cs2-dot${i === 0 ? " on" : ""}`} />))}
        </div>
      </div>
    </section>
  );
}
