"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import Chars from "./Chars";
import LogoSticker from "./LogoSticker";
import Arrow from "./Arrow";

const EDGES = 40;

function CoinFace() {
  return (
    <div className="sc-face-in">
      <svg className="sc-ring-text" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id="scCircle" d="M100,100 m-77,0 a77,77 0 1,1 154,0 a77,77 0 1,1 -154,0" />
        </defs>
        <text>
          <textPath href="#scCircle" startOffset="0">
            FASTER IDEATION ✦ FASTER EXECUTION ✦ FASTER RESULTS ✦
          </textPath>
        </text>
      </svg>
      <div className="sc-label">
        <LogoSticker className="sc-logo" />
        <span className="sc-label-name">MARKETING &amp; BRANDING</span>
      </div>
      <span className="sc-gloss" />
    </div>
  );
}

/** a glossy CSS-3D medallion with real thickness */
function Coin({ bodyRef }: { bodyRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div className="sc-coin">
      <div className="sc-body" ref={bodyRef}>
        {Array.from({ length: EDGES }).map((_, i) => (
          <i key={i} className="sc-edge" style={{ "--a": `${(i * 360) / EDGES}deg` } as CSSProperties} />
        ))}
        <div className="sc-face sc-back"><CoinFace /></div>
        <div className="sc-face sc-front"><CoinFace /></div>
      </div>
    </div>
  );
}

const ORBS = [
  { c: "o", x: 8, y: 30, s: 7, f: 0.6 },
  { c: "b", x: 86, y: 18, s: 9.5, f: 1 },
  { c: "w", x: 78, y: 62, s: 4.2, f: 1.6 },
  { c: "b", x: 15, y: 74, s: 3.4, f: 1.9 },
  { c: "o", x: 93, y: 82, s: 5, f: 1.2 },
  { c: "w", x: 30, y: 12, s: 2.6, f: 2.2 },
];

const PICK = ["STRATEGY", "BRANDING", "CREATIVE", "DIGITAL MARKETING", "WEBSITE & APP"];

