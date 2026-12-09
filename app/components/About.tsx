"use client";

import { useEffect, useRef } from "react";

export default function About() {
  const secRef = useRef<HTMLElement>(null);
  const laRef = useRef<HTMLDivElement>(null); // left: About image
  const lbRef = useRef<HTMLDivElement>(null); // left: Who-we-are text
  const raRef = useRef<HTMLDivElement>(null); // right: About text
  const rbRef = useRef<HTMLDivElement>(null); // right: We image

  useEffect(() => {
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    let raf = 0;
    const tick = () => {
      const sec = secRef.current;
      if (sec) {
        const rect = sec.getBoundingClientRect();
        const scrollable = Math.max(sec.offsetHeight - window.innerHeight, 1);
        const p = clamp(-rect.top / scrollable, 0, 1);
        const t = clamp((p - 0.34) / 0.32, 0, 1);
        const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // ease in-out
        const set = (el: HTMLDivElement | null, op: number, ty: number) => {
          if (!el) return;
          el.style.opacity = String(op);
          el.style.transform = `translateY(${ty}px)`;
          el.style.pointerEvents = op > 0.5 ? "auto" : "none";
        };
        // LEFT (image side): old image drops down & out, new TEXT enters from the TOP
        set(laRef.current, 1 - e, e * 70);           // About image eases down + fades
        set(lbRef.current, e, -(1 - e) * 70);        // Who-we-are text comes down from top
        // RIGHT (text side): old text lifts up & out, new IMAGE rises from the BOTTOM
        set(raRef.current, 1 - e, -e * 70);          // About text eases up + fades
        set(rbRef.current, e, (1 - e) * 70);         // We image rises from bottom
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section ref={secRef} className="q-split" id="about">
      <div className="q-split-sticky">
        <div className="q-split-half">
          <div ref={laRef} className="q-layer q-img" style={{ backgroundImage: "url('/assets/about/welcome.jpg')" }} />
          <div ref={lbRef} className="q-layer q-copy" style={{ opacity: 0 }}>
            <div className="q-copy-in">
              <span className="q-split-eye">Our Story</span>
              <h2 className="q-split-title">Who We Are</h2>
              <p className="q-split-text">
                Quello is a full-service marketing agency specializing in a wide range of services
                designed to enhance your brand&apos;s presence and performance. With years of
                experience and a passion for excellence, we deliver top-notch solutions tailored to you.
              </p>
            </div>
          </div>
        </div>

        <div className="q-split-half">
          <div ref={raRef} className="q-layer q-copy">
            <div className="q-copy-in">
              <span className="q-split-eye">About Us</span>
              <h2 className="q-split-title">Welcome to Quello</h2>
              <p className="q-split-text">
                We believe in the power of innovative strategies and creative execution to elevate
                your brand to new heights. Our team of seasoned professionals crafts personalized
                marketing solutions that resonate with your audience and drive impactful results.
              </p>
            </div>
          </div>
          <div ref={rbRef} className="q-layer q-img" style={{ backgroundImage: "url('/assets/about/we-are.webp')", opacity: 0 }} />
        </div>
      </div>
    </section>
  );
}
