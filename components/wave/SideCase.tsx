import Link from "next/link";
import { also, type Side } from "@/data/wave";
import { Pasted } from "./Also";
import { Nav } from "./Nav";
import { Rail } from "./Rail";

/** A page for a project from the list. No screenshots: its old print, its logo, and how using it goes. */
export function SideCase({ side: a }: { side: Side }) {
  const next = also[(also.indexOf(a) + 1) % also.length];
  return (
    <>
      <Nav back={`/#also-${a.slug}`} />
      <main className="case">
        <header className="case__head case__head--side">
          <div>
            <p className="did__name">{a.name}</p>
            <h1>{a.did}</h1>
          </div>
          <Pasted side={a} />
        </header>
        <section className="spec">
          <p className="spec__say"><strong>{a.name}.</strong> {a.line}.</p>
          <div>
            <dl>
              <div><dt>Whose</dt><dd>{a.whose}</dd></div>
              <div><dt>My part</dt><dd>{a.part}</dd></div>
              <div><dt>Built with</dt><dd>{a.stack.join(", ")}</dd></div>
            </dl>
            {a.link && <a className="btn" href={a.link.href}>{a.link.label}</a>}
          </div>
        </section>
        <div className="rail--sticker">
          <Rail work={{ icon: `/wave/logo-${a.slug}-s.webp`, before: a.before, after: a.after }} />
        </div>
        <section className="steps">
          <h2>How it goes</h2>
          <ol>{a.steps.map((s) => <li key={s}><p>{s}</p></li>)}</ol>
        </section>
        <Link href={`/work/${next.slug}`} className="case__next">
          <span>And then?</span>
          <strong>{next.did}</strong>
        </Link>
      </main>
    </>
  );
}
