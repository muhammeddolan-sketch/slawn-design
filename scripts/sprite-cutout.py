"""Convert isolated object images into clean transparent PNG sprites.

Two modes:
1. Opaque objects (default — flood-fill): Edge-seeded BFS flood-fill on a solid white/uniform
   background with soft edge feathering. Preserves interior white highlights.
   NOT suitable for semi-transparent glass/water objects (use difference matting or CSS/SVG instead).
2. Semi-transparent objects (--black-src — difference matting): Given the same object rendered on
   pure white (src) and pure black (--black-src), recovers true per-pixel partial alpha.
   The two images MUST be pixel-aligned (black = background edit of the white image);
   two separate generations are rejected by an alignment check.

Usage:
    # Opaque sprite (fish, character, icon on white background):
    python scripts/sprite-cutout.py input_white.jpg output.png --max-size 360 --tol 24

    # Semi-transparent sprite (glass, water, bubble on white + black backgrounds):
    python scripts/sprite-cutout.py input_white.jpg output.png --black-src input_black.jpg --max-size 512
"""

import argparse
from collections import deque
from pathlib import Path
from PIL import Image


def cutout_opaque_floodfill(src: Path, dst: Path, max_size: int = 360, tol: float = 24.0) -> tuple[int, int]:
    im = Image.open(src).convert("RGBA")
    w, h = im.size
    px = im.load()

    corners = [px[0, 0], px[w - 1, 0], px[0, h - 1], px[w - 1, h - 1]]
    bg_r = sum(c[0] for c in corners) / 4.0
    bg_g = sum(c[1] for c in corners) / 4.0
    bg_b = sum(c[2] for c in corners) / 4.0

    visited = [[False] * w for _ in range(h)]
    q: deque[tuple[int, int]] = deque()
    for x in range(w):
        q.append((x, 0))
        q.append((x, h - 1))
    for y in range(h):
        q.append((0, y))
        q.append((w - 1, y))

    soft_limit = tol * 2.2
    while q:
        x, y = q.popleft()
        if x < 0 or x >= w or y < 0 or y >= h or visited[y][x]:
            continue
        r, g, b, _a = px[x, y]
        dist = ((bg_r - r) ** 2 + (bg_g - g) ** 2 + (bg_b - b) ** 2) ** 0.5
        if dist <= tol:
            visited[y][x] = True
            px[x, y] = (r, g, b, 0)
            q.append((x + 1, y))
            q.append((x - 1, y))
            q.append((x, y + 1))
            q.append((x, y - 1))
        elif dist <= soft_limit:
            visited[y][x] = True
            a = (dist - tol) / (soft_limit - tol)
            # Un-premultiply: remove the background colour mixed into edge pixels (prevents white halo).
            fix = lambda c, bg: int(max(0, min(255, (c - (1 - a) * bg) / max(a, 1e-3))))
            px[x, y] = (fix(r, bg_r), fix(g, bg_g), fix(b, bg_b), max(0, min(255, int(255 * a))))

    # Defringe: anti-aliased rim pixels next to transparency still carry background colour.
    # Two passes: each rim pixel takes the colour of its most object-like (farthest from bg) neighbour.
    for _ in range(2):
        updates = []
        for y in range(1, h - 1):
            for x in range(1, w - 1):
                if px[x, y][3] == 0:
                    continue
                nb = [px[x + dx, y + dy] for dx in (-1, 0, 1) for dy in (-1, 0, 1) if dx or dy]
                if not any(n[3] == 0 for n in nb):
                    continue
                best = max((n for n in nb if n[3] > 0), default=None,
                           key=lambda n: (bg_r - n[0]) ** 2 + (bg_g - n[1]) ** 2 + (bg_b - n[2]) ** 2)
                if best is None:  # isolated speck (JPEG noise): drop it
                    best = (0, 0, 0, 0)
                    updates.append((x, y, best, True))
                    continue
                updates.append((x, y, best, False))
        for x, y, best, drop in updates:
            px[x, y] = (0, 0, 0, 0) if drop else (best[0], best[1], best[2], px[x, y][3])

    return _finalize_save(im, dst, max_size)


def cutout_difference_matting(white_src: Path, black_src: Path, dst: Path, max_size: int = 512) -> tuple[int, int]:
    im_w = Image.open(white_src).convert("RGB")
    im_b = Image.open(black_src).convert("RGB")
    if im_b.size != im_w.size:
        raise SystemExit(f"HATA: boyutlar farkli {im_w.size} vs {im_b.size}; ayni gorselin arka plan duzenlemesi gerekir.")
    # Alignment check: for a true pair W - B = (1 - alpha) * 255 is equal on all three channels.
    # Misaligned pixels give channel-inconsistent differences (e.g. white vs red = 55/225/225).
    def _bad(p, q):
        d = [p[i] - q[i] for i in range(3)]
        return max(d) - min(d) > 60 or min(d) < -30
    bad = sum(1 for p, q in zip(im_w.getdata(), im_b.getdata()) if _bad(p, q))
    if bad > 0.002 * im_w.size[0] * im_w.size[1]:
        raise SystemExit(f"HATA: siyah/beyaz render hizali degil ({bad} piksel). Iki ayri uretim kullanilamaz; CSS/SVG kullan.")

    w, h = im_w.size
    pw = im_w.load()
    pb = im_b.load()
    out = Image.new("RGBA", (w, h))
    po = out.load()

    for y in range(h):
        for x in range(w):
            rw, gw, bw = pw[x, y]
            rb, gb, bb = pb[x, y]
            # For pixel over white (W) and black (B): W - B = (1 - alpha) * 255
            diff = ((rw - rb) + (gw - gb) + (bw - bb)) / (3.0 * 255.0)
            alpha = max(0.0, min(1.0, 1.0 - diff))
            if alpha >= 0.96:  # JPEG noise: treat near-opaque as fully opaque
                alpha = 1.0
            if alpha <= 0.05:  # JPEG noise floor on the background
                po[x, y] = (0, 0, 0, 0)
            else:
                r = int(max(0, min(255, rb / alpha)))
                g = int(max(0, min(255, gb / alpha)))
                b = int(max(0, min(255, bb / alpha)))
                po[x, y] = (r, g, b, int(round(alpha * 255)))

    return _finalize_save(out, dst, max_size)


def _finalize_save(im: Image.Image, dst: Path, max_size: int) -> tuple[int, int]:
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    if max_size > 0:
        im.thumbnail((max_size, max_size), Image.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, "PNG")
    return im.size


def main() -> None:
    parser = argparse.ArgumentParser(description="Cut out background to transparent PNG sprite.")
    parser.add_argument("src", type=Path, help="Source image on solid white/light background")
    parser.add_argument("dst", type=Path, help="Output transparent PNG path")
    parser.add_argument("--black-src", type=Path, default=None, help="Optional matching render on pure black for semi-transparent alpha recovery")
    parser.add_argument("--max-size", type=int, default=360, help="Max width/height in pixels (0 = keep original)")
    parser.add_argument("--tol", type=float, default=24.0, help="Euclidean RGB tolerance for opaque flood-fill")
    args = parser.parse_args()

    if args.black_src:
        size = cutout_difference_matting(args.src, args.black_src, args.dst, max_size=args.max_size)
        mode = "difference-matting"
    else:
        size = cutout_opaque_floodfill(args.src, args.dst, max_size=args.max_size, tol=args.tol)
        mode = "opaque-floodfill"
    print(f"OK ({mode}): {args.dst} ({size[0]}x{size[1]})")


if __name__ == "__main__":
    main()
