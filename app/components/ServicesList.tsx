"use client";

import { useEffect, useRef, useState } from "react";

type Svc = { no: string; name: string; tags: string[]; img: string };

const SERVICES: Svc[] = [
  { no: "01", name: "Strategy", tags: ["Business", "Marketing", "Digital"], img: "/assets/services/strategy.webp" },
  { no: "02", name: "Branding", tags: ["Identity", "Positioning", "Guidelines"], img: "/assets/services/branding.webp" },
  { no: "03", name: "Creative", tags: ["Graphic", "Web", "Packaging"], img: "/assets/services/creative.webp" },
  { no: "04", name: "Digital Marketing", tags: ["SEO", "Social", "Paid Media"], img: "/assets/services/digital-marketing.webp" },
  { no: "05", name: "Consulting", tags: ["Workshops", "Training"], img: "/assets/services/consultation.webp" },
  { no: "06", name: "Digital IP Solutions", tags: ["IP Strategy", "Licensing", "Trademark"], img: "/assets/services/ip.webp" },
  { no: "07", name: "Website & App Dev", tags: ["Websites", "Apps", "UI/UX"], img: "/assets/services/webapp.webp" },
];

export default function ServicesList() {
  const secRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const activeRef = useRef<number | null>(null);
  const p = useRef({ x: 0, y: 0, tx: 0, ty: 0, vx: 0 });
  const ptr = useRef({ x: 0, y: 0, has: false });
  const [touch, setTouch] = useState(false);
  const touchRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    let lastScroll = -1;

    const mq = window.matchMedia("(hover: none), (max-width: 760px)");
    const applyMq = () => {
      touchRef.current = mq.matches;
      setTouch(mq.matches);
      if (mq.matches && cardRef.current) cardRef.current.style.transform = "";
    };
    applyMq();
    mq.addEventListener("change", applyMq);

    // phones: the row just under the sticky preview card is the active one
    const senseTouch = () => {
      const sec = secRef.current;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) {
        if (activeRef.current !== null) { activeRef.current = null; setActive(null); }
        return;
      }
      const card = cardRef.current;
      const edge = card ? card.getBoundingClientRect().bottom - 6 : window.innerHeight * 0.4;
      // first row that is fully visible below the preview card
      const rows = sec.querySelectorAll<HTMLElement>(".q-sv-row");
      let idx = rows.length - 1;
      for (let k = 0; k < rows.length; k++) {
        if (rows[k].getBoundingClientRect().top >= edge) { idx = k; break; }
      }
      if (activeRef.current !== idx) { activeRef.current = idx; setActive(idx); }
    };

    // decide which image to show from the pointer's current position
    const sense = () => {
      if (touchRef.current) { senseTouch(); return; }
      const sec = secRef.current;
      if (!sec || !ptr.current.has) return;
      const { x, y } = ptr.current;
      const r = sec.getBoundingClientRect();
      const inside = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      if (!inside) {
        if (activeRef.current !== null) { activeRef.current = null; setActive(null); }
        return;
      }
      const s = p.current;
      s.tx = x - r.left;
      s.ty = y - r.top;
      const el = document.elementFromPoint(x, y) as HTMLElement | null;
      const row = el?.closest?.(".q-sv-row") as HTMLElement | null;
      let idx = 0;
      if (row && row.dataset.i) {
        idx = Number(row.dataset.i);
      } else {
        // cursor on heading / gaps: use the nearest row
        let bd = Infinity;
        sec.querySelectorAll<HTMLElement>(".q-sv-row").forEach((rw, k) => {
          const rr = rw.getBoundingClientRect();
          const d = Math.abs((rr.top + rr.bottom) / 2 - y);
          if (d < bd) { bd = d; idx = k; }
        });
      }
      if (activeRef.current === null) { s.x = s.tx; s.y = s.ty; } // appear right at the cursor
      if (activeRef.current !== idx) { activeRef.current = idx; setActive(idx); }
    };

    const setPtr = (e: MouseEvent) => { ptr.current = { x: e.clientX, y: e.clientY, has: true }; };
    const onMove = (e: MouseEvent) => { setPtr(e); if (!touchRef.current) sense(); };
    const onWheel = (e: WheelEvent) => { setPtr(e); };
    const onLeaveWin = () => {
      ptr.current.has = false;
      if (activeRef.current !== null) { activeRef.current = null; setActive(null); }
    };
    const onScroll = () => sense();
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWin);

    const tick = () => {
      // content moves under a still cursor while scrolling -> re-check
      const sy = window.scrollY;
      if (sy !== lastScroll) { lastScroll = sy; sense(); }
      const s = p.current;
      if (!touchRef.current && activeRef.current !== null && cardRef.current) {
        const nx = s.x + (s.tx - s.x) * 0.2;
        const ny = s.y + (s.ty - s.y) * 0.2;
        s.vx = nx - s.x;
        s.x = nx; s.y = ny;
        cardRef.current.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%,-50%) rotate(${Math.max(-8, Math.min(8, s.vx * 0.5))}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onLeaveWin);
      mq.removeEventListener("change", applyMq);
    };
  }, []);

  return (
    <section ref={secRef} className="q-sv" id="services">
      <div className="q-sv-blob" />
      <div className="q-sv-head">
        <h2 className="q-sv-title">Our Services<span className="q-sv-dot">.</span></h2>
      </div>

      <div className="q-sv-body">
      <div
        ref={cardRef}
        key={touch ? `t${active}` : "card"}
        className={`q-sv-card${active !== null ? " show" : ""}`}
        style={{ backgroundImage: active !== null ? `url('${SERVICES[active].img}')` : undefined }}
      />

      <ul className="q-sv-list">
        {SERVICES.map((s, i) => (
          <li key={s.no} data-i={i} className={`q-sv-row${active === i ? " on" : ""}`}>
            <span className="q-sv-no">{s.no}</span>
            <span className="q-sv-name">{s.name}</span>
            <span className="q-sv-tags">{s.tags.join("  ·  ")}</span>
            <span className="q-sv-arrow" aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </li>
        ))}
      </ul>
      </div>

      <a className="q-sv-cta" href="#contact">Let&rsquo;s work together
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </a>

      {/* preload all service images so swaps are instant */}
      <div aria-hidden style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
        {SERVICES.map((s) => (<img key={s.no} src={s.img} alt="" />))}
      </div>

    </section>
  );
}
