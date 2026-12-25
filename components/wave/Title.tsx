/** Letters that settle one after another, so the words have a wave run through them. */
export function Title({ lines, as: Tag = "h1", className = "" }: {
  lines: string[]; as?: "h1" | "h2"; className?: string;
}) {
  let n = 0;
  return (
    <Tag className={`swell ${className}`} aria-label={lines.join(" ")}>
      {lines.map((l) => (
        <span className="swell__line" aria-hidden="true" key={l}>
          {[...l].map((c, i) => (
            <span key={i} style={{ "--n": n++ } as React.CSSProperties}>{c === " " ? "\u00a0" : c}</span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
