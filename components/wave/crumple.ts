/**
 * The page you are on, scrunched up. The folding was simulated once
 * (tools/cutouts/crumple.py); here the live page is copied onto that sheet.
 */
const VERT = `#version 300 es
in vec3 p; in vec2 uv; in vec3 n;
uniform vec2 size; uniform float loose, tall; uniform vec3 drop; // x, y, turn
out vec2 v; out vec3 N; out vec3 W;
void main(){
  vec3 q = p, m = n; v = uv;
  if (tall > .5) { q = vec3(-p.y, p.x, p.z); m = vec3(-n.y, n.x, n.z); v = vec2(1. - uv.y, uv.x); }
  float c = cos(drop.z), s = sin(drop.z);
  q.xy = mat2(c, s, -s, c) * q.xy; m.xy = mat2(c, s, -s, c) * m.xy;
  vec2 full = tall > .5 ? vec2(size.x, size.y / 1.6) : vec2(size.x / 1.6, size.y);
  float one = min(full.x, full.y) * 1.05;
  vec2 k = mix(full, vec2(one), loose);
  float w = 1. - q.z * .28;
  gl_Position = vec4((q.x * k.x + drop.x) / size.x * 2., -(q.y * k.y + drop.y) / size.y * 2., -q.z * .5 * w, w);
  N = m; W = vec3(q.xy, q.z);
}`;
const FRAG = `#version 300 es
precision highp float;
in vec2 v; in vec3 N; in vec3 W; uniform sampler2D page; uniform float k; out vec4 o;
void main(){
  vec3 f = normalize(cross(dFdx(W), dFdy(W))); if (f.z < 0.) f = -f;
  vec3 s = normalize(N); if (s.z < 0.) s = -s;
  vec3 n = normalize(mix(s, f, .72));
  vec3 L = normalize(vec3(-.5, -.62, .62));
  float lit = (dot(n, L) - L.z) * 1.15;
  // the deeper it sits in the folds, the darker
  lit -= smoothstep(.1, -.3, W.z) * .22 * smoothstep(.3, .8, k);
  lit *= smoothstep(0., .05, k);
  vec2 e = min(v, 1. - v);
  vec3 c = gl_FrontFacing ? texture(page, v).rgb : vec3(.93, .945, .975);
  if (gl_FrontFacing) c = mix(c, vec3(.957, .965, .98), (1. - smoothstep(.003, .005, min(e.x * 1.6, e.y))) * smoothstep(.0, .03, k));
  c = lit > 0. ? mix(c, vec3(1.), lit * .42) : mix(c, vec3(.045, .06, .14), min(.86, -lit * .95));
  o = vec4(c, 1.);
}`;

export interface Crumple { snap(sheet: HTMLElement, hand: HTMLImageElement | null): void; draw(k: number): void; free(): void }

export async function createCrumple(canvas: HTMLCanvasElement): Promise<Crumple | null> {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!gl) return null;
  const res = await fetch("/wave/crumple.bin");
  if (!res.ok) return null;
  const raw = await res.arrayBuffer();
  const [np, nt, frames] = new Uint16Array(raw, 0, 4);
  const tri = new Uint16Array(raw, 8, nt * 3);
  const all = new Int16Array(raw, 8 + nt * 6, np * 3 * frames);

  const prog = gl.createProgram()!;
  for (const [t, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(t)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(prog)); return null; }
  gl.useProgram(prog);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const loc = { size: u("size"), loose: u("loose"), tall: u("tall"), drop: u("drop"), k: u("k") };
  const pos = new Float32Array(np * 3), nor = new Float32Array(np * 3), uv = new Float32Array(np * 2);
  for (let i = 0; i < np; i++) {
    uv[i * 2] = all[i * 3] / 32000 + 0.5;
    uv[i * 2 + 1] = all[i * 3 + 1] / 20000 + 0.5;
  }
  const attr = (name: string, n: number, data: Float32Array) => {
    const b = gl.createBuffer(), a = gl.getAttribLocation(prog, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, n, gl.FLOAT, false, 0, 0);
    return b;
  };
  const bp = attr("p", 3, pos), bn = attr("n", 3, nor);
  attr("uv", 2, uv);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, tri, gl.STATIC_DRAW);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.enable(gl.DEPTH_TEST);

  let vw = 1, vh = 1;
  return {
    snap(sheet, hand) {
      vw = canvas.clientWidth; vh = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = vw * dpr; canvas.height = vh * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, copyPage(sheet, hand, vw, vh, dpr));
    },
    draw(k) {
      // most of the way it folds, then the ball drops off the page
      const fold = Math.min(1, k / 0.8), fall = Math.max(0, (k - 0.78) / 0.22);
      const at = fold * (frames - 1), a = Math.min(frames - 2, Math.floor(at)), t = at - a;
      for (let i = 0, A = a * np * 3, B = A + np * 3; i < np * 3; i++) pos[i] = (all[A + i] * (1 - t) + all[B + i] * t) / 20000;
      nor.fill(0);
      for (let i = 0; i < tri.length; i += 3) {
        const p = tri[i] * 3, q = tri[i + 1] * 3, r = tri[i + 2] * 3;
        const x1 = pos[q] - pos[p], y1 = pos[q + 1] - pos[p + 1], z1 = pos[q + 2] - pos[p + 2];
        const x2 = pos[r] - pos[p], y2 = pos[r + 1] - pos[p + 1], z2 = pos[r + 2] - pos[p + 2];
        const x = y1 * z2 - z1 * y2, y = z1 * x2 - x1 * z2, z = x1 * y2 - y1 * x2;
        for (const j of [p, q, r]) { nor[j] += x; nor[j + 1] += y; nor[j + 2] += z; }
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);
      gl.bindBuffer(gl.ARRAY_BUFFER, bn); gl.bufferSubData(gl.ARRAY_BUFFER, 0, nor);
      gl.uniform2f(loc.size, vw, vh);
      gl.uniform1f(loc.tall, vh > vw ? 1 : 0);
      gl.uniform1f(loc.loose, fold * fold * (3 - 2 * fold));
      gl.uniform1f(loc.k, fold);
      gl.uniform3f(loc.drop, fall * vw * 0.07, fall * fall * vh * 1.05 - Math.sin(Math.min(1, fall * 2) * Math.PI) * vh * 0.03, fold * 0.12 + fall * 1.1);
      gl.frontFace(gl.CW);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, tri.length, gl.UNSIGNED_SHORT, 0);
    },
    free() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}

