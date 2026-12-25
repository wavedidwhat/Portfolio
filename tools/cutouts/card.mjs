/**
 * The share image: Michelangelo's two hands passing my business card.
 * Run the site, then: PLAYWRIGHT=/path/to/playwright-core node tools/cutouts/card.mjs [url]
 * It borrows the site's own fonts, colours and mark, and writes app/opengraph-image.png.
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? "playwright-core");
const out = fileURLToPath(new URL("../../app/opengraph-image.png", import.meta.url));
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
// only its styles are wanted; its scripts would draw the page back over the card
await page.route("**/*.js*", (r) => r.abort());
await page.goto(process.argv[2] ?? "http://localhost:3000");

await page.evaluate(() => {
  const mark = document.querySelector(".nav__home").innerHTML;
  const rays = Array.from({ length: 22 }, (_, i) =>
    `<path d="${i % 2 ? "M-7 -330 L0 -640 L7 -330Z" : "M-6 -330 L0 -500 L6 -330Z"}" transform="rotate(${(i * 360) / 22 + 5})"/>`).join("");
  document.body.innerHTML = `
    <style>
      body { margin: 0; }
      .og { position: fixed; inset: 0; overflow: hidden; background: var(--wave); font-family: var(--text); }
      .og > * { position: absolute; }
      .og .rays { left: 600px; top: 315px; overflow: visible; fill: #f4f6fa; opacity: .16; }
      .og .card { left: 262px; top: 122px; width: 676px; height: 386px; box-sizing: border-box; padding: 40px 46px 0;
        background: var(--cloth); color: var(--ink); transform: rotate(-3deg); box-shadow: 14px 16px 0 #12183066;
        display: flex; flex-direction: column; }
      .og .top { display: flex; justify-content: space-between; align-items: flex-start; }
      .og .name { font: 900 136px/.8 var(--display); font-variation-settings: "wdth" 122; letter-spacing: -.045em; color: var(--wave); margin-left: -5px; }
      .og .mark, .og .mark svg, .og .mark img { width: 66px; height: 66px; color: var(--wave); }
      .og .role { font-size: 31px; line-height: 1.2; font-weight: 700; margin: 30px 0 0; }
      .og .line { font-size: 27px; line-height: 1.3; margin: 6px 0 0; }
      .og .reach-me { margin: auto -46px 0; padding: 0 54px; height: 76px; background: var(--ink); color: var(--cloth); display: flex; align-items: center; justify-content: space-between; font-size: 25px; font-weight: 600; }
      .og img.arm { filter: drop-shadow(8px 10px 0 #12183059); }
      .og .plan { width: 1010px; left: ${282 - 1010 * 0.986}px; top: ${392 - 356 * 0.372}px; }
      .og .maker { width: 800px; left: ${900 - 800 * 0.0166}px; top: ${268 - 400 * 0.673}px; }
    </style>
    <div class="og">
      <svg class="rays" width="1" height="1">${rays}</svg>
      <div class="card">
        <div class="top"><div class="name">Wave</div><div class="mark">${mark}</div></div>
        <p class="role">Product engineer and technical lead</p>
        <p class="line">I bring products to life.</p>
        <div class="reach-me"><span>wavedidwhat.com</span><span>wavedidwhat@gmail.com</span></div>
      </div>
      <img class="arm plan" src="/wave/arm-plan.webp"><img class="arm maker" src="/wave/arm-maker.webp">
    </div>`;
  return Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]).then(() => {});
});
await page.waitForTimeout(400);
await page.screenshot({ path: out });
await browser.close();
