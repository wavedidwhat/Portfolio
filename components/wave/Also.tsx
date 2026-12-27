"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { also, type Side } from "@/data/wave";

/**
 * Everything else, as a list that can keep growing: one entry per project in
 * data/wave.ts. Its logo is a sticker in the site's ink, and turns to its own
 * colours when you point at the row. Each row opens the project's page.
 */
export function Also() {
  const [shown, setShown] = useState(also[0].slug);
  const on = also.find((a) => a.slug === shown)!;

  // coming back from a project, its row is the one lit up
  useEffect(() => {
    const from = also.find((a) => `#also-${a.slug}` === window.location.hash);
    if (from) requestAnimationFrame(() => setShown(from.slug));
  }, []);

  /* eslint-disable @next/next/no-img-element */
  return (
    <section className="also" id="also" aria-labelledby="also-title">
      <div className="also__page">
        <div className="also__list">
          <h2 id="also-title">I ran out of fingers, but there&apos;s more.</h2>
          <p className="also__aside">Toes were an option, but we only just met.</p>
          <ul>
            {also.map((a) => (
              <li key={a.slug} id={`also-${a.slug}`} data-on={a.slug === shown}
                onPointerEnter={() => setShown(a.slug)} onFocus={() => setShown(a.slug)}>
                <Link href={`/work/${a.slug}`}>
                  <span className="also__logo" aria-hidden="true">
                    <img src={`/wave/logo-${a.slug}-ink.webp`} alt="" width={176} height={176} loading="lazy" />
                    <img src={`/wave/logo-${a.slug}-s.webp`} alt="" width={176} height={176} loading="lazy" />
                  </span>
                  <span className="also__name">{a.name}</span>
                  <span className="also__line">{a.line}<small>{a.whose}</small></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="also__print" aria-hidden="true">
          <Pasted key={on.slug} side={on} />
        </div>
      </div>
    </section>
  );
}

/** the old print with the logo stuck on it, or the logo alone */
export function Pasted({ side: { slug, print, noLogo } }: { side: Side }) {
  return (
    <div className="pasted" data-print={!!print}>
      {print && <img src={`/wave/print-${slug}.webp`} alt="" loading="lazy" />}
      {!noLogo && <img className="pasted__logo" src={`/wave/logo-${slug}.webp`} alt="" width={480} height={480} loading="lazy" />}
    </div>
  );
}
