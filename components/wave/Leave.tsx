"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/** The way out of a project. It stays on screen the whole way down, and Escape does the same. */
export function Leave({ to }: { to: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented && !document.fullscreenElement) ref.current?.click();
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  return (
    <Link href={to} className="leave" ref={ref} data-turn>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 10 H4 M9 5 L4 10 L9 15" /></svg>
      Back to my work
    </Link>
  );
}
