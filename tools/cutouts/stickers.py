"""Die-cut stickers for the list: each product's logo with a paper edge, in the site's one ink and in its own colours.
A product with no logo gets a cutting from its old print instead.

python3 tools/cutouts/stickers.py <folder of square logo PNGs with clear backgrounds>
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

OUT = Path(__file__).parents[2] / "public/wave"
INK, PAPER = np.array([18, 24, 48.0]), np.array([244, 246, 250.0])
S, EDGE = 480, 20
# where to cut each print: centre x, centre y, half the width, as fractions of its width
CUTS = {"giga": (0.80, 0.47, 0.17), "wedding": (0.36, 0.52, 0.27), "tiximo": (0.47, 0.30, 0.30), "hq": (0.50, 0.20, 0.27)}


def cut(rgb, a, name):
    """paper edge around the shape, a little uneven as scissors are"""
    n = nd.gaussian_filter(np.random.default_rng(7).normal(size=a.shape), 26)
    far = nd.distance_transform_edt(a < 0.5) + n / n.std() * 2.2
    paper = nd.gaussian_filter((nd.binary_fill_holes(far < EDGE)).astype(float), 0.8)[..., None]
    a = a[..., None]
    for kind, col in (("", rgb), ("-ink", None)):
        if col is None:
            lum = (rgb * [0.299, 0.587, 0.114]).sum(-1, keepdims=True) / 255
            seen = lum[a[..., 0] > 0.9]
            lo, hi = np.percentile(seen, [2, 98])
            # a logo in one flat colour is all ink
            t = np.clip((lum - lo) / (hi - lo), 0, 1) if hi - lo > 0.12 else np.zeros_like(lum)
            col = INK + (PAPER - INK) * t
        out = PAPER * (1 - a) + col * a
        im = Image.fromarray(np.dstack([out, paper * 255]).round().astype("uint8"), "RGBA")
        if not kind:
            im.save(OUT / f"logo-{name}.webp", quality=86, method=6)
        im.resize((176, 176), Image.LANCZOS).save(OUT / f"logo-{name}{kind or '-s'}.webp", quality=84, method=6)


for f in sorted(Path(sys.argv[1]).glob("*.png")):
    im = Image.open(f).convert("RGBA")
    im = im.crop(im.getchannel("A").getbbox())
    im.thumbnail((S - EDGE * 3, S - EDGE * 3), Image.LANCZOS)
    c = Image.new("RGBA", (S, S))
    c.paste(im, ((S - im.width) // 2, (S - im.height) // 2))
    v = np.asarray(c).astype(float)
    cut(v[..., :3], v[..., 3] / 255, f.stem)

for name, (cx, cy, r) in CUTS.items():
    im = Image.open(OUT / f"print-{name}.webp").convert("RGBA")
    base = Image.new("RGBA", im.size, tuple(int(v) for v in PAPER) + (255,))
    im = Image.alpha_composite(base, im).convert("RGB")
    w = im.width
    x, y, r = cx * w, cy * im.height, r * w
    k = S - EDGE * 3
    im = im.crop((int(x - r), int(y - r), int(x + r), int(y + r))).resize((k, k), Image.LANCZOS)
    rgb = np.full((S, S, 3), PAPER)
    o = (S - k) // 2
    rgb[o:o + k, o:o + k] = np.asarray(im)
    yy, xx = np.mgrid[:S, :S] - S / 2
    cut(rgb, (np.hypot(xx, yy) < k / 2).astype(float), name)
