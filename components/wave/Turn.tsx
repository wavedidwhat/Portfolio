"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { createCrumple, type Crumple } from "./crumple";
import { paintScreen } from "./paint";

/** how long the page takes to scrunch up and drop, in ms */
const TIME = 620;
/** how far it may go before the next page has arrived */
const HOLD = 0.1;

/** Opening or leaving a project scrunches up the page you are on, and the next one is already lying underneath. */
export function Turn() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const arrived = useRef(true);
  const router = useRouter();
  const path = usePathname();

  useEffect(() => { arrived.current = true; }, [path]);

  useEffect(() => {
    const el = canvas.current!;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saving || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let paper: Crumple | null = null, gone = false, raf = 0;

    const open = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!paper || !a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
      const to = new URL(a.href);
      if (to.origin !== location.origin || to.pathname === location.pathname) return;
      if (!to.pathname.startsWith("/work/") && !("turn" in a.dataset)) return;
      try {
        paper.snap(paintScreen);
        paper.draw(0);
      } catch { return; } // the link still works as a link
      e.preventDefault();
      cancelAnimationFrame(raf);
      el.dataset.on = "true";
      arrived.current = false;
      router.push(to.pathname + to.hash);

      let k = 0, last = performance.now();
      const began = last;
      const step = (now: number) => {
        // a dropped frame slows the fold down instead of skipping part of it
        k += Math.min(now - last, 34) / TIME;
        last = now;
        if (!arrived.current) k = Math.min(k, HOLD);
        if (k >= 1 || now - began > 8000) { delete el.dataset.on; return; }
        paper!.draw(k);
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    // made ready once the page has settled, so a click never waits for it
    let timer = 0;
    const ready = () => {
      timer = window.setTimeout(() => {
        createCrumple(el).then((p) => { if (gone) p?.free(); else paper = p; }).catch(() => {});
      }, 600);
    };
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });
    document.addEventListener("click", open, true);
    return () => {
      gone = true;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("load", ready);
      document.removeEventListener("click", open, true);
      paper?.free();
    };
  }, [router]);

  return <canvas className="turn" ref={canvas} aria-hidden="true" />;
}