/** Draws what is on screen: the sheet's colour, its words where they stand, its pictures, and the counting hand. */
function copyPage(sheet: HTMLElement, hand: HTMLImageElement | null, vw: number, vh: number, dpr: number) {
  const c = document.createElement("canvas");
  c.width = vw * dpr; c.height = vh * dpr;
  const x = c.getContext("2d")!;
  x.scale(dpr, dpr);
  const style = getComputedStyle(sheet);
  x.fillStyle = style.backgroundColor;
  x.fillRect(0, 0, vw, vh);

  const shadow = (dx: number, dy: number) => { x.shadowColor = "#12183059"; x.shadowOffsetX = dx * dpr; x.shadowOffsetY = dy * dpr; };
  const plain = () => { x.shadowColor = "transparent"; };
  // devices lean, so their real size is worked back from the box they fill
  sheet.querySelectorAll<HTMLElement>(".tablet, .phone").forEach((el) => {
    const img = el.querySelector("img");
    const b = el.getBoundingClientRect(), a = ((el.matches(".phone") ? 7 : 3) * Math.PI) / 180;
    const C = Math.cos(a), Si = Math.sin(a), D = C * C - Si * Si;
    const w = (b.width * C - b.height * Si) / D, h = (b.height * C - b.width * Si) / D;
    const cs = getComputedStyle(el), r = parseFloat(cs.borderTopLeftRadius) || 0, pad = parseFloat(cs.paddingTop) || 0;
    x.save();
    x.translate(b.left + b.width / 2, b.top + b.height / 2);
    x.rotate(a);
    const edge = Math.max(3, Math.min(7, vw * 0.0042));
    shadow(14, 16); x.fillStyle = "#f4f6fa";
    x.beginPath(); x.roundRect(-w / 2 - edge, -h / 2 - edge, w + edge * 2, h + edge * 2, r + edge); x.fill(); plain();
    x.fillStyle = "#0b0b10"; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, r); x.fill();
    if (img?.complete && img.naturalWidth) {
      const iw = w - pad * 2, ih = h - pad * 2, s = Math.max(iw / img.naturalWidth, ih / img.naturalHeight);
      const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
      x.beginPath(); x.roundRect(-iw / 2, -ih / 2, iw, ih, Math.max(0, r - pad)); x.clip();
      x.drawImage(img, -iw / 2, -ih / 2, dw, dh);
    }
    x.restore();
  });
  sheet.querySelectorAll<HTMLImageElement>(".did img").forEach((img) => {
    const b = img.getBoundingClientRect();
    if (img.complete && img.naturalWidth) x.drawImage(img, b.left, b.top, b.width, b.height);
  });

  const walk = document.createTreeWalker(sheet.querySelector(".did")!, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  while (walk.nextNode()) {
    const node = walk.currentNode as Text, s = getComputedStyle(node.parentElement!);
    x.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    x.fillStyle = s.color;
    for (const m of node.data.matchAll(/\S+/g)) {
      range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
      const b = range.getBoundingClientRect(), t = x.measureText(m[0]);
      if (!b.width) continue;
      const up = t.fontBoundingBoxAscent, down = t.fontBoundingBoxDescent;
      x.save();
      x.translate(b.left, b.top + (b.height - up - down) / 2 + up);
      x.scale(b.width / t.width, 1);
      x.fillText(m[0], 0, 0);
      x.restore();
    }
  }
  if (hand?.complete && hand.naturalWidth) {
    const b = hand.getBoundingClientRect();
    shadow(8, 10); x.drawImage(hand, b.left, b.top, b.width, b.height); plain();
  }
  return c;
}
