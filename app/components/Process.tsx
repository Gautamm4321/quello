"use client";

import { useEffect, useRef } from "react";

type Step = { no: string; title: string; tag: string; text: string };
const STEPS: Step[] = [
  { no: "01", title: "Ideate", tag: "Strategy & Big Ideas", text: "We dive deep into your brand, market and audience to shape a sharp, data-backed concept worth building." },
  { no: "02", title: "Execute", tag: "Design & Build", text: "We turn the idea into reality — design, content, development and campaigns, crafted with precision." },
  { no: "03", title: "Deliver", tag: "Launch & Grow", text: "We ship, measure every metric and keep optimizing so your results compound long after launch." },
];
const PCOUNT = 2000;

/* symbol silhouettes drawn on an offscreen canvas, then sampled into points */
function drawBulb(x: CanvasRenderingContext2D, S: number) {
  x.beginPath(); x.arc(S / 2, S * 0.4, S * 0.25, 0, 7); x.fill();
  x.beginPath(); x.moveTo(S * 0.4, S * 0.58); x.lineTo(S * 0.6, S * 0.58); x.lineTo(S * 0.57, S * 0.72); x.lineTo(S * 0.43, S * 0.72); x.closePath(); x.fill();
  x.fillRect(S * 0.43, S * 0.73, S * 0.14, S * 0.05);
  x.fillRect(S * 0.45, S * 0.8, S * 0.1, S * 0.045);
}
function drawGear(x: CanvasRenderingContext2D, S: number) {
  x.save(); x.translate(S / 2, S / 2);
  for (let k = 0; k < 10; k++) { x.rotate((Math.PI * 2) / 10); x.fillRect(-S * 0.05, -S * 0.43, S * 0.1, S * 0.15); }
  x.restore();
  x.beginPath(); x.arc(S / 2, S / 2, S * 0.3, 0, 7); x.fill();
  x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(S / 2, S / 2, S * 0.12, 0, 7); x.fill(); x.globalCompositeOperation = "source-over";
}
function drawRocket(x: CanvasRenderingContext2D, S: number) {
  const cx = S / 2;
  // body + nose (rounded capsule)
  x.beginPath();
  x.moveTo(cx, S * 0.1);
  x.bezierCurveTo(cx + S * 0.15, S * 0.2, cx + S * 0.15, S * 0.44, cx + S * 0.15, S * 0.6);
  x.lineTo(cx + S * 0.15, S * 0.66);
  x.lineTo(cx - S * 0.15, S * 0.66);
  x.lineTo(cx - S * 0.15, S * 0.6);
  x.bezierCurveTo(cx - S * 0.15, S * 0.44, cx - S * 0.15, S * 0.2, cx, S * 0.1);
  x.closePath(); x.fill();
  // fins
  x.beginPath(); x.moveTo(cx - S * 0.15, S * 0.5); x.lineTo(cx - S * 0.3, S * 0.73); x.lineTo(cx - S * 0.15, S * 0.67); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(cx + S * 0.15, S * 0.5); x.lineTo(cx + S * 0.3, S * 0.73); x.lineTo(cx + S * 0.15, S * 0.67); x.closePath(); x.fill();
  // nozzle
  x.fillRect(cx - S * 0.075, S * 0.66, S * 0.15, S * 0.05);
  // flame
  x.beginPath(); x.moveTo(cx - S * 0.065, S * 0.71); x.quadraticCurveTo(cx, S * 0.92, cx + S * 0.065, S * 0.71); x.closePath(); x.fill();
  // window hole
  x.globalCompositeOperation = "destination-out";
  x.beginPath(); x.arc(cx, S * 0.33, S * 0.062, 0, 7); x.fill();
  x.globalCompositeOperation = "source-over";
}
function sample(draw: (x: CanvasRenderingContext2D, S: number) => void, scale: number) {
  const S = 220;
  const c = document.createElement("canvas"); c.width = S; c.height = S;
  const x = c.getContext("2d")!; x.fillStyle = "#fff"; draw(x, S);
  const d = x.getImageData(0, 0, S, S).data; const pts: Array<[number, number]> = [];
  for (let y = 0; y < S; y += 1) for (let xx = 0; xx < S; xx += 1) {
    if (d[(y * S + xx) * 4 + 3] > 128) pts.push([(xx - S / 2) * scale, (y - S / 2) * scale]);
  }
  for (let i = pts.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0;[pts[i], pts[j]] = [pts[j], pts[i]]; }
  const out: Array<[number, number]> = [];
  for (let i = 0; i < PCOUNT; i++) out.push(pts[i % pts.length]);
  return out;
}

