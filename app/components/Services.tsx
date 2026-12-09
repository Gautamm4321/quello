"use client";

import { useEffect, useRef } from "react";

const I = {
  strategy: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>),
  branding: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 15.9 6.6 18.5l1.2-6L3.3 8.3l6.1-.7z"/></svg>),
  creative: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7a2.8 2.8 0 0 0-4-4l-7 7-1.5 5.5z"/><path d="M14.5 6.5l3 3"/></svg>),
  digital: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l5-5 4 4 8-8"/><path d="M17 4h4v4"/><path d="M3 21h18"/></svg>),
  consulting: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M20 9v6a2 2 0 0 1-2 2h-1v2"/></svg>),
  ip: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.3 1 2.5h6c0-1.2.3-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg>),
  webapp: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18"/><path d="M9.5 12l-1.5 1.5 1.5 1.5M14.5 12l1.5 1.5-1.5 1.5"/></svg>),
  spark: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18M3 12h18M6 6l12 12M18 6L6 18"/></svg>),
};

type Face = { no: string; title: string; points: string[]; img?: string; grad: string; icon: React.ReactNode; brand?: boolean };

const FACES: Face[] = [
  { no: "01", title: "Strategy", points: ["Business", "Marketing", "Digital"], img: "/assets/services/strategy.webp", grad: "linear-gradient(150deg,#4a4e55,#23252a)", icon: I.strategy },
  { no: "02", title: "Branding", points: ["Identity", "Positioning", "Guidelines"], img: "/assets/services/branding.webp", grad: "linear-gradient(150deg,#45484e,#212327)", icon: I.branding },
  { no: "03", title: "Creative", points: ["Graphic Design", "Web Design", "Packaging"], img: "/assets/services/creative.webp", grad: "linear-gradient(150deg,#45484e,#212327)", icon: I.creative },
  { no: "04", title: "Digital Marketing", points: ["SEO & SEM", "Social & Content", "Paid Media"], img: "/assets/services/digital-marketing.webp", grad: "linear-gradient(150deg,#45484e,#212327)", icon: I.digital },
  { no: "05", title: "Consulting", points: ["Consultations", "Workshops", "Training"], img: "/assets/services/consultation.webp", grad: "linear-gradient(150deg,#45484e,#212327)", icon: I.consulting },
  { no: "06", title: "Digital IP Solutions", points: ["IP Strategy", "Licensing", "Trademark"], img: "/assets/services/ip.webp", grad: "linear-gradient(150deg,#50535a,#26282d)", icon: I.ip },
  { no: "07", title: "Website & App Dev", points: ["Websites", "iOS & Android", "UI/UX & APIs"], img: "/assets/services/webapp.webp", grad: "linear-gradient(150deg,#50535a,#26282d)", icon: I.webapp },
  { no: "—", title: "Let's Build Your Brand", points: ["Quello Marketing"], grad: "linear-gradient(150deg,#2a2c31,#141518)", icon: I.spark, brand: true },
];

export default function Services() {
  const octRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const st = useRef({ ry: 0, rx: -11, vy: 0.1, tVY: 0.1, tRX: -11, over: false, auto: 0.1 });

  useEffect(() => {
    let raf = 0;
    const el = octRef.current;
    const loop = () => {
      const s = st.current;
      // when mouse is over the stage, follow it; otherwise gentle auto-spin back to rest tilt
      const tv = s.over ? s.tVY : s.auto;
      const trx = s.over ? s.tRX : -11;
      s.vy += (tv - s.vy) * 0.07;
      s.rx += (trx - s.rx) * 0.07;
      s.ry += s.vy;
      if (el) el.style.transform = `translateZ(-60px) rotateX(${s.rx}deg) rotateY(${s.ry}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  // No button needed — just move the mouse over the octagon to spin & tilt it.
  const move = (e: React.PointerEvent) => {
    const s = st.current;
    const r = sceneRef.current?.getBoundingClientRect();
    if (!r) return;
    const nx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
    const ny = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
    s.over = true;
    s.tVY = 0.1 + nx * 1.2;        // baseline gentle spin + left/right control
    s.tRX = clamp(-11 - ny * 26, -62, 10); // up/down → tilt
  };
  const enter = () => { st.current.over = true; };
  const leave = () => { st.current.over = false; };

  return (
    <section className="q-serv" id="services">
      <div className="q-serv-head">
        <h2 className="q-serv-title">Our Services</h2>
      </div>

      <div className="q-oct-scene" ref={sceneRef} onPointerMove={move} onPointerEnter={enter} onPointerLeave={leave}>
        <div className="q-oct" ref={octRef}>
          {FACES.map((f, i) => (
            <div key={f.no + f.title} className="q-oct-face" style={{ transform: `translate(-50%,-50%) rotateY(${i * 45}deg) translateZ(var(--ap))` }}>
              <div className="q-oct-bg" style={{ backgroundImage: f.img ? `url('${f.img}')` : f.grad }} />
              <div className="q-oct-shade" />
              {f.brand ? (
                <div className="q-oct-brandwrap">
                  <img src="/assets/brand/white-hd.png" alt="Quello" className="q-oct-logo" draggable={false} />
                  <span className="q-oct-tag">{f.title}</span>
                </div>
              ) : (
                <>
                  <div className="q-oct-top"><span className="q-oct-icon">{f.icon}</span><span className="q-oct-no">{f.no}</span></div>
                  <div className="q-oct-body">
                    <h3 className="q-oct-name">{f.title}</h3>
                    <ul className="q-oct-points">{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </>
              )}
            </div>
          ))}
          <div className="q-oct-cap top" />
          <div className="q-oct-cap bottom" />
        </div>
      </div>
    </section>
  );
}
