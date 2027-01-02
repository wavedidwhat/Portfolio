"use client";

import { useEffect, useRef } from "react";
import type { Work } from "@/data/wave";

/** Before on the left, after on the right. The project's icon makes the trip as you scroll. */
export function Rail({ work }: { work: Pick<Work, "icon" | "before" | "after"> }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--go", "1");
      return;
    }
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const t = (window.innerHeight * 0.88 - r.top) / (window.innerHeight * 0.5);
      el.style.setProperty("--go", String(Math.max(0, Math.min(1, t))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <div className="rail" ref={ref}>
      <div className="rail__line" aria-hidden="true">
        <span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={work.icon} alt="" />
        </span>
      </div>
      <p><strong>Before</strong>{work.before}</p>
      <p><strong>After</strong>{work.after}</p>
    </div>
  );
}
