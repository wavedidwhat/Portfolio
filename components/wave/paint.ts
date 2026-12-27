/** Copies what is on screen onto a canvas, straight away, so it can be used as a sheet of paper. */

const start = (vw: number, vh: number, dpr: number) => {
  const c = document.createElement("canvas");
  c.width = vw * dpr; c.height = vh * dpr;
  const x = c.getContext("2d")!;
  x.scale(dpr, dpr);
  return { c, x };
};
const shadow = (x: CanvasRenderingContext2D, dx: number, dy: number, dpr: number) => {
  x.shadowColor = "#12183059"; x.shadowOffsetX = dx * dpr; x.shadowOffsetY = dy * dpr;
};
const plain = (x: CanvasRenderingContext2D) => { x.shadowColor = "transparent"; };

/** a leaning tablet or phone: its real size is worked back from the box it fills */
function device(x: CanvasRenderingContext2D, el: HTMLElement, vw: number, dpr: number) {
  const img = el.querySelector("img");
  const b = el.getBoundingClientRect(), a = ((el.matches(".phone") ? 7 : 3) * Math.PI) / 180;
  const C = Math.cos(a), Si = Math.sin(a), D = C * C - Si * Si;
  const w = (b.width * C - b.height * Si) / D, h = (b.height * C - b.width * Si) / D;
  const cs = getComputedStyle(el), r = parseFloat(cs.borderTopLeftRadius) || 0, pad = parseFloat(cs.paddingTop) || 0;
  x.save();
  x.translate(b.left + b.width / 2, b.top + b.height / 2);
  x.rotate(a);
  const edge = Math.max(3, Math.min(7, vw * 0.0042));
  shadow(x, 14, 16, dpr); x.fillStyle = "#f4f6fa";
  x.beginPath(); x.roundRect(-w / 2 - edge, -h / 2 - edge, w + edge * 2, h + edge * 2, r + edge); x.fill(); plain(x);
  x.fillStyle = "#0b0b10"; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, r); x.fill();
  if (img?.complete && img.naturalWidth) {
    const iw = w - pad * 2, ih = h - pad * 2, s = Math.max(iw / img.naturalWidth, ih / img.naturalHeight);
    x.beginPath(); x.roundRect(-iw / 2, -ih / 2, iw, ih, Math.max(0, r - pad)); x.clip();
    x.drawImage(img, -iw / 2, -ih / 2, img.naturalWidth * s, img.naturalHeight * s);
  }
  x.restore();
}

/** words, each where it stands */
function words(x: CanvasRenderingContext2D, node: Text) {
  const s = getComputedStyle(node.parentElement!), range = document.createRange();
  x.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
  x.fillStyle = s.color;
  for (const m of node.data.matchAll(/\S+/g)) {
    range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
    const b = range.getBoundingClientRect(), t = x.measureText(m[0]);
    if (!b.width || b.bottom < 0 || b.top > window.innerHeight) continue;
    const up = t.fontBoundingBoxAscent, down = t.fontBoundingBoxDescent;
    x.save();
    x.translate(b.left, b.top + (b.height - up - down) / 2 + up);
    x.scale(b.width / t.width, 1);
    x.fillText(m[0], 0, 0);
    x.restore();
  }
}

/** One project's sheet: its colour, words, pictures, and the counting hand. */
export function paintSheet(sheet: HTMLElement, hand: HTMLImageElement | null, vw: number, vh: number, dpr: number) {
  const { c, x } = start(vw, vh, dpr);
  x.fillStyle = getComputedStyle(sheet).backgroundColor;
  x.fillRect(0, 0, vw, vh);
  sheet.querySelectorAll<HTMLElement>(".tablet, .phone").forEach((el) => device(x, el, vw, dpr));
  sheet.querySelectorAll<HTMLImageElement>(".did img").forEach((img) => {
    const b = img.getBoundingClientRect();
    if (img.complete && img.naturalWidth) x.drawImage(img, b.left, b.top, b.width, b.height);
  });
  const walk = document.createTreeWalker(sheet.querySelector(".did")!, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) words(x, walk.currentNode as Text);
  if (hand?.complete && hand.naturalWidth) {
    const b = hand.getBoundingClientRect();
    shadow(x, 8, 10, dpr); x.drawImage(hand, b.left, b.top, b.width, b.height); plain(x);
  }
  return c;
}

