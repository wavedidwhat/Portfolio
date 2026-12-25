import { Also } from "@/components/wave/Also";
import { Count } from "@/components/wave/Count";
import { Hero } from "@/components/wave/Hero";
import { Nav } from "@/components/wave/Nav";
import { Needs } from "@/components/wave/Needs";
import { OldLinks } from "@/components/wave/OldLinks";
import { WaveBack } from "@/components/wave/WaveBack";
import { clippings } from "@/data/wave";

export default function Page() {
  return (
    <>
      <OldLinks />
      <Nav />
      <main>
        <Hero />
        <Count />
        <Also />
        <section className="who cut" id="who" aria-labelledby="who-title">
          <h2 id="who-title">From sketch to launch day.</h2>
          <div className="who__board">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/wave/print-launch.webp" srcSet="/wave/print-launch-s.webp 646w, /wave/print-launch.webp 1292w" sizes="(max-width: 760px) 50vw, 62vw" alt="A crew building a wooden ship on the beach, while people sit and watch" width={1731} height={1152} loading="lazy" />
              <figcaption>Winslow Homer, &ldquo;Ship-Building, Gloucester Harbor&rdquo;, 1873</figcaption>
            </figure>
            {clippings.map((c) => (
              <article key={c.title}>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <Needs />
        <WaveBack />
      </main>
    </>
  );
}
