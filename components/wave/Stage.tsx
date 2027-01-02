"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Work } from "@/data/wave";

type Shown = Pick<Work, "name" | "brand" | "shot" | "phone">;

/** The product as a cutout, showing its real screen. */
function Device({ work }: { work: Shown }) {
  return (
    <div className="tablet">
      <Image src={work.shot.src} alt={work.shot.alt} placeholder="blur" sizes="(max-width:760px) 92vw, 60vw" />
    </div>
  );
}

/** The product, cut out and leaning. It turns a little toward the pointer. */
export function Stage({ work, wide = false }: { work: Shown; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const lean = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", String((e.clientX - r.left) / r.width - 0.5));
    el.style.setProperty("--ry", String((e.clientY - r.top) / r.height - 0.5));
  };
  const rest = () => {
    ref.current?.style.setProperty("--rx", "0");
    ref.current?.style.setProperty("--ry", "0");
  };
  return (
    <div className="stage" data-wide={wide} ref={ref} onPointerMove={lean} onPointerLeave={rest}
      style={{ "--brand": work.brand } as React.CSSProperties}>
      <div className="stage__thing">
        <Device work={work} />
        {work.phone && (
          <div className="phone"><Image src={work.phone} alt={`${work.name} on a phone`} placeholder="blur" sizes="22vw" /></div>
        )}
      </div>
    </div>
  );
}
