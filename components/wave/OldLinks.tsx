"use client";

import { useEffect } from "react";

/** The last site used #relayhelp style links. Keep the ones people may have shared working. */
const MOVED: Record<string, string> = {
  relayhelp: "/work/relayhelp", courierx: "/work/courierx", ise: "/work/ise",
  rdk: "/work/remote-dev-kit", honeybyte: "/work/honeybyte",
  about: "/#who", product: "/#work", freelance: "/#work", opensource: "/#work",
};

export function OldLinks() {
  useEffect(() => {
    const to = MOVED[window.location.hash.slice(1)];
    if (to) window.location.replace(to);
  }, []);
  return null;
}