/** "What do you need?" card: tick services, then send a ready-made brief by email. */
function ServicePicker() {
  const [sel, setSel] = useState<string[]>(["STRATEGY"]);
  const toggle = (o: string) => setSel((cur) => (cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o]));
  const list = PICK.filter((o) => sel.includes(o)).map((o) => o.charAt(0) + o.slice(1).toLowerCase());
  const href = `mailto:Lovleen@quello.co?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(
    `Hi Quello,\n\nI'd like help with: ${list.join(", ") || "(not sure yet)"}.\n\nThanks!`
  )}`;
  return (
    <div className="pk">
      <span className="pk-step">STEP 01 · PICK YOUR MIX</span>
      <h3>WHAT DO YOU NEED?</h3>
      <ul className="pk-list">
        {PICK.map((o) => {
          const on = sel.includes(o);
          return (
            <li key={o}>
              <button type="button" role="checkbox" aria-checked={on} className={on ? "on" : ""} onClick={() => toggle(o)}>
                <span className="pk-box" aria-hidden="true">
                  <svg viewBox="0 0 16 16"><path d="M3.5 8.5 L6.8 11.5 L12.5 4.8" /></svg>
                </span>
                {o}
              </button>
            </li>
          );
        })}
      </ul>
      <a className="pk-send" href={href}>
        SEND BRIEF <b>{sel.length}</b> <i><Arrow /></i>
      </a>
    </div>
  );
}

export default function Hero() {
  const secRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const coinRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = secRef.current, track = trackRef.current, coin = coinRef.current, title = titleRef.current;
    if (!sec || !track || !coin || !title) return;
    const items = Array.from(sec.querySelectorAll<HTMLElement>("[data-speed]"));
    const orbs = Array.from(sec.querySelectorAll<HTMLElement>(".sth-orb"));
    const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const ease = (t: number) => t * t * (3 - 2 * t);
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let raf = 0;
    const t0 = performance.now();
    const m = { x: 0, y: 0, sx: 0, sy: 0 };

    const onMove = (e: PointerEvent) => {
      m.x = e.clientX / window.innerWidth - 0.5;
      m.y = e.clientY / window.innerHeight - 0.5;
    };
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const r = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -50 || r.top > vh + 50) return;
      const t = (performance.now() - t0) / 1000;
      m.sx += (m.x - m.sx) * 0.08;
      m.sy += (m.y - m.sy) * 0.08;

      // title: 3D tilt toward the pointer (or a slow sway on touch screens)
      const tx = fine ? m.sy * -14 : Math.sin(t * 0.7) * 4;
      const ty = fine ? m.sx * 18 : Math.cos(t * 0.6) * 5;
      title.style.transform = `perspective(1100px) rotateX(${tx.toFixed(2)}deg) rotateY(${ty.toFixed(2)}deg)`;

      // glossy orbs drift with the pointer, scroll and time
      const sy = window.scrollY;
      orbs.forEach((o, i) => {
        const f = parseFloat(o.dataset.f || "1");
        const bob = Math.sin(t * (0.8 + i * 0.13) + i) * 10;
        o.style.transform = `translate3d(${(m.sx * 60 * f).toFixed(1)}px, ${(m.sy * 50 * f - sy * 0.25 * f + bob).toFixed(1)}px, 0)`;
      });

      // medallion: rotation driven by progress through its track + idle wobble
      const tr = track.getBoundingClientRect();
      const ch = coin.offsetHeight;
      const span = Math.max(1, tr.height - ch);
      const sticky = tr.height - ch > 60;
      const p = sticky
        ? clamp((vh * 0.09 - tr.top) / span)
        : clamp((vh * 0.45 - (tr.top + ch * 0.5)) / (vh * 0.7));
      const rx = p < 0.35 ? 12 + 64 * ease(p / 0.35) : p > 0.72 ? 76 - 62 * ease((p - 0.72) / 0.28) : 76;
      const rz = -14 + p * 420 + t * 22; // keeps revolving on its own, faster turn while scrolling
      const ry = Math.sin(t * 1.1) * 7 + Math.sin(p * Math.PI * 2) * 16 + m.sx * 20;
      coin.style.transform = `rotateX(${(rx + m.sy * -12).toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;

      // collage cards: parallax + a 3D swing as they pass through the screen
      for (const el of items) {
        const s = parseFloat(el.dataset.speed || "0");
        const b = el.getBoundingClientRect();
        const c = b.top + b.height / 2 - vh / 2;
        const sw = clamp(c / vh, -1, 1);
        el.style.transform = `translate3d(0, ${(-c * s).toFixed(1)}px, 0) perspective(900px) rotateX(${(sw * -14).toFixed(2)}deg) rotateY(${(sw * 10 * (el.dataset.side === "r" ? -1 : 1)).toFixed(2)}deg)`;
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="sth" id="top" ref={secRef}>
      <div className="sth-top st-arc st-paper" data-tone="light">
        <div className="sth-title" ref={titleRef}>
          <span className="st-chip sth-eyebrow">MARKETING &amp; BRANDING AGENCY · MUMBAI</span>
          <h1 className="sth-h1">
            <Chars text={"ELEVATE\nYOUR BRAND"} delay={200} />
          </h1>
          <p className="sth-sub">Faster ideation. Faster execution. Faster results.</p>
          <a href="#contact" className="st-btn">LET&apos;S TALK <i><Arrow dir="up-right" /></i></a>
        </div>
        <p className="sth-hint st-hand">scroll down, it gets fun ↓</p>
      </div>

      <div className="sth-track" ref={trackRef}>
        <div className="sth-sticky">
          <Coin bodyRef={coinRef} />
        </div>
      </div>

      <div className="sth-dark st-paper" data-tone="dark">
        <div className="sth-item sth-note" data-speed="0.08">
          <ServicePicker />
        </div>

        <div className="sth-item sth-glass" data-speed="0.03" data-side="r">
          <span className="st-chip sth-glass-chip">WHO WE ARE</span>
          <Chars
            as="h2"
            className="sth-glass-text"
            text={"INNOVATIVE STRATEGIES, CREATIVE EXECUTION, TAILORED SOLUTIONS. WE TAKE YOUR BRAND TO NEW HEIGHTS."}
            jitter={900}
          />
        </div>

        <div className="sth-item sth-scribble" data-speed="-0.05">
          <p className="st-hand">a full-service marketing agency, built around you.</p>
          <svg viewBox="0 0 220 120" aria-hidden="true">
            <path d="M6 112 C 60 70, 120 50, 214 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M196 4 L214 8 L204 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <figure className="sth-item sth-post" data-speed="0.1">
          <img src="/assets/about/we-are.webp" alt="The Quello team at work" loading="lazy" />
        </figure>

        <figure className="sth-item sth-shot" data-speed="-0.06" data-side="r">
          <img src="/assets/journey/execution.webp" alt="Creative review at Quello" loading="lazy" />
        </figure>

        <figure className="sth-item sth-pola" data-speed="0.06" data-side="r">
          <img src="/assets/misc/founder.png" alt="Quello's founder" loading="lazy" />
          <figcaption className="st-hand">meet our founder ✦ esteemed brands, endless ideas</figcaption>
        </figure>
      </div>
    </section>
  );
}
