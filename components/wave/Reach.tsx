"use client";

import { useEffect, useRef, useState } from "react";

/** the scissor line around the product's arm, before there is a product */
const CUT = "64,504 224,496 432,579 592,531 704,512 896,486 1088,499 1184,440 1312,352 1504,309 1600,288 1760,272 1952,176 2048,157 2144,96 2224,74 2368,83 2512,118 2688,122 2744,184 2848,216 2912,248 2968,320 3032,408 3008,424 2960,400 2893,339 2915,400 2939,520 2920,531 2888,515 2872,533 2840,530 2792,408 2739,376 2736,432 2766,480 2752,522 2704,526 2675,547 2648,542 2637,480 2560,416 2448,394 2368,378 2304,304 2208,352 2096,480 1904,608 1728,720 1600,803 1472,810 1344,858 1184,875 1072,867 928,925 592,1008 448,1024 224,1011 64,1024";
/** where its joints will go */
const JOINTS = [[640, 640], [1290, 540], [1900, 420], [2220, 160], [2560, 190], [2800, 270], [2905, 300]];

/**
 * Michelangelo's two arms, as paper. The product's is only a dotted outline
 * until my finger reaches it; then it gets printed, fingertip first.
 */
export function Reach({ onTouch }: { onTouch?: () => void }) {
  const [touch, setTouch] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const plan = useRef<HTMLImageElement>(null);
  const told = useRef(onTouch);
  told.current = onTouch;

  useEffect(() => { if (touch) told.current?.(); }, [touch]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setTouch(true); return; }
    // touches by itself, holds, lets go, and tries the next one
    let timer = 0;
    const beat = (on: boolean) => {
      // nothing to bring to life until its picture is here
      if (on && !plan.current?.naturalWidth) { timer = window.setTimeout(() => beat(true), 300); return; }
      setTouch(on);
      timer = window.setTimeout(() => beat(!on), on ? 9000 : 3200);
    };
    timer = window.setTimeout(() => beat(true), 1700);
    const near = (e: PointerEvent) => {
      const b = ref.current?.getBoundingClientRect();
      if (!b || e.clientY > b.bottom) return;
      if (Math.hypot(e.clientX - b.left - b.width / 2, e.clientY - b.top - b.height * 0.7) < b.width * 0.13) {
        clearTimeout(timer);
        beat(true);
      }
    };
    window.addEventListener("pointermove", near, { passive: true });
    window.addEventListener("pointerdown", near, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointermove", near);
      window.removeEventListener("pointerdown", near);
    };
  }, []);

  return (
    <div className="reach" data-touch={touch} ref={ref} aria-hidden="true">
      <svg className="reach__pop" viewBox="-100 -100 200 200">
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={i % 2 ? "M-3 -46 L0 -92 L4 -46Z" : "M-2.5 -44 L1 -70 L3 -44Z"} transform={`rotate(${(i * 360) / 14 + 6})`} />
        ))}
      </svg>
      <div className="reach__arm reach__arm--plan">
        <svg viewBox="0 0 3088 1088">
          <polygon points={CUT} />
          <polyline points={JOINTS.map((j) => j.join(",")).join(" ")} />
          {JOINTS.map(([x, y]) => <circle key={x} cx={x} cy={y} r={20} />)}
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={plan} src="/wave/arm-plan.webp" srcSet="/wave/arm-plan-s.webp 1111w, /wave/arm-plan.webp 2223w" sizes="(max-width: 760px) 60vw, 64vw" alt="" width={2223} height={783} fetchPriority="high" />
      </div>
      <div className="reach__arm reach__arm--maker">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/wave/arm-maker.webp" srcSet="/wave/arm-maker-s.webp 910w, /wave/arm-maker.webp 1820w" sizes="(max-width: 760px) 50vw, 52vw" alt="" width={1820} height={910} fetchPriority="high" />
      </div>
    </div>
  );
}
