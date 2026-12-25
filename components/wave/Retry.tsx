"use client";

import { useEffect } from "react";

/** A browser gives up on a picture after one failed try. On a bad connection this asks again. */
export function Retry() {
  useEffect(() => {
    const tries = new WeakMap<HTMLImageElement, number>();
    const again = (img: HTMLImageElement) => {
      if (!img.isConnected || (img.complete && img.naturalWidth)) return;
      if (img.srcset) img.srcset = img.srcset;
      else img.src = img.src;
    };
    const failed = (img: HTMLImageElement) => {
      const n = tries.get(img) ?? 0;
      if (n >= 5) return;
      tries.set(img, n + 1);
      setTimeout(() => again(img), 1000 * 2 ** n);
    };
    const broken = () => [...document.images].filter((i) => i.complete && !i.naturalWidth && i.currentSrc);
    const onError = (e: Event) => { if (e.target instanceof HTMLImageElement) failed(e.target); };
    const onOnline = () => broken().forEach((i) => { tries.delete(i); again(i); });
    broken().forEach(failed); // the ones that failed before this script arrived
    document.addEventListener("error", onError, true);
    window.addEventListener("online", onOnline);
    return () => {
      document.removeEventListener("error", onError, true);
      window.removeEventListener("online", onOnline);
    };
  }, []);
  return null;
}
