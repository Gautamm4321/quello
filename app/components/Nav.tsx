"use client";

import { useEffect, useState } from "react";

export default function Nav() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      // reveal once the hero logo has (almost) settled into the top-left corner
      setShow(window.scrollY > window.innerHeight * 0.66);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`q-nav${show ? " show" : ""}`} aria-hidden={!show}>
      <a href="#about">About</a>
      <a href="#services">Services</a>
      <a href="#work">Work</a>
      <a href="#contact" className="cta">Contact</a>
    </nav>
  );
}
