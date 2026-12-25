"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { chat, mail, needs, wave } from "@/data/wave";
import { Hand } from "./Hand";

export function Needs() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = needs[at];

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (at + step + needs.length) % needs.length;
    setAt(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="needs cut" id="needs" aria-labelledby="needs-title">
      <Hand gesture={n.gesture} next={needs.map((x) => x.gesture)} x={0.3} zoom={0.92} small={{ x: 0.12, zoom: 1 }} />
      <div className="needs__body">
        <h2 id="needs-title">Enough about me. What&apos;s going on with you?</h2>
        <div className="needs__asks" role="tablist" aria-label="Your situation" aria-orientation="vertical" onKeyDown={onKey}>
          {needs.map((x, i) => (
            <button key={x.id} role="tab" id={`ask-${x.id}`} aria-selected={i === at} aria-controls="answer"
              tabIndex={i === at ? 0 : -1} ref={(el) => { tabs.current[i] = el; }} onClick={() => setAt(i)}>
              {x.ask}
            </button>
          ))}
        </div>
        <div className="needs__answer" role="tabpanel" id="answer" aria-labelledby={`ask-${n.id}`} key={n.id}>
          <p className="needs__say">{n.answer}</p>
          <p className="needs__proof">
            {n.proof}{" "}
            {n.proofLink && <Link href={n.proofLink.href}>{n.proofLink.label}</Link>}
          </p>
          <div className="row">
            <a className="btn" href={wave.whatsapp ? chat(`Hi Wave. ${n.ask}.`) : mail(n.subject)}>{n.cta}</a>
            {wave.call && <a className="btn btn--quiet" href={wave.call}>Book a call</a>}
            {wave.whatsapp && <a className="needs__mail" href={mail(n.subject)}>or email me</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
