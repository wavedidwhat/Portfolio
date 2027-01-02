import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Ask } from "@/components/wave/Ask";
import { Film } from "@/components/wave/Film";
import { Hand } from "@/components/wave/Hand";
import { Nav } from "@/components/wave/Nav";
import { Rail } from "@/components/wave/Rail";
import { Stage } from "@/components/wave/Stage";
import { SideCase } from "@/components/wave/SideCase";
import { also, work } from "@/data/wave";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => [...work, ...also].map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = [...work, ...also].find((x) => x.slug === slug);
  if (!w) return {};
  return {
    title: w.name,
    description: w.line,
    alternates: { canonical: `/work/${w.slug}` },
    openGraph: { title: w.did, description: w.line, url: `/work/${w.slug}`, images: ["/opengraph-image.png"] },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const side = also.find((x) => x.slug === slug);
  if (side) return <SideCase side={side} />;
  const i = work.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const w = work[i];
  const next = work[(i + 1) % work.length];

  return (
    <>
      <Nav back={`/#did-${w.slug}`} />
      <main className="case">
        <header className="case__head">
          <Hand gesture={w.count} x={0.31} zoom={0.94} small={{ x: 0.12, zoom: 1 }} />
          <div>
            <p className="did__name">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={w.icon} alt="" width={36} height={36} />
              {w.name}
            </p>
            <h1>{w.did}</h1>
          </div>
        </header>
        <Stage work={w} wide />
        <section className="spec">
          <p className="spec__say"><strong>{w.name}.</strong> {w.line}</p>
          <div>
            <dl>
              <div><dt>My part</dt><dd>{w.role}</dd></div>
              <div><dt>Status</dt><dd>{w.status}</dd></div>
              <div><dt>Built with</dt><dd>{w.stack.join(", ")}</dd></div>
              {w.cases && (
                <div>
                  <dt>Case study</dt>
                  <dd className="spec__cases">{w.cases.map((c) => <a key={c.href} href={c.href}>{c.label}</a>)}</dd>
                </div>
              )}
            </dl>
            {w.link && <a className="btn" href={w.link.href}>{w.link.label}</a>}
          </div>
        </section>
        <Rail work={w} />
        {w.film && <Film film={w.film} />}
        <div className="case__story">
          {w.story.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <div>{s.body.map((p) => <p key={p}>{p}</p>)}</div>
            </section>
          ))}
        </div>
        <Ask about={w.name} />
        <Link href={`/work/${next.slug}`} className="case__next">
          <span>And then?</span>
          <strong>{next.did}</strong>
        </Link>
      </main>
    </>
  );
}
