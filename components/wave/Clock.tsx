"use client";

import { useEffect, useState } from "react";

const read = () => {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" }).format(now);
  const h = Number(time.slice(0, 2));
  const mood = h < 6 ? "I should be asleep." : h < 12 ? "Good morning." : h < 18 ? "I'm probably building something." : h < 22 ? "Good evening." : "Still up.";
  return `It's ${time} in Lagos. ${mood}`;
};

/** Empty on the server: the time is only true in the visitor's browser. */
export function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    setT(read());
    const id = setInterval(() => setT(read()), 15000);
    return () => clearInterval(id);
  }, []);
  return <p className="clock">{t || "\u00a0"}</p>;
}
