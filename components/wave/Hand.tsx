"use client";

import { useEffect, useRef, useState } from "react";

export type Gesture =
  | "open" | "one" | "two" | "three" | "four" | "five"
  | "fist" | "pinch" | "shaka";

interface Props {
  gesture?: Gesture;
  /** where the hand stands, -0.5 to 0.5 of the width */
  x?: number;
  /** height of the cutout, as a fraction of the space it stands in */
  zoom?: number;
  /** waves hello every few seconds on its own */
  greets?: boolean;
  /** overrides for screens under 760px, where the hand sits differently */
  small?: { x?: number; zoom?: number };
  /** wave the pointer side to side and it waves back */
  wavesBack?: boolean;
}

const ALL: Gesture[] = ["open", "one", "two", "three", "four", "five", "fist", "pinch", "shaka"];

/** A printed paper hand, coming up from the bottom edge. A new gesture swaps the cutout, like stop motion. */
export function Hand({ gesture = "open", x = 0, zoom = 1, greets = false, small, wavesBack = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [waves, setWaves] = useState(0);

  // the other cutouts, ready before they are needed
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      ALL.forEach((g) => { new Image().src = `/wave/hand-${g}.webp`; });
    }, { rootMargin: "60%" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!wavesBack) return;
    let dir = 0, from = 0, turns: number[] = [];
    const onMove = (e: PointerEvent) => {
      const c = ref.current?.getBoundingClientRect();
      if (!c || e.clientY > c.bottom || e.clientY < c.top) return;
      const d = Math.sign(e.clientX - from);
      if (Math.abs(e.clientX - from) < 34) return;
      if (d !== dir) {
        const now = performance.now();
        turns = [...turns.filter((t) => now - t < 1400), now];
        dir = d;
        if (turns.length >= 4) {
          turns = [];
          setWaves((n) => n + 1);
        }
      }
      from = e.clientX;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [wavesBack]);

  const style = {
    "--x": x, "--z": zoom, "--sx": small?.x ?? x, "--sz": small?.zoom ?? zoom,
  } as React.CSSProperties;

  return (
    <div className="hand" ref={ref} style={style} aria-hidden="true">
      <div className="hand__stand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={`${gesture}-${waves}`} src={`/wave/hand-${gesture}.webp`} alt="" width={1000} height={1500}
          data-greets={greets} data-waved={waves > 0} />
      </div>
    </div>
  );
}
