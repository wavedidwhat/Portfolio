"use client";

import { useState } from "react";
import { chat, mail, wave } from "@/data/wave";
import { Clock } from "./Clock";
import { Hand } from "./Hand";
import { Title } from "./Title";

export function WaveBack() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(wave.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = mail("Hi Wave");
    }
  };
  return (
    <section className="back cut" id="hi">
      <Title as="h2" lines={["Wave", "back."]} className="back__title" />
      <Hand gesture="five" x={0} zoom={0.94} greets wavesBack small={{ x: 0, zoom: 0.62 }} />
      <div className="back__say">
        {wave.whatsapp && <a className="btn btn--big" href={chat("Hi Wave. ")}>WhatsApp me</a>}
        {wave.call && <a className={wave.whatsapp ? "btn" : "btn btn--big"} href={wave.call}>Book a call</a>}
        <a className={wave.whatsapp || wave.call ? "btn btn--quiet" : "btn btn--big"} href={mail("Hi Wave")}>Email me</a>
        {!wave.whatsapp && !wave.call && (
          <button className="btn btn--quiet" onClick={copy}>
            <span aria-live="polite">{copied ? "Copied" : "Copy my address"}</span>
          </button>
        )}
      </div>
      <Clock />
      <footer className="foot">
        <span>Open to full-time roles, contract work and collaborations</span>
        <span className="foot__links">
          <a href={wave.behance}>Behance</a>
          <a href={wave.github}>GitHub</a>
          <a href={wave.youtube}>YouTube</a>
        </span>
      </footer>
    </section>
  );
}
