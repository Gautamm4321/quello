"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { SERVICES } from "./data";
import Chars from "./Chars";

const SHADES = ["#F05A29", "#3A1A0E"];

/** Seven image panels; the active one opens wide (hover on desktop, tap on phones). */
export default function ServicesAccordion() {
  const [active, setActive] = useState(0);
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(matchMedia("(hover: hover) and (pointer: fine)").matches), []);

  return (
    <section className="sta st-sheet st-paper" id="services" data-tone="light">
      <div className="sta-head">
        <div className="sta-head-l">
          <span className="st-chip sta-chip">WHAT WE DO</span>
          <Chars as="h2" className="sta-h2" text={"SERVICES THAT\nMOVE BRANDS."} />
        </div>
        <p className="sta-intro">Seven ways we help brands grow, from the first strategy session to the app in your customers&apos; hands.</p>
      </div>
      <div className="sta-rail" data-reveal="wait">
        {SERVICES.map((s, i) => {
          const on = i === active;
          return (
            <article
              key={s.key}
              className={`sta-panel${on ? " on" : ""}`}
              style={{ "--i": i, "--pc": SHADES[i % 2] } as CSSProperties}
              onMouseEnter={() => fine && setActive(i)}
              onClick={() => setActive(i)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(i))}
              tabIndex={0}
              aria-expanded={on}
              data-cursor={on ? undefined : "OPEN"}
            >
              <img className="sta-img" src={s.img} alt="" loading="lazy" />
              <span className="sta-shade" />
              <span className="sta-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="sta-vname" aria-hidden={on}>{s.name}</span>
              <div className="sta-body" aria-hidden={!on}>
                <h3 className="sta-name">{s.name}</h3>
                <ul className="sta-tags">
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p className="sta-desc">{s.desc}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
