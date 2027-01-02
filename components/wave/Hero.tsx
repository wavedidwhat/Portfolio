"use client";

import { useState } from "react";
import { wave } from "@/data/wave";
import { Reach } from "./Reach";
import { Title } from "./Title";

/** The Creation of Adam, recast: the product is waiting, and I bring it to life. */
export function Hero() {
  const [touches, setTouches] = useState(0);
  return (
    <section className="hero" id="top">
      <Reach onTouch={() => setTouches((n) => n + 1)} />
      <Title lines={["I bring", "products", "to life."]} className="hero__title" />
      <div className="hero__say">
        <p>
          Hi, I&apos;m Wave. <strong>Product engineer and technical lead.</strong>{" "}
          I&nbsp;take ideas from &ldquo;what&nbsp;if&rdquo; to &ldquo;it&apos;s&nbsp;live&rdquo;.
        </p>
        <p>
          Got an idea, or something half-built and stuck? AI can write the code. It won&apos;t tell you
          you&apos;re building the wrong thing. I&nbsp;will, and I&apos;ll still be here when it breaks.
        </p>
        <div className="row">
          <a className="btn" href={wave.call}>Book a 15-minute call</a>
          <a className="btn btn--quiet" href="#work">See the work</a>
        </div>
      </div>
      <p className="hero__hint" aria-hidden="true">
        {touches === 0 ? "Go on, close the gap." : "It's alive."}
      </p>
    </section>
  );
}
