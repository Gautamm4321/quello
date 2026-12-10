"use client";

import { useEffect } from "react";

/**
 * Flips every `[data-reveal="wait"]` inside .st to "live" when it scrolls into view.
 * Waits for the preloader to finish first. Elements inside [data-reveal-manual]
 * are left to their own section (e.g. the pinned giant words).
 */
export default function Reveals() {
  useEffect(() => {
    let io: IntersectionObserver | null = null;
    const start = () => {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              (e.target as HTMLElement).dataset.reveal = "live";
              io?.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0 }
      );
      document.querySelectorAll<HTMLElement>('.st [data-reveal="wait"]').forEach((el) => {
        if (!el.closest("[data-reveal-manual]")) io?.observe(el);
      });
    };
    if (document.documentElement.hasAttribute("data-loading")) {
      window.addEventListener("st:ready", start, { once: true });
    } else start();
    return () => {
      io?.disconnect();
      window.removeEventListener("st:ready", start);
    };
  }, []);
  return null;
}
