import { Fragment, type CSSProperties, type ElementType } from "react";

type Props = {
  text: string;
  className?: string;
  as?: ElementType;
  /** render with data-reveal="wait" so <Reveals/> (or a section) can flip it live */
  reveal?: boolean;
  /** delay before the first char, ms */
  delay?: number;
  /** random per-char delay jitter, ms (deterministic) */
  jitter?: number;
  id?: string;
};

/** deterministic pseudo random from an index */
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Splits text into lines → words → chars. Each char sits in a .clip mask so it can
 * rise into place (Sweet-Tape style char reveal). Lines are split on "\n".
 */
export default function Chars({ text, className = "", as = "span", reveal = true, delay = 0, jitter = 0, id }: Props) {
  const Tag = as;
  let n = 0;
  const lines = text.split("\n");
  return (
    <Tag
      id={id}
      className={`st-chars ${className}`}
      aria-label={text.replace(/\n/g, " ")}
      data-reveal={reveal ? "wait" : undefined}
      style={{ "--d0": `${delay}ms` } as CSSProperties}
    >
      {lines.map((line, li) => {
        const chars = [...line];
        const len = chars.length;
        let ci = 0;
        return (
          <span className="line" key={li} aria-hidden="true">
            {line.split(" ").map((word, wi, arr) => (
              <Fragment key={wi}>
              <span className="word">
                {[...word].map((ch) => {
                  const i = n++;
                  const u = len > 1 ? (2 * ci) / (len - 1) - 1 : 0;
                  ci++;
                  const j = jitter ? Math.round(rnd(i) * jitter) : 0;
                  return (
                    <span className="clip" key={i} style={{ "--i": i, "--u": u.toFixed(3), "--j": `${j}ms` } as CSSProperties}>
                      <span className="char">{ch}</span>
                    </span>
                  );
                })}
              </span>
              {wi < arr.length - 1 ? ((ci++, n++), " ") : null}
              </Fragment>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