export default function Process() {
  const secRef = useRef<HTMLElement>(null);
  const canRef = useRef<HTMLCanvasElement>(null);
  const texts = useRef<Array<HTMLDivElement | null>>([]);
  const dots = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const smooth = (t: number) => t * t * (3 - 2 * t);
    const shapes = [sample(drawBulb, 2.6), sample(drawGear, 2.45), sample(drawRocket, 2.7)];
    const parts = Array.from({ length: PCOUNT }, () => { const r = Math.random(); return { rx: Math.random() - 0.5, ry: Math.random(), sp: 0.7 + Math.random() * 0.6, col: r < 0.5 ? 0 : r < 0.76 ? 1 : 2 }; });

    // brand-coloured glow sprites: white, volt lime, elite blue
    const makeSprite = (core: string, mid: string) => {
      const c = document.createElement("canvas"); c.width = c.height = 24;
      const g2 = c.getContext("2d")!; const gr = g2.createRadialGradient(12, 12, 0, 12, 12, 12);
      gr.addColorStop(0, core); gr.addColorStop(0.45, mid); gr.addColorStop(1, "rgba(255,255,255,0)");
      g2.fillStyle = gr; g2.beginPath(); g2.arc(12, 12, 12, 0, 7); g2.fill();
      return c;
    };
    const sprites = [
      makeSprite("rgba(255,255,255,1)", "rgba(230,238,255,0.6)"),
      makeSprite("rgba(226,255,122,1)", "rgba(209,255,66,0.55)"),
      makeSprite("rgba(140,185,255,1)", "rgba(2,81,176,0.5)"),
    ];

    const can = canRef.current!; const ctx = can.getContext("2d")!;
    let w = 0, h = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = can.clientWidth; h = can.clientHeight;
      can.width = Math.round(w * dpr); can.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize(); window.addEventListener("resize", resize);

    const phaseFromP = (p: number) => {
      const seg: Array<[number, number, number, number]> = [
        [0, 0.14, 0, 0], [0.14, 0.4, 0, 1], [0.4, 0.6, 1, 1], [0.6, 0.86, 1, 2], [0.86, 1.01, 2, 2],
      ];
      for (const [a, b, va, vb] of seg) if (p >= a && p < b) return va + (vb - va) * ((p - a) / (b - a));
      return 2;
    };
    const symX = (i: number) => (i % 2 === 0 ? 0.70 : 0.30) * w;

    let raf = 0;
    const tick = () => {
      const sec = secRef.current;
      if (sec && w > 0) {
        const rect = sec.getBoundingClientRect();
        const scrollable = Math.max(sec.offsetHeight - window.innerHeight, 1);
        const p = clamp(-rect.top / scrollable, 0, 1);
        const phase = phaseFromP(p);
        const s = Math.min(Math.floor(phase), 1);
        const t = clamp(phase - s, 0, 1);
        const e = smooth(t);
        const sc = Math.sin(t * Math.PI);
        const cy = h * 0.55;
        const ax0 = symX(s), bx0 = symX(s + 1);

        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";
        const size = Math.max(6, Math.min(w, h) * 0.013);
        for (let i = 0; i < PCOUNT; i++) {
          const A = shapes[s][i], B = shapes[s + 1][i], pr = parts[i];
          const ax = ax0 + A[0], ay = cy + A[1];
          const bx = bx0 + B[0], by = cy + B[1];
          const x = ax + (bx - ax) * e + pr.rx * sc * w * 0.24 * pr.sp;
          const y = ay + (by - ay) * e + sc * (40 + pr.ry * h * 0.3) * pr.sp; // flow downward while scattered
          ctx.globalAlpha = 0.55 + 0.45 * (1 - sc);
          ctx.drawImage(sprites[pr.col], x - size / 2, y - size / 2, size, size);
        }
        ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";

        let active = 0, best = 9;
        for (let i = 0; i < STEPS.length; i++) {
          const op = clamp(1 - Math.abs(phase - i) / 0.5, 0, 1);
          const el = texts.current[i];
          if (el) { el.style.opacity = String(op); el.style.transform = `translateY(calc(-50% + ${(1 - op) * 22}px))`; }
          const dd = Math.abs(phase - i); if (dd < best) { best = dd; active = i; }
        }
        for (let i = 0; i < STEPS.length; i++) { const d = dots.current[i]; if (d) d.className = "q-part-dot" + (i === active ? " on" : ""); }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section ref={secRef} className="q-part" id="process">
      <div className="q-part-sticky">
        <div className="q-part-head">
          <h2 className="q-part-title">Our Process</h2>
        </div>

        <canvas ref={canRef} className="q-part-canvas" />

        {STEPS.map((s, i) => (
          <div
            key={s.no}
            ref={(el) => { texts.current[i] = el; }}
            className={`q-part-text ${i % 2 === 0 ? "left" : "right"}`}
          >
            <span className="q-part-no">{s.no}</span>
            <span className="q-part-tag">{s.tag}</span>
            <h3 className="q-part-name">{s.title}</h3>
            <p className="q-part-desc">{s.text}</p>
          </div>
        ))}

        <div className="q-part-dots">
          {STEPS.map((s, i) => (<span key={s.no} ref={(el) => { dots.current[i] = el; }} className="q-part-dot" />))}
        </div>
      </div>
    </section>
  );
}
