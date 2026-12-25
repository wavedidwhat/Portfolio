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
  /** gestures it will change to */
  next?: Gesture[];
}

const SIZES = "(max-width: 760px) 38vw, 34vw";
const srcSet = (g: Gesture) => `/wave/hand-${g}-s.webp 500w, /wave/hand-${g}.webp 1000w`;
const fetchHand = (g: Gesture) => {
  const img = new Image();
  img.sizes = SIZES;
  img.srcset = srcSet(g);
  return img;
};

/** A printed paper hand, coming up from the bottom edge. A new gesture swaps the cutout, like stop motion. */
export function Hand({ gesture = "open", x = 0, zoom = 1, greets = false, small, wavesBack = false, next }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [waves, setWaves] = useState(0);
  const [first] = useState(gesture);
  const [shown, setShown] = useState(gesture);

  // the cutouts it will need, fetched once the page itself is in
  const list = next?.join();
  useEffect(() => {
    if (!list) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const get = () => (list.split(",") as Gesture[]).forEach(fetchHand);
      if (document.readyState === "complete") get();
      else window.addEventListener("load", get, { once: true });
    }, { rootMargin: "60%" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [list]);

  // hold the old pose until the new one has arrived, so the hand never goes missing
  useEffect(() => {
    let live = true;
    const img = fetchHand(gesture);
    const swap = () => { if (live) setShown(gesture); };
    if (img.complete) swap();
    else img.onload = img.onerror = swap;
    return () => { live = false; };
  }, [gesture]);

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
        <img key={`${shown}-${waves}`} loading={shown === first && !waves ? "lazy" : "eager"}
          sizes={SIZES} srcSet={srcSet(shown)} src={`/wave/hand-${shown}.webp`} alt="" width={1000} height={1500}
          data-greets={greets} data-waved={waves > 0} />
      </div>
    </div>
  );
}
