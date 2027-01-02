import Link from "next/link";
import { also, type Side } from "@/data/wave";
import { Pasted } from "./Also";
import { Ask } from "./Ask";
import { Nav } from "./Nav";
import { Rail } from "./Rail";
import { Stage } from "./Stage";

/** A page for a project from the list: the product on its devices, like the main five. One with nothing to show yet gets its old print. */
export function SideCase({ side: a }: { side: Side }) {
  const next = also[(also.indexOf(a) + 1) % also.length];
  const { shot, brand } = a;
  return (
    <>
      <Nav back={`/#also-${a.slug}`} />
      <main className="case">
        <header className="case__head case__head--side" data-plain={!!shot}>
          <div>
            <p className="did__name">{a.name}</p>
            <h1>{a.did}</h1>
          </div>
          {!shot && <Pasted side={a} />}
        </header>
        {shot && brand && (
          <>
            <Stage work={{ name: a.name, shot, brand, phone: a.phone }} wide />
            {a.note && <p className="case__note">{a.note}</p>}
          </>
        )}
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
        <Ask about={a.name} />
        <Link href={`/work/${next.slug}`} className="case__next">
          <span>And then?</span>
          <strong>{next.did}</strong>
        </Link>
      </main>
    </>
  );
}
