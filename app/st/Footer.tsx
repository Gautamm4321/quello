"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Chars from "./Chars";
import LogoSticker from "./LogoSticker";
import { NAV } from "./data";

const BALLS: { label: string; c: string; t: string; logo?: boolean }[] = [
  { label: "STRATEGY", c: "#F05A29", t: "#ffffff" },
  { label: "BRANDING", c: "#E1C6AB", t: "#3A1A0E" },
  { label: "", c: "#F05A29", t: "#ffffff", logo: true },
  { label: "CREATIVE", c: "#F6EBDF", t: "#3A1A0E" },
  { label: "DIGITAL", c: "#F05A29", t: "#ffffff" },
  { label: "CONSULTING", c: "#E1C6AB", t: "#3A1A0E" },
  { label: "DIGITAL IP", c: "#F05A29", t: "#ffffff" },
  { label: "WEB & APP", c: "#F6EBDF", t: "#3A1A0E" },
];

type Body = { x: number; y: number; vx: number; vy: number; r: number; el: HTMLElement; a: number; va: number };

/** Dark footer with a warped headline and sticker balls that drop in and can be pushed around. */
export default function Footer() {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const els = Array.from(box.querySelectorAll<HTMLElement>(".stf-ball"));
    let bodies: Body[] = [];
    let raf = 0, running = false, dropped = false, still = 0;
    const mouse = { x: -9999, y: -9999, vx: 0, vy: 0, on: false };
    let grab: Body | null = null;

    const size = () => ({ w: box.clientWidth, h: box.clientHeight });

    const drop = () => {
      const { w } = size();
      bodies = els.map((el, i) => {
        const r = el.offsetWidth / 2;
        return { x: r + ((i * 0.618 * w) % Math.max(1, w - 2 * r)), y: -r * 2 - i * r * 1.4, vx: (Math.random() - 0.5) * 4, vy: 0, r, el, a: Math.random() * 40 - 20, va: 0 };
      });
      dropped = true;
    };

    const step = () => {
      const { w, h } = size();
      const g = 0.55;
      for (const b of bodies) {
        if (b === grab) {
          const nx = mouse.x, ny = mouse.y;
          b.vx = (nx - b.x) * 0.5;
          b.vy = (ny - b.y) * 0.5;
        } else {
          b.vy += g;
        }
        if (mouse.on && b !== grab) {
          const dx = b.x - mouse.x, dy = b.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < b.r + 30 && d > 0.01) {
            b.vx += (dx / d) * 1.2 + mouse.vx * 0.25;
            b.vy += (dy / d) * 1.2 + mouse.vy * 0.25;
          }
        }
        b.vx *= 0.995;
        b.vy *= 0.995;
        b.x += b.vx;
        b.y += b.vy;
        b.va = b.vx * 0.9;
        b.a += b.va;
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.6; }
        if (b.x > w - b.r) { b.x = w - b.r; b.vx = -Math.abs(b.vx) * 0.6; }
        if (b.y > h - b.r) { b.y = h - b.r; b.vy = -Math.abs(b.vy) * 0.42; b.vx *= 0.9; if (Math.abs(b.vy) < 0.8) b.vy = 0; }
      }
      // circle collisions
      for (let k = 0; k < 3; k++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const A = bodies[i], B = bodies[j];
            const dx = B.x - A.x, dy = B.y - A.y;
            const d = Math.hypot(dx, dy), min = A.r + B.r;
            if (d > 0 && d < min) {
              const nx = dx / d, ny = dy / d, o = (min - d) / 2;
              A.x -= nx * o; A.y -= ny * o; B.x += nx * o; B.y += ny * o;
              const rv = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
              if (rv < 0) {
                const imp = -rv * 0.75;
                A.vx -= nx * imp * 0.5; A.vy -= ny * imp * 0.5;
                B.vx += nx * imp * 0.5; B.vy += ny * imp * 0.5;
              }
            }
          }
        }
      }
      let energy = 0;
      for (const b of bodies) {
        energy += Math.abs(b.vx) + Math.abs(b.vy);
        b.el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px, 0) rotate(${b.a.toFixed(1)}deg)`;
      }
      still = energy < 0.5 * bodies.length && !grab && !mouse.on ? still + 1 : 0;
    };

    const loop = () => {
      step();
      if (still > 90) { running = false; return; }
      raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      still = 0;
      if (!running && dropped) { running = true; raf = requestAnimationFrame(loop); }
    };

    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting && !dropped) { drop(); wake(); }
          if (!e.isIntersecting) { cancelAnimationFrame(raf); running = false; }
          else wake();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(box);

    const local = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e: PointerEvent) => {
      const p = local(e);
      mouse.vx = p.x - mouse.x; mouse.vy = p.y - mouse.y;
      if (Math.abs(mouse.vx) > 80) mouse.vx = 0;
      if (Math.abs(mouse.vy) > 80) mouse.vy = 0;
      mouse.x = p.x; mouse.y = p.y; mouse.on = true;
      wake();
    };
    const onLeave = () => { mouse.on = false; grab = null; mouse.x = mouse.y = -9999; };
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      grab = bodies.find((b) => Math.hypot(b.x - p.x, b.y - p.y) < b.r) || null;
      if (grab) { box.setPointerCapture(e.pointerId); e.preventDefault(); }
      mouse.x = p.x; mouse.y = p.y;
      wake();
    };
    const onUp = () => { grab = null; if (window.matchMedia("(hover: none)").matches) mouse.on = false; };
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerleave", onLeave);
    box.addEventListener("pointerdown", onDown);
    box.addEventListener("pointerup", onUp);
    box.addEventListener("pointercancel", onUp);
    const onResize = () => {
      const { w, h } = size();
      for (const b of bodies) { b.r = b.el.offsetWidth / 2; b.x = Math.min(Math.max(b.x, b.r), w - b.r); b.y = Math.min(b.y, h - b.r); }
      wake();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", onLeave);
      box.removeEventListener("pointerdown", onDown);
      box.removeEventListener("pointerup", onUp);
      box.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <footer className="stf st-paper" data-tone="dark">
      <nav className="stf-nav" aria-label="Footer">
        <ul>
          {NAV.slice(1).map(([t, h]) => (
            <li key={h}><a href={h}>{t}</a></li>
          ))}
        </ul>
      </nav>
      <div className="stf-bottom" ref={boxRef}>
        <a href="#top" className="stf-mark" aria-label="Back to top"><LogoSticker /></a>
        <Chars as="h2" className="stf-h st-arcline" text={"ELEVATE\nYOUR BRAND"} />
        {BALLS.map((b, i) => (
          <span key={i} className={`stf-ball${b.logo ? " stf-ball--logo" : ""}`} style={{ "--c": b.c, "--t": b.t } as CSSProperties} aria-hidden="true">
            {b.logo ? <LogoSticker /> : <b>{b.label}</b>}
          </span>
        ))}
        <p className="stf-legal">© 2026 Quello Marketing Solutions · 28th Road, Bandra West, Mumbai 400050 · <a href="mailto:Lovleen@quello.co">Lovleen@quello.co</a></p>
      </div>
    </footer>
  );
}
