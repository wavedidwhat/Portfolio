"use client";

import { useState } from "react";
import { also } from "@/data/wave";

/**
 * Everything else, as a list that can keep growing: one line per project in
 * data/wave.ts. A project may have an old print, which shows beside the list
 * when you point at its row.
 */
export function Also() {
  const [shown, setShown] = useState(also.find((a) => a.print)?.print);
  /* eslint-disable @next/next/no-img-element */
  return (
    <section className="also" id="also" aria-labelledby="also-title">
      <div className="also__page">
        <div className="also__list">
          <h2 id="also-title">I ran out of fingers, but there&apos;s more.</h2>
          <p className="also__aside">Toes were an option, but we only just met.</p>
          <ul>
            {also.map((a) => {
              const row = (
                <>
                  <span className="also__name">{a.name}</span>
                  <span className="also__line">{a.line}<small>{a.whose}</small></span>
                  {a.print && <img src={`/wave/print-${a.print}-s.webp`} alt="" loading="lazy" />}
                </>
              );
              const show = () => a.print && setShown(a.print);
              return (
                <li key={a.name} onPointerEnter={show} onFocus={show} data-on={a.print === shown}>
                  {a.href ? <a href={a.href}>{row}</a> : <div>{row}</div>}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="also__print" aria-hidden="true">
          {shown && <img key={shown} src={`/wave/print-${shown}.webp`} alt="" loading="lazy" />}
        </div>
      </div>
    </section>
  );
}
