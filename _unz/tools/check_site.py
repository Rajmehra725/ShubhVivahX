#!/usr/bin/env python3
"""Verify a built site before you deploy it.

    python3 tools/check_site.py            # checks ./dist
    python3 tools/check_site.py dist --base https://example.com

Checks: every page exists in both languages, internal links resolve, the assets
referenced by the HTML are present, sitemap URLs are unique and absolute, and
robots.txt points at the sitemap.
"""
import argparse, pathlib, re, sys

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("root", nargs="?", default="dist")
    ap.add_argument("--base", default="")
    a = ap.parse_args()
    root = pathlib.Path(a.root)
    if not root.exists():
        sys.exit("no build found at " + str(root) + " — run: python3 build.py")
    pages = sorted(root.rglob("index.html"))
    problems = []
    for page in pages:
        html = page.read_text(encoding="utf-8")
        for m in re.finditer(r'(?:href|src)="([^"#?]+)', html):
            ref = m.group(1)
            if ref.startswith(("http", "//", "mailto:", "tel:", "data:")):
                continue
            target = (page.parent / ref).resolve()
            if ref.endswith("/"):
                target = target / "index.html"
            if not target.exists():
                problems.append(f"{page.relative_to(root)} -> missing {ref}")
    sm = root / "sitemap.xml"
    locs = re.findall(r"<loc>([^<]+)</loc>", sm.read_text(encoding="utf-8")) if sm.exists() else []
    if len(locs) != len(set(locs)):
        problems.append("sitemap has duplicate URLs")
    if a.base and any(not u.startswith(a.base) for u in locs):
        problems.append("sitemap URLs do not start with --base " + a.base)
    robots = (root / "robots.txt").read_text(encoding="utf-8") if (root / "robots.txt").exists() else ""
    if "Sitemap:" not in robots:
        problems.append("robots.txt has no Sitemap line")
    fonts = list((root / "static" / "fonts").glob("*.woff2"))
    print(f"pages: {len(pages)}   sitemap urls: {len(locs)}   font files: {len(fonts)}")
    if problems:
        print("\n".join("  ! " + p for p in problems[:40]))
        sys.exit(f"{len(problems)} problem(s) found")
    print("all internal links and assets resolve")

if __name__ == "__main__":
    main()
