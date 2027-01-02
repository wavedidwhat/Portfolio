import { mail, wave } from "@/data/wave";

/** What a project's page asks for, once it has made its case. */
export function Ask({ about }: { about: string }) {
  return (
    <section className="ask" aria-labelledby="ask-title">
      <h2 id="ask-title">Got something that needs building?</h2>
      <p>Tell me where you are with it. Fifteen minutes is enough to start.</p>
      <div className="row">
        <a className="btn" href={wave.call}>Book a call</a>
        <a className="btn btn--quiet" href={mail(`I saw ${about}`)}>Email me</a>
      </div>
    </section>
  );
}
