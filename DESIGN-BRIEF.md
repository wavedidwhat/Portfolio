# Design brief: Wave (personal site)

**In one line:** I'm Wave. I bring products to life, as a product engineer and technical lead.
**Audience:** anyone. Someone hiring, someone with an idea, someone just curious.

## Rules
- Lead with the product and the outcome, not with code or design as skills.
- This site is about Wave only. Don't name or link a studio.
- The name is **Wave**. "wavedidwhat" appears only where it is a real address (domain, email, channel).
- First person always. Never "Wave does...".
- Say whose work it is: mine, contract, or part of a team.
- Facts must match the repos. No invented users, numbers or quotes.

## The idea
**I bring products to life.** The hero is Michelangelo's *Creation of Adam* (public domain) as a paper cutout. The product's arm is only a dotted "cut here" outline; when my finger reaches it, it gets printed. After that one hand, in the same print, tells the rest: it counts projects on its fingers, changes gesture for what the visitor needs, and asks them to wave back.
How the pictures were made: `tools/cutouts/`.

## Look
- One colour owns the site: indigo `#2A4190`, with a pale (`#D5DDEC`, `#F4F6FA`) and a dark (`#121830`) of the same hue. No accent colour. Only the hand and the products are anything else.
- Anybody (display, very wide) and Schibsted Grotesk (text)
- **Cut paper, never 3D.** Everything pictorial is one-ink dot print (`#121830` on `#F4F6FA`), scissored out with a paper edge and a flat shadow, moved in steps like stop motion.
- Work sits on tilted devices: neutral slate on the home page, the project's own colour on its own page. No product screen yet means no made-up screen: Ișę gets a billboard.

## Editing
- All copy and projects: `data/wave.ts`
- How it should read: the visitor's problem first, then what changes for them. Words they'd use out loud, no technical terms outside "Built with". Only facts we can point at. Every page ends by asking for a call.

## Open

## Decisions, 25 December 2026 (these win over anything above)
- No sea. Hands come up from the edge of the page. One hand counts; nothing holds the products.
- Pages are torn sheets that slide over each other. Scrolling is otherwise normal: nothing expands, nothing moves sideways.
- One exception, used once: after the fifth project the page itself scrunches into a ball and drops, and the list is underneath.
- The other projects are a list that can grow for ever: one entry each in data/wave.ts, which makes both its row and its page. Logos are stickers in the site's ink and take their own colours when pointed at (`tools/cutouts/stickers.py`). No logo yet: the sticker is cut from the project's old print. The project's own page shows the product on its devices, like the main five (`brand`, `shot`, `phone`; add a `note` when the data in the screens is made up). Without screens it falls back to the print.
- Every project page has "Back to my work" on screen the whole way down. It returns to the spot the project was opened from; Escape does the same.
- "About" is newspaper clippings in Old Standard.
- The share image is a business card, passed between the two hands (`tools/cutouts/card.mjs`).
- Few "I"s outside the introduction. Project headlines give the problem, then the answer.
- No photo. The hands are the face.
- Restraint: don't add another effect without taking one out.
