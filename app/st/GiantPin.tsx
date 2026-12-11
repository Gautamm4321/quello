"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Chars from "./Chars";
import LogoSticker from "./LogoSticker";
import Arrow from "./Arrow";

type Row = { n: string; a: string; b: string; d: string; pts: string[]; img: string; tone: "flame" | "deep" | "cream" };

const ROWS: Row[] = [
  {
    n: "01", a: "TAILORED", b: "SOLUTIONS", tone: "flame",
    d: "Custom strategies built around your needs, your audience and your market. Never a template.",
    pts: ["YOUR GOALS", "YOUR AUDIENCE", "YOUR MARKET"],
    img: "/assets/journey/story.webp",
  },
  {
    n: "02", a: "EXPERT", b: "TEAM", tone: "deep",
    d: "Skilled strategists, designers and marketers with years of experience across every channel.",
    pts: ["STRATEGY", "DESIGN", "DIGITAL"],
    img: "/assets/journey/team.webp",
  },
  {
    n: "03", a: "PROVEN", b: "RESULTS", tone: "cream",
    d: "We focus on outcomes you can actually measure, and keep you in the loop at every step.",
    pts: ["CLEAR GOALS", "MEASURED", "GROWTH"],
    img: "/assets/journey/deliver.webp",
  },
];

/**
 * Why Choose Us: a pinned horizontal rail. Scrolling down slides the rail sideways;
 * each card swings in 3D as it passes the centre, with its layers moving at different depths.
 */
export default function GiantPin() {
  const secRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const numRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = secRef.current, track = trackRef.current, bar = barRef.current, num = numRef.current;
    if (!sec || !track || !bar || !num) return;
    const cards = Array.from(track.querySelectorAll<HTMLElement>(".sgh-card"));
    const intro = track.querySelector<HTMLElement>(".sgh-intro");
    const outro = track.querySelector<HTMLElement>(".sgh-outro");
    const layers = cards.map((c) => Array.from(c.querySelectorAll<HTMLElement>("[data-depth]")));
    const titles = cards.map((c) => c.querySelector<HTMLElement>(".sgh-title"));
    let total = 1, raf = 0, x = 0, lastX = 0, vel = 0, cur = -1, introLive = false, outroLive = false;
    const live = new Set<number>();

    const layout = () => {
      total = Math.max(1, track.scrollWidth - window.innerWidth);
      const slow = window.innerWidth < 744 ? 1.35 : 1.05;
      sec.style.height = `${total * slow + window.innerHeight}px`;
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight, vw = window.innerWidth;
      if (r.bottom < -50 || r.top > vh + 50) return;
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, sec.offsetHeight - vh)));
      x += (p * total - x) * 0.16;
      vel += (x - lastX - vel) * 0.2;
      lastX = x;
      track.style.transform = `translate3d(${(-x).toFixed(1)}px, 0, 0)`;
      bar.style.transform = `scaleX(${p.toFixed(4)})`;

      if (!introLive && r.top < vh * 0.6 && intro) {
        introLive = true;
        intro.querySelectorAll<HTMLElement>("[data-reveal]").forEach((e) => (e.dataset.reveal = "live"));
      }
      const skew = Math.max(-10, Math.min(10, vel * -0.12));
      let best = 0, bestD = 9;
      cards.forEach((card, i) => {
        const left = card.offsetLeft - x;
        const c = (left + card.offsetWidth / 2 - vw / 2) / vw; // 0 = centred
        const a = Math.min(Math.abs(c), 1.4);
        // per-card perspective (not a shared preserve-3d scene): renders reliably in iOS Safari inside the sticky stage
        card.style.transform = `perspective(1600px) rotateY(${(c * -16).toFixed(2)}deg) scale(${(1 - a * 0.08).toFixed(3)})`;
        for (const el of layers[i]) {
          const d = parseFloat(el.dataset.depth || "0");
          el.style.translate = `${(c * d * -22).toFixed(2)}vw 0`;
        }
        const t = titles[i];
        if (t) t.style.transform = `skewX(${skew.toFixed(2)}deg)`;
        if (Math.abs(c) < bestD) { bestD = Math.abs(c); best = i; }
        if (!live.has(i) && Math.abs(c) < 0.75) {
          live.add(i);
          card.querySelectorAll<HTMLElement>("[data-reveal]").forEach((e) => (e.dataset.reveal = "live"));
          card.classList.add("in");
        }
      });
      if (outro && !outroLive && outro.offsetLeft - x < vw * 0.8) {
        outroLive = true;
        outro.classList.add("in");
      }
      if (best !== cur) {
        cur = best;
        num.textContent = ROWS[best].n;
      }
    };

    layout();
    let lw = window.innerWidth, lh = window.innerHeight;
    const onResize = () => {
      if (window.innerWidth === lw && Math.abs(window.innerHeight - lh) < 140) return;
      lw = window.innerWidth;
      lh = window.innerHeight;
      layout();
    };
    window.addEventListener("resize", onResize);
    (document as Document & { fonts?: FontFaceSet }).fonts?.ready.then(layout);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="sgh" id="why" ref={secRef} data-reveal-manual="" data-tone="light">
      <span className="sgh-brow" aria-hidden="true" />
      <div className="sgh-stage st-paper">
        <div className="sgh-track" ref={trackRef}>
          <div className="sgh-intro">
            <span className="st-chip sgh-chip">WHY CHOOSE US</span>
            <Chars as="h2" className="sgh-h2" text={"BUILT TO TAKE\nYOUR BRAND TO\nTHE NEXT LEVEL."} />
            <p className="sgh-lead">Three reasons brands pick Quello. <b>Keep scrolling →</b></p>
          </div>

          {ROWS.map((r, i) => (
            <article key={r.n} className={`sgh-card sgh-card--${r.tone}`} style={{ "--i": i } as CSSProperties}>
              <span className="sgh-num" data-depth="-0.35" aria-hidden="true">{r.n}</span>
              <div className="sgh-txt" data-depth="0.12">
                <span className="sgh-kicker">REASON {r.n} / 03</span>
                <h3 className="sgh-title" aria-label={`${r.a} ${r.b}`}>
                  <Chars text={`${r.a}\n${r.b}`} />
                </h3>
                <p className="sgh-desc">{r.d}</p>
                <ul className="sgh-pts">
                  {r.pts.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <figure className="sgh-media" data-depth="0.22">
                <img src={r.img} alt="" loading="lazy" />
              </figure>
            </article>
          ))}

          <div className="sgh-outro">
            <span className="sgh-outro-k">THAT&apos;S THE</span>
            <LogoSticker className="sgh-outro-logo" />
            <span className="sgh-outro-k">WAY.</span>
            <a href="#contact" className="st-btn">LET&apos;S TALK <i><Arrow dir="up-right" /></i></a>
          </div>
        </div>

        <div className="sgh-hud" aria-hidden="true">
          <span className="sgh-count"><b ref={numRef}>01</b> / 03</span>
          <span className="sgh-bar"><i ref={barRef} /></span>
          <span className="sgh-hint">SCROLL</span>
        </div>
      </div>
    </section>
  );
}
