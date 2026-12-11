/** Geometric arrow icon, centred on its own box (text arrows sit off-centre in round buttons). */
export default function Arrow({ dir = "right" }: { dir?: "right" | "left" | "up-right" }) {
  const rot = dir === "left" ? 180 : dir === "up-right" ? -45 : 0;
  return (
    <svg className="st-arrow" viewBox="0 0 24 24" aria-hidden="true" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M4.5 12h14.5M13 5.8 19.2 12 13 18.2" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