/** Whatever part of whatever page is on screen: colours, borders, pictures, line art and words. */
export function paintScreen(vw: number, vh: number, dpr: number) {
  const { c, x } = start(vw, vh, dpr);
  x.fillStyle = getComputedStyle(document.body).backgroundColor;
  x.fillRect(0, 0, vw, vh);

  type Clip = [number, number, number, number];
  // `at` is a place in the stack: a z-index and a turn for every layer it sits inside
  const jobs: { at: number[]; clip: Clip; fade: number; draw: () => void }[] = [];
  let turn = 0;
  const visit = (el: Element, layer: number[], clip: Clip, fade: number) => {
    if (el.matches("script, style, canvas, .fold")) return;
    const s = getComputedStyle(el);
    if (s.display === "none" || s.visibility === "hidden" || Number(s.opacity) < 0.05) return;
    fade *= Number(s.opacity);
    const b = el.getBoundingClientRect();
    if (s.zIndex !== "auto" || s.position === "fixed" || s.position === "sticky" || s.transform !== "none")
      layer = [...layer, parseInt(s.zIndex) || 0, turn++];
    const add = (draw: () => void) => jobs.push({ at: [...layer, 0, turn++], clip, fade, draw });
    const seen = b.width > 0 && b.height > 0 && b.bottom > 0 && b.top < vh && b.right > 0 && b.left < vw;

    if (el.matches(".tablet, .phone")) { if (seen) add(() => device(x, el as HTMLElement, vw, dpr)); return; }
    if (seen) {
      const r = Math.min(parseFloat(s.borderTopLeftRadius) || 0, b.width / 2, b.height / 2);
      const box = () => { x.beginPath(); x.roundRect(b.left, b.top, b.width, b.height, r); };
      const shades = s.backgroundImage.includes("gradient") ? s.backgroundImage.match(/(rgba?|oklab|oklch|color)\([^)]+\)/g) : null;
      if (shades && shades.length > 1) add(() => {
        const g = x.createLinearGradient(0, b.top, 0, b.bottom);
        g.addColorStop(0, shades[0]); g.addColorStop(1, shades.at(-1)!);
        x.fillStyle = g; box(); x.fill();
      });
      else if (!/, 0\)$|transparent/.test(s.backgroundColor)) add(() => { x.fillStyle = s.backgroundColor; box(); x.fill(); });
      const line = parseFloat(s.borderTopWidth) || 0;
      if (line && !/, 0\)$/.test(s.borderTopColor)) add(() => {
        x.strokeStyle = s.borderTopColor; x.lineWidth = line;
        if (parseFloat(s.borderLeftWidth)) box();
        else { x.beginPath(); x.moveTo(b.left, b.top + line / 2); x.lineTo(b.right, b.top + line / 2); }
        x.stroke();
      });
      if (el instanceof HTMLImageElement && el.complete && el.naturalWidth) add(() => {
        // keeps the picture's shape inside its box, as object-fit does
        const fit = s.objectFit, k = fit === "cover" || fit === "contain"
          ? Math[fit === "cover" ? "max" : "min"](b.width / el.naturalWidth, b.height / el.naturalHeight) : 0;
        const w = k ? el.naturalWidth * k : b.width, h = k ? el.naturalHeight * k : b.height;
        x.save(); box(); x.clip();
        x.drawImage(el, b.left + (b.width - w) / 2, b.top + (b.height - h) / 2, w, h);
        x.restore();
      });
      if (el instanceof SVGGeometryElement) add(() => {
        const m = el.getScreenCTM();
        if (!m) return;
        let p = new Path2D(el.getAttribute("d") ?? "");
        if (el instanceof SVGRectElement) {
          p = new Path2D();
          p.roundRect(el.x.baseVal.value, el.y.baseVal.value, el.width.baseVal.value, el.height.baseVal.value, el.rx.baseVal.value);
        }
        x.save();
        x.transform(m.a, m.b, m.c, m.d, m.e, m.f);
        if (s.fill !== "none") { x.fillStyle = s.fill; x.fill(p); }
        if (s.stroke !== "none") { x.strokeStyle = s.stroke; x.lineWidth = parseFloat(s.strokeWidth); x.lineCap = s.strokeLinecap as CanvasLineCap; x.lineJoin = s.strokeLinejoin as CanvasLineJoin; x.stroke(p); }
        x.restore();
      });
    }
    const inner: Clip = s.overflowX === "visible" ? clip
      : [Math.max(clip[0], b.left), Math.max(clip[1], b.top), Math.min(clip[2], b.right), Math.min(clip[3], b.bottom)];
    el.childNodes.forEach((n) => {
      if (n instanceof Element) visit(n, layer, inner, fade);
      else if (n instanceof Text && n.data.trim()) jobs.push({ at: [...layer, 0, turn++], clip: inner, fade, draw: () => words(x, n) });
    });
  };
  visit(document.body, [], [0, 0, vw, vh], 1);

  const order = (a: number[], b: number[]) => {
    for (let i = 0; i < a.length && i < b.length; i++) if (a[i] !== b[i]) return a[i] - b[i];
    return a.length - b.length;
  };
  jobs.sort((a, b) => order(a.at, b.at)).forEach(({ clip: [l, t, r, b], fade, draw }) => {
    if (r <= l || b <= t) return;
    x.save(); x.beginPath(); x.rect(l, t, r - l, b - t); x.clip(); x.globalAlpha = fade; draw(); x.restore();
  });
  return c;
}
