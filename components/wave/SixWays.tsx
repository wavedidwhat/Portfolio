const NAMES = ["SendGrid", "Mailgun", "Amazon SES", "Postmark", "Resend", "SMTP"];

/** CourierX has no public screen, so this draws the idea: two routes fail, the third delivers. */
export function SixWays() {
  return (
    <svg viewBox="0 0 720 450" className="six" role="img" aria-label="One email trying SendGrid, then Mailgun, then arriving through Amazon SES">
      {NAMES.map((n, i) => {
        const y = 60 + i * 66;
        const state = i < 2 ? "down" : i === 2 ? "up" : "idle";
        return (
          <g key={n} data-state={state}>
            <path d={`M 130 225 C 250 225 250 ${y} 390 ${y}`} pathLength={1} />
            {state === "down" && <path className="six__x" d={`M 382 ${y - 8} l 16 16 m 0 -16 l -16 16`} />}
            <text x={416} y={y + 9}>{n}</text>
          </g>
        );
      })}
      <rect x="46" y="190" width="100" height="70" rx="8" />
      <path className="six__flap" d="M 50 196 L 96 232 L 142 196" />
    </svg>
  );
}
