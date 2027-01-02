import Link from "next/link";
import { wave } from "@/data/wave";
import { Leave } from "./Leave";

export function Mark() {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="8" width="84" height="84" rx="25" />
        <path d="M 23 40 V 64 q 0 10.5 9 10.5 q 9 0 9 -10.5 V 36 q 0 -10.5 9 -10.5 q 9 0 9 10.5 V 64 q 0 10.5 9 10.5 q 9 0 9 -10.5 V 40" />
      </g>
    </svg>
  );
}

/** `back` is where a project's page returns to: the spot on the home page it was opened from */
export function Nav({ back }: { back?: string }) {
  return (
    <header className="nav">
      {back ? <Leave to={back} /> : <Link href="/" className="nav__home" aria-label="Wave, home"><Mark /></Link>}
      <nav aria-label="Main">
        <Link href="/#work">My work</Link>
        <Link href="/#who">How it works</Link>
        <Link href="/#needs">What I can do for you</Link>
        <a className="nav__cta" href={wave.call}>Book a call</a>
      </nav>
    </header>
  );
}
