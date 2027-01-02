"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { work } from "@/data/wave";
import { createCrumple, type Crumple } from "./crumple";
import { Hand } from "./Hand";
import { paintSheet } from "./paint";
import { Stage } from "./Stage";

/** how much scrolling the crumple takes, in screens. Matches the 90svh in wave.css */
const FOLD = 0.9;

/** One hand counts. Each project is a sheet that slides over the last, and the final one gets scrunched up. */
export function Count() {
  const [at, setAt] = useState(-1);
  const ref = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sheets = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const el = ref.current!;
    let raf = 0, paper: Crumple | null = null, copied = "", gone = false;
    const look = () => {
      raf = 0;
      if (!canvas.current) return; // the page has just been left
      const vh = window.innerHeight;
      let n = -1;
      sheets.current.forEach((s, i) => { if (s && s.getBoundingClientRect().top < vh * 0.5) n = i; });
      setAt(n);
      if (!paper) return;
      // the last sheet is stuck in place for this stretch of scrolling, and scrunches up
      const k = 1 - (el.getBoundingClientRect().bottom - canvas.current!.clientHeight) / (canvas.current!.clientHeight * FOLD);
      const on = k > 0;
      el.dataset.done = String(k >= 1);
      if (k > -0.3 && k < 1) {
        // copied a little before it is needed, and again if a picture or the hand has changed since
        const last = sheets.current.at(-1)!, hand = el.querySelector<HTMLImageElement>(".count__hand img");
        const pics = [...last.querySelectorAll("img")].map((i) => i.complete && i.naturalWidth);
        const now = [canvas.current!.clientWidth, canvas.current!.clientHeight, hand?.currentSrc, hand?.complete, ...pics].join();
        if (copied !== now) { paper.snap((w, h, dpr) => paintSheet(last, hand, w, h, dpr)); copied = now; }
        if (on) paper.draw(k);
      }
      el.dataset.fold = String(on);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(look); };
    look();
    window.addEventListener("scroll", go, { passive: true });
    window.addEventListener("resize", go);
    el.addEventListener("load", go, true); // pictures that arrive late

    // without WebGL, or with less motion asked for, the pages just follow each other
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const ready = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        ready.disconnect();
        createCrumple(canvas.current!).then((p) => {
          if (gone) return p?.free();
          // too late to change the page's length if they are already past it
          if (!p || el.getBoundingClientRect().bottom < window.innerHeight * 1.5) return;
          paper = p;
          el.dataset.ready = "true";
          sheets.current.at(-1)!.querySelectorAll("img").forEach((i) => { i.loading = "eager"; });
          go();
        }).catch(() => {});
      }, { rootMargin: "100% 0px" });
      ready.observe(el);
    }
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", go);
      window.removeEventListener("resize", go);
      el.removeEventListener("load", go, true);
    };
  }, []);

  return (
    <section className="count" id="work" ref={ref} aria-labelledby="count-title">
      <div className="count__hand">
        <div><Hand gesture={work[at]?.count ?? "fist"} x={0} zoom={1} next={work.map((w) => w.count)} /></div>
      </div>
      <header className="sheet sheet--intro">
        <h2 id="count-title">I&apos;ve done a lot, but let me count on one hand.</h2>
      </header>
      <ol>
        {work.map((w, i) => (
          <li key={w.slug} className="sheet" data-tone={[0, 1, 2, 1, 0][i % 5]} ref={(el) => { sheets.current[i] = el; }}>
            {/* where its page comes back to: Next won't jump to the sheet itself, because it is sticky */}
            <span id={`did-${w.slug}`} className="sheet__spot" />
            <article className="did">
              <p className="did__name">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.icon} alt="" width={36} height={36} loading="lazy" />
                {w.name}
              </p>
              <h3><Link href={`/work/${w.slug}`}>{w.did}</Link></h3>
              <p className="did__line">{w.line}</p>
              <p className="did__meta"><span>{w.role}</span><span>{w.status}</span></p>
            </article>
            <Link href={`/work/${w.slug}`} className="sheet__pic" tabIndex={-1} aria-hidden="true">
              <Stage work={w} />
            </Link>
          </li>
        ))}
      </ol>
      <div className="fold" aria-hidden="true"><canvas ref={canvas} /></div>
    </section>
  );
}
