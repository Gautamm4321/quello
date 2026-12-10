"use client";

import { useEffect, useRef } from "react";

/** Chunky arrow cursor that tilts with speed and grows over clickable things. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    const html = document.documentElement;
    html.classList.add("st-has-cursor");

    let x = -200, y = -200, tx = -200, ty = -200, rot = 0, sc = 1, hover = false, pressed = false, shown = false, raf = 0;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        shown = true;
        x = tx;
        y = ty;
        el.style.opacity = "1";
      }
      const t = e.target as Element | null;
      hover = !!t?.closest?.("a, button, [role=button], label, input, select, textarea, .st-hoverable");
    };
    const down = () => (pressed = true);
    const up = () => (pressed = false);
    const leave = () => {
      shown = false;
      el.style.opacity = "0";
    };
    const loop = () => {
      const dx = tx - x;
      x += dx * 0.5;
      y += (ty - y) * 0.5;
      const trot = Math.max(-30, Math.min(30, dx * 0.9));
      rot += (trot - rot) * 0.18;
      const tsc = (hover ? 1.3 : 1) * (pressed ? 0.82 : 1);
      sc += (tsc - sc) * 0.25;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot - 8}deg) scale(${sc})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("st-has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className="st-cursor" aria-hidden="true">
      <svg viewBox="0 0 48 52" width="44" height="48">
        <path
          d="M7 5 L41 25 L26.5 29 L33.5 44.5 L26 48 L19 32.5 L9 42 Z"
          fill="#F05A29"
          stroke="#3A1A0E"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path d="M12 13 L14.5 33" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />
      </svg>
    </div>
  );
}
