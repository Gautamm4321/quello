"use client";

import { useEffect, useRef } from "react";

type S = { no: string; title: string; kicker: string; desc: string; img: string; points: string[] };
const STEPS: S[] = [
  { no: "01", title: "Our Story",  kicker: "The Origin", desc: "Where it started — a small team obsessed with brands that refuse to blend in.", img: "/assets/journey/story.webp", points: ["Born in Mumbai, 2018", "Independent & bold at heart", "100+ brands shaped since"] },
  { no: "02", title: "Who We Are", kicker: "The Team",   desc: "Strategists, designers and makers who live for bold, unmistakable ideas.", img: "/assets/journey/team.webp", points: ["Strategists & storytellers", "Designers & developers", "Media & growth experts"] },
  { no: "03", title: "Connect",    kicker: "Discover",   desc: "We get under the skin of your brand — goals, audience, the spark that ties it together.", img: "/assets/journey/connect.webp", points: ["Brand & market audit", "Deep audience research", "Goals & positioning locked"] },
  { no: "04", title: "Execution",  kicker: "Build",      desc: "Strategy becomes craft. Every pixel, word and asset built by hand, on brand.", img: "/assets/journey/execution.webp", points: ["Identity & creative design", "Websites, apps & content", "Campaigns & brand assets"] },
  { no: "05", title: "Deliver",    kicker: "Launch",     desc: "Launched, measured and handed over — your brand, out loud in the world.", img: "/assets/journey/deliver.webp", points: ["Launch & rollout", "Live performance tracking", "Reporting & full handover"] },
];

export default function Steps3D() {
  const secRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const faceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const st = useRef({ active: 0, tx: 0, ty: 0, mx: 0, my: 0 });

  useEffect(() => {
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const N = STEPS.length;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const s2 = stageRef.current; if (!s2) return;
      const r = s2.getBoundingClientRect();
      st.current.mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      st.current.my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      const sec = secRef.current, scene = sceneRef.current;
      const rr = sec ? sec.getBoundingClientRect() : null;
      if (sec && scene && rr && rr.bottom > -window.innerHeight * 0.5 && rr.top < window.innerHeight * 1.5) {
        const vh = window.innerHeight;
        const scrollable = Math.max(sec.offsetHeight - vh, 1);
        const p = clamp(-rr.top / scrollable, 0, 1);
        const s = st.current;
        s.active += (p * (N - 1) - s.active) * 0.11;
        s.ty += (s.mx * 5 - s.ty) * 0.06;
        s.tx += (-s.my * 3 - s.tx) * 0.06;
        scene.style.transform = `rotateX(${s.tx}deg) rotateY(${s.ty}deg)`;
        const sp = clamp(window.innerWidth * 0.3, 260, 620);
        for (let i = 0; i < N; i++) {
          const el = faceRefs.current[i]; if (!el) continue;
          const o = i - s.active;
          const ao = Math.abs(o);
          const tx = o * sp;
          const tz = -ao * 230;
          const ry = clamp(o, -1.6, 1.6) * -46;
          const sc = 1 - Math.min(ao, 2) * 0.12;
          const op = clamp(1.2 - ao * 0.52, 0, 1);
          el.style.transform = `translate(-50%,-50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${sc})`;
          el.style.opacity = String(op);
          el.style.zIndex = String(Math.round(100 - ao * 10));
          const front = ao < 0.45;
          if (front !== el.classList.contains("front")) el.classList.toggle("front", front);
        }
        const idx = clamp(Math.round(s.active), 0, N - 1);
        for (let i = 0; i < N; i++) { const d = dotRefs.current[i]; if (d) d.classList.toggle("on", i === idx); }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", onMove); };
  }, []);

  return (
    <section ref={secRef} className="q3d" id="journey">
      <div ref={stageRef} className="q3d-stage">
        <span className="q3d-kick">THE QUELLO JOURNEY</span>
        <div ref={sceneRef} className="q3d-scene">
          {STEPS.map((s, i) => (
            <div key={s.no} ref={(el) => { faceRefs.current[i] = el; }} className="q3d-face">
              <div className="q3d-thumb" style={{ backgroundImage: `url('${s.img}')` }} />
              <span className="q3d-no">{s.no}</span>
              <span className="q3d-kicker">{s.kicker}</span>
              <h3 className="q3d-title">{s.title}</h3>
              <p className="q3d-desc">{s.desc}</p>
              <ul className="q3d-points">{s.points.map((pt) => (<li key={pt}>{pt}</li>))}</ul>
            </div>
          ))}
        </div>
        <div className="q3d-dots">
          {STEPS.map((s, i) => (<span key={s.no} ref={(el) => { dotRefs.current[i] = el; }} className="q3d-dot" />))}
        </div>
      </div>
    </section>
  );
}
