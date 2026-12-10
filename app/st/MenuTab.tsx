"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { NAV } from "./data";
import LogoSticker from "./LogoSticker";

type W = Window & { __lenis?: { stop: () => void; start: () => void } };

/** "PULL ME" paper tag (top-right) that drops a menu sheet with an arched edge. */
export default function MenuTab() {
  const [open, setOpen] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const l = (window as W).__lenis;
    if (open) l?.stop();
    else if (!document.documentElement.hasAttribute("data-loading")) l?.start();
  }, [open]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <nav className={`st-menu${open ? " open" : ""}`} aria-label="Main">
      <div className="st-menu-panel st-arc st-paper" id="st-menu-panel" aria-hidden={!open}>
        <a href="#top" className="st-menu-logo" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} aria-label="Quello home">
          <LogoSticker />
        </a>
        <ul>
          {NAV.map(([t, h], i) => (
            <li key={h} style={{ "--i": i } as CSSProperties}>
              <a href={h} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                <span>{t}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="st-menu-foot">
          <a href="mailto:Lovleen@quello.co" tabIndex={open ? 0 : -1}>Lovleen@quello.co</a>
          <span>28th Road, Bandra West, Mumbai 400050</span>
        </div>
      </div>
      <button
        type="button"
        className="st-menu-tab"
        aria-expanded={open}
        aria-controls="st-menu-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="st-menu-sheet">{open ? "CLOSE" : "PULL ME"}</span>
      </button>
    </nav>
  );
}
