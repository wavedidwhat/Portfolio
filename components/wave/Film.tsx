"use client";

import { useEffect, useRef } from "react";
import type { Work } from "@/data/wave";

/** A short silent film of the product. It downloads and plays once it's on screen, unless the visitor asked for less motion or less data. */
export function Film({ film }: { film: NonNullable<Work["film"]> }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || saving || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let started = false; // start it once; after that the visitor is in charge
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) {
        started = true;
        if (v.currentTime === 0) v.play().catch(() => {});
      } else if (!e.isIntersecting && !v.paused) v.pause();
    }, { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <div className="film">
      <video ref={ref} src={film.src} poster={film.poster} width={1280} height={720} muted playsInline controls preload="none" aria-label={film.alt} />
    </div>
  );
}
