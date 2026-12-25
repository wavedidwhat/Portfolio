"""Phone-sized copies of the art (name-s.webp). Run from the repo root after changing a picture."""
from PIL import Image
import glob

for path in glob.glob("public/wave/*.webp"):
    if path.endswith("-s.webp"):
        continue
    im = Image.open(path)
    thumb = "/print-" in path and "launch" not in path
    w = 216 if thumb else im.width // 2
    im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(path[:-5] + "-s.webp", quality=55, method=6)
