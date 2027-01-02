import { wave, work } from "@/data/wave";

/** the address the domain settles on. The bare one redirects here, and link previews can trip over that */
export const SITE_URL = "https://www.wavedidwhat.com";

/**
 * Search snippets get cut around 155 characters, so the sentence that matters
 * goes first. Written to read as a person describing their work, not as a
 * keyword list.
 */
export const DESCRIPTION =
  "Got a product idea, or one that's stuck half-built? I'm Wave, a product engineer and technical lead in Lagos. Let's get it live.";

export const TITLE = "Wave · Product engineer and technical lead";

/** structured data, so search engines can render an entity rather than a page */
export function personJsonLd() {
  const projects = work.map((w) => ({
    "@type": "CreativeWork",
    name: w.name,
    description: w.line,
    url: `${SITE_URL}/work/${w.slug}`,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: wave.name,
    url: SITE_URL,
    email: `mailto:${wave.email}`,
    jobTitle: ["Product Engineer", "Technical Lead"],
    description: DESCRIPTION,
    homeLocation: { "@type": "City", name: "Lagos" },
    sameAs: [
      "https://github.com/Enochthedev",
      "https://youtube.com/@wavedidwhat",
      wave.behance,
    ],
    knowsAbout: [
      "Product engineering",
      "Technical leadership",
      "Product development",
      "Backend systems",
      "TypeScript",
      "Next.js",
      "Postgres",
      "Workflow automation",
      "Developer tooling",
    ],
    subjectOf: projects,
  };
}
