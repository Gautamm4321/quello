"use client";

import { useEffect } from "react";
import Lenis from "../lib/lenis.mjs";

type W = Window & { __lenis?: Lenis };

/** Lenis smooth scroll + smooth anchor links. Stopped while the preloader runs. */
export default function SmoothScroll() {
  useEffect(() => {
    const w = window as W;
    const html = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let raf = 0;

    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
      w.__lenis = lenis;
      const loop = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      if (html.hasAttribute("data-loading")) lenis.stop();
    }
    const onReady = () => lenis?.start();
    window.addEventListener("st:ready", onReady);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href") || "";
      if (id.length < 2) return;
      const el = document.querySelector<HTMLElement>(id);
      if (!el) return;
      e.preventDefault();
      if (lenis) {
        lenis.start();
        lenis.scrollTo(id === "#top" ? 0 : el, { duration: 1.6, force: true });
      } else el.scrollIntoView({ behavior: "smooth" });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      delete w.__lenis;
      window.removeEventListener("st:ready", onReady);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
