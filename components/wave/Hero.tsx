"use client";

import { useState } from "react";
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
          AI can write the code. I&nbsp;work out what&apos;s worth building, make the hard calls,
          and stick around when it breaks.
        </p>
        <div className="row">
          <a className="btn" href="#work">See the work</a>
          <a className="btn btn--quiet" href="#needs">Tell me what you need</a>
        </div>
      </div>
      <p className="hero__hint" aria-hidden="true">
        {touches === 0 ? "Go on, close the gap." : "It's alive."}
      </p>
    </section>
  );
}
