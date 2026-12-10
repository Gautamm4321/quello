"use client";

import { useEffect, useRef } from "react";

type Step = {
  no: string; title: string; desc: string; tag: string;
  fx: number; fy: number; side: "r" | "l";
};

// nodes alternate right → left → right → left → right (matches the sketch flow)
const STEPS: Step[] = [
  { no: "01", title: "Our Story",  desc: "Where it started — a small team obsessed with brands that refuse to blend in.", tag: "The Origin", fx: 0.72, fy: 0.16, side: "l" },
  { no: "02", title: "Who We Are", desc: "Strategists, designers and makers who live for bold, unmistakable ideas.", tag: "The Team", fx: 0.12, fy: 0.36, side: "r" },
  { no: "03", title: "Connect",    desc: "We get under the skin of your brand — the goals, the audience, the spark that ties it all together.", tag: "", fx: 0.72, fy: 0.56, side: "l" },
  { no: "04", title: "Execution",  desc: "Strategy becomes craft. Every pixel, word and asset built by hand, on brand.", tag: "", fx: 0.14, fy: 0.76, side: "r" },
  { no: "05", title: "Deliver",    desc: "Launched, measured and handed over — your brand, out loud in the world.", tag: "", fx: 0.74, fy: 0.93, side: "l" },
];

// start (just under "Journey"), 5 nodes, short tail — one continuous rail
const WP: [number, number][] = [
  [0.18, 0.055],
  [0.72, 0.16],
  [0.12, 0.36],
  [0.72, 0.56],
  [0.14, 0.76],
  [0.74, 0.93],
];
const NODE_WP = [1, 2, 3, 4, 5];
const TRACK_MULT = 2.0;

function spline(pts: [number, number][]): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || pts[i + 1];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x} ${c1y} ${c2x} ${c2y} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

export default function Journey() {
  const secRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const baseRef = useRef<SVGPathElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dataRef = useRef<{ total: number; frac: number[]; trackH: number }>({ total: 1, frac: [], trackH: 0 });
  const curRef = useRef(0);

  useEffect(() => {
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const easeIO = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    const build = () => {
      const sec = secRef.current, svg = svgRef.current, track = trackRef.current;
      const base = baseRef.current, line = lineRef.current;
      if (!sec || !svg || !track || !base || !line) return;
      const W = sec.clientWidth;
      const vh = window.innerHeight;
      const H = vh * TRACK_MULT;
      track.style.height = `${H}px`;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const pxPts = WP.map(([fx, fy]) => [fx * W, fy * H] as [number, number]);
      const d = spline(pxPts);
      base.setAttribute("d", d);
      line.setAttribute("d", d);
      const total = line.getTotalLength();
      line.style.strokeDasharray = `${total}`;
      line.style.strokeDashoffset = `${total}`;
      const N = 800;
      const samples: { x: number; y: number; len: number }[] = [];
      for (let i = 0; i <= N; i++) {
        const len = (i / N) * total;
        const pt = line.getPointAtLength(len);
        samples.push({ x: pt.x, y: pt.y, len });
      }
      const frac = NODE_WP.map((wi) => {
        const [nx, ny] = pxPts[wi];
        let best = 0, bd = Infinity;
        for (const s of samples) {
          const dd = (s.x - nx) ** 2 + (s.y - ny) ** 2;
          if (dd < bd) { bd = dd; best = s.len; }
        }
        return best / total;
      });
      dataRef.current = { total, frac, trackH: H };
    };

    let raf = 0;
    const tick = () => {
      const sec = secRef.current, track = trackRef.current, line = lineRef.current, head = headRef.current;
      if (sec && track && line) {
        const vh = window.innerHeight;
        const { total, frac, trackH } = dataRef.current;
        const scrollable = Math.max(sec.offsetHeight - vh, 1);
        const p = clamp(-sec.getBoundingClientRect().top / scrollable, 0, 1);
        track.style.transform = `translateY(${-(trackH - vh) * p}px)`;
        const target = easeIO(clamp(p * 1.03, 0, 1));
        curRef.current += (target - curRef.current) * 0.16;
        const drawn = curRef.current;
        line.style.strokeDashoffset = `${total * (1 - drawn)}`;
        if (head) {
          const pt = line.getPointAtLength(total * clamp(drawn, 0, 1));
          head.style.transform = `translate(${pt.x}px, ${pt.y}px) translate(-50%,-50%)`;
          head.style.opacity = drawn > 0.012 && drawn < 0.985 ? "1" : "0";
        }
        for (let i = 0; i < frac.length; i++) {
          const el = stepRefs.current[i];
          if (!el) continue;
          const on = drawn >= frac[i] - 0.01;
          if (on !== el.classList.contains("on")) el.classList.toggle("on", on);
        }
      }
      raf = requestAnimationFrame(tick);
    };

    build();
    raf = requestAnimationFrame(tick);
    let rz = 0;
    const onResize = () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(build); };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); cancelAnimationFrame(rz); window.removeEventListener("resize", onResize); };
  }, []);

  return (
    <section ref={secRef} className="q-weg" id="journey">
      <div className="q-weg-sticky">
        <div className="q-weg-headc">
          <h2 className="q-weg-h">Journey<span className="q-weg-dot2">.</span></h2>
        </div>
        <div ref={trackRef} className="q-weg-track">
          <svg ref={svgRef} className="q-weg-svg" preserveAspectRatio="xMidYMid meet" fill="none">
            <path ref={baseRef} className="q-weg-base" />
            <path ref={lineRef} className="q-weg-line" />
          </svg>
          <div ref={headRef} className="q-weg-headdot" />
          {STEPS.map((s, i) => (
            <div
              key={s.no}
              ref={(el) => { stepRefs.current[i] = el; }}
              className="q-weg-step"
              style={{ left: `${s.fx * 100}%`, top: `${s.fy * 100}%` }}
            >
              <span className="q-weg-ndot" />
              <div className={`q-weg-content ${s.side}`}>
                <span className="q-weg-no">{s.no}</span>
                <h3 className="q-weg-title">{s.title}</h3>
                <p className="q-weg-desc">{s.desc}</p>
                {s.tag && <span className="q-weg-tag">{s.tag}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
