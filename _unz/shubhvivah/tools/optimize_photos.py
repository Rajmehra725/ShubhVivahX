#!/usr/bin/env python3
"""Prepare phone photos for ShubhVivah cards and videos.

    python3 tools/optimize_photos.py photo1.jpg photo2.jpg --out prepared
    python3 tools/optimize_photos.py couple.jpg --size 1080x1350 --quality 88

Resizes to fit the target frame, keeps the aspect ratio, strips EXIF and writes
a small JPEG that uploads quickly and stays inside the browser's storage budget.
"""
import argparse, pathlib, sys
try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is required:  pip install pillow")

def prepare(src, out_dir, size, quality):
    im = Image.open(src)
    im = ImageOps.exif_transpose(im).convert("RGB")
    w, h = size
    im.thumbnail((w, h), Image.LANCZOS)
    out = out_dir / (pathlib.Path(src).stem + ".jpg")
    im.save(out, "JPEG", quality=quality, optimize=True, progressive=True)
    return out, im.size, out.stat().st_size

def main():
    ap = argparse.ArgumentParser(description="Resize and compress photos for ShubhVivah.")
    ap.add_argument("photos", nargs="+")
    ap.add_argument("--out", default="prepared")
    ap.add_argument("--size", default="1080x1350", help="WxH, e.g. 1080x1350 or 1080x1920")
    ap.add_argument("--quality", type=int, default=86)
    a = ap.parse_args()
    try:
        w, h = (int(x) for x in a.size.lower().split("x"))
    except ValueError:
        sys.exit("--size must look like 1080x1350")
    out_dir = pathlib.Path(a.out); out_dir.mkdir(parents=True, exist_ok=True)
    for src in a.photos:
        p = pathlib.Path(src)
        if not p.exists():
            print("skip (not found):", src); continue
        out, dim, size = prepare(p, out_dir, (w, h), a.quality)
        print(f"{src} -> {out}  {dim[0]}x{dim[1]}  {size/1024:.0f} KB")

if __name__ == "__main__":
    main()
