"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Work } from "@/data/wave";
import { SixWays } from "./SixWays";

/** The product as a cutout: the real screen where there is one, a paper sign where there isn't yet. */
function Device({ work }: { work: Work }) {
  if (!work.shot && work.slug !== "courierx") {
    return (
      <div className="sign">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={work.icon} alt={`${work.name} logo`} />
        <p>Ișę means work.</p>
      </div>
    );
  }
  return (
    <div className="tablet">
      {work.shot
        ? <Image src={work.shot.src} alt={work.shot.alt} width={1440} height={900} sizes="(max-width:760px) 92vw, 60vw" />
        : <SixWays />}
    </div>
  );
}

/** The product, cut out and leaning. It turns a little toward the pointer. */
export function Stage({ work, wide = false }: { work: Work; wide?: boolean }) {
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
          <div className="phone"><Image src={work.phone} alt={`${work.name} on a phone`} width={780} height={1688} sizes="22vw" /></div>
        )}
      </div>
    </div>
  );
}
