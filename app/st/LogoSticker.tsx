/** The Quello wordmark, drawn in currentColor (the PNG is used as a mask), so it can sit on any background. */
export default function LogoSticker({ className = "" }: { className?: string }) {
  return <span className={`q-logo ${className}`} role="img" aria-label="Quello" />;
}
