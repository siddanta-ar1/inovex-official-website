"""
Generates branded demo imagery for slots that have no real photograph yet.

Deliberately synthetic rather than stock-sourced: these are placeholders that
should be obviously provisional to whoever swaps them out, and they carry no
licensing question. Each is a brand-coloured field with soft blobs and a label,
so a section reads as designed rather than broken while the real asset is
pending.

Run:  python3 scripts/gen-demo-images.py
"""
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import pathlib, math

OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "demo"
OUT.mkdir(parents=True, exist_ok=True)

INK = (22, 25, 32)
PALETTE = {
    "primary":   ((0, 174, 239),  (0, 92, 140)),
    "secondary": ((0, 169, 79),   (0, 88, 46)),
    "tertiary":  ((103, 64, 165), (52, 30, 88)),
    "accent":    ((241, 93, 34),  (140, 48, 12)),
    "ink":       ((40, 46, 60),   (16, 18, 24)),
}


def font(size):
    for path in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/TTF/DejaVuSans-Bold.ttf",
    ):
        if pathlib.Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def gradient(size, top, bottom):
    """Vertical gradient base — cheap and reads as depth once blobs land on it."""
    w, h = size
    base = Image.new("RGB", (1, h))
    px = base.load()
    for y in range(h):
        t = y / max(h - 1, 1)
        px[0, y] = tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
    return base.resize((w, h), Image.BILINEAR)


def blobs(img, colour, count, seed):
    """Soft out-of-focus shapes. Drawn oversized then blurred so the edges are
    genuinely soft rather than a visible circle with a feathered rim."""
    w, h = img.size
    layer = Image.new("RGB", (w, h), (0, 0, 0))
    d = ImageDraw.Draw(layer)
    for i in range(count):
        a = seed * 97 + i * 131
        cx = (a * 7919 % 1000) / 1000 * w
        cy = (a * 6271 % 1000) / 1000 * h
        r = (0.18 + ((a * 3571 % 1000) / 1000) * 0.30) * min(w, h)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=colour)
    layer = layer.filter(ImageFilter.GaussianBlur(radius=min(w, h) * 0.10))
    return Image.blend(img, Image.blend(img, layer, 0.55), 0.75)


def label(img, text, sub=None):
    w, h = img.size
    d = ImageDraw.Draw(img, "RGBA")
    f = font(max(18, int(min(w, h) * 0.085)))
    tw = d.textbbox((0, 0), text, font=f)
    tx = (w - (tw[2] - tw[0])) / 2
    ty = (h - (tw[3] - tw[1])) / 2 - (int(min(w, h) * 0.05) if sub else 0)
    # A soft plate behind the type keeps it legible over any blob arrangement.
    pad = int(min(w, h) * 0.045)
    d.rounded_rectangle(
        [tx - pad, ty - pad, tx + (tw[2] - tw[0]) + pad, ty + (tw[3] - tw[1]) + pad],
        radius=pad, fill=(0, 0, 0, 60),
    )
    d.text((tx, ty), text, font=f, fill=(255, 255, 255, 235))
    if sub:
        fs = font(max(12, int(min(w, h) * 0.045)))
        sb = d.textbbox((0, 0), sub, font=fs)
        d.text(((w - (sb[2] - sb[0])) / 2, ty + (tw[3] - tw[1]) + pad * 1.8),
               sub, font=fs, fill=(255, 255, 255, 170))
    return img


def make(name, size, key, text, sub=None, seed=1):
    top, bottom = PALETTE[key]
    img = gradient(size, top, bottom)
    img = blobs(img, bottom, 4, seed)
    img = label(img, text, sub)
    path = OUT / name
    img.save(path, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"  {name:32} {size[0]}x{size[1]}  {path.stat().st_size/1024:6.0f} KB")


WIDE = (1600, 900)
FOUR3 = (1200, 900)
SQ = (800, 800)

print("wide 16:9")
for i, (n, k, t) in enumerate([
    ("demo-community-16x9.jpg", "primary",   "Community"),
    ("demo-workshop-16x9.jpg",  "secondary", "Workshops"),
    ("demo-hackathon-16x9.jpg", "accent",    "Hackathons"),
    ("demo-lab-16x9.jpg",       "tertiary",  "Research Lab"),
    ("demo-mentoring-16x9.jpg", "ink",       "Mentoring"),
    ("demo-showcase-16x9.jpg",  "primary",   "Showcase"),
]):
    make(n, WIDE, k, t, "demo image", seed=i + 1)

print("four-three 4:3")
for i, (n, k, t) in enumerate([
    ("demo-career-4x3.jpg",    "primary",   "Career"),
    ("demo-research-4x3.jpg",  "tertiary",  "Research"),
    ("demo-services-4x3.jpg",  "secondary", "Services"),
    ("demo-projects-4x3.jpg",  "accent",    "Projects"),
]):
    make(n, FOUR3, k, t, "demo image", seed=i + 11)

print("square 1:1")
for i, (n, k, t) in enumerate([
    ("demo-event-1x1.jpg",   "primary",  "Event"),
    ("demo-project-1x1.jpg", "tertiary", "Project"),
]):
    make(n, SQ, k, t, "demo image", seed=i + 21)

print("avatars 1:1")
for i, t in enumerate(["A", "B", "C", "D"]):
    key = ["primary", "secondary", "tertiary", "accent"][i]
    make(f"demo-avatar-{t.lower()}.jpg", (400, 400), key, t, None, seed=i + 31)
