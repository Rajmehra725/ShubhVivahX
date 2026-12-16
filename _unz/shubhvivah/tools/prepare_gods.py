#!/usr/bin/env python3
"""Prepare the devotional character artwork for ShubhVivah.

    python3 tools/prepare_gods.py <folder-with-pngs> [--out static/gods]

For each picture it trims empty edges, resizes for the web, and fades the outer
edge into transparency so the artwork melts into a card or video background
instead of showing a hard rectangle. Writes web PNGs, small picker thumbnails
and a manifest.json the site reads.
"""
import argparse, json, pathlib, re
from PIL import Image, ImageDraw, ImageFilter

MAP = {
 "01_radha_krishna":   ("radhakrishna", "Radha Krishna", "राधा कृष्ण"),
 "02_shiv_parvati":    ("shivparvati",  "Shiv Parvati",  "शिव पार्वती"),
 "03_ram_sita":        ("ramsita",      "Ram Sita",      "राम सीता"),
 "04_ganesh ji":       ("ganesh",       "Ganesh Ji",     "गणेश जी"),
 "05_vishnu_lakshmi":  ("vishnu",       "Vishnu Lakshmi","विष्णु लक्ष्मी"),
 "06_rishi_muni_couple":("rishi",       "Rishi Muni",    "ऋषि मुनि"),
 "07_devi_bride":      ("devi",         "Devi Bride",    "देवी वधू"),
 "08_hanuman":         ("hanuman",      "Hanuman Ji",    "हनुमान जी"),
 "09_baraat_musicians":("baraat",       "Baraat",        "बारात"),
}

def fade(im, feather=0.10):
    """soft elliptical vignette so the picture blends into any background"""
    w, h = im.size
    mask = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(mask)
    inset_x, inset_y = int(w * feather * .45), int(h * feather * .45)
    d.ellipse([inset_x, inset_y, w - inset_x, h - inset_y], fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(int(min(w, h) * feather * .55)))
    out = im.convert("RGBA")
    out.putalpha(mask)
    return out

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("--out", default="static/gods")
    ap.add_argument("--height", type=int, default=760)
    a = ap.parse_args()
    src, out = pathlib.Path(a.src), pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    items = []
    for f in sorted(src.glob("*.png")):
        key = f.stem
        meta = MAP.get(key) or (re.sub(r"\W+", "", key.lower()), key.replace("_", " ").title(), key.replace("_", " "))
        im = Image.open(f).convert("RGB")
        # trim near-uniform borders
        im = im.crop(im.getbbox() or (0, 0, im.width, im.height))
        r = a.height / im.height
        im = im.resize((max(1, int(im.width * r)), a.height), Image.LANCZOS)
        art = fade(im, .085)
        art.save(out / (meta[0] + ".webp"), "WEBP", quality=84, method=4)
        th = im.copy(); th.thumbnail((300, 300), Image.LANCZOS)
        fade(th, .09).save(out / (meta[0] + "-thumb.webp"), "WEBP", quality=82, method=4)
        items.append({"id": meta[0], "en": meta[1], "hi": meta[2], "file": meta[0] + ".webp", "thumb": meta[0] + "-thumb.webp"})
        print("prepared", meta[0], im.size)
    (out / "manifest.json").write_text(json.dumps(items, ensure_ascii=False, indent=1), encoding="utf-8")
    print(len(items), "characters ->", out)

if __name__ == "__main__":
    main()
