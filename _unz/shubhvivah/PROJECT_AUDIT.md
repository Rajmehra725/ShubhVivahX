# ShubhVivah — project audit (before this upgrade)

Inspected every file. Summary of what already worked, and what was wrong.

## Working
- `build.py` (Jinja2): 21 pages, EN+HI, canonical/hreflang, sitemap, robots, JSON-LD.
- `designs.js`: 75 card templates, 10 layouts, 15 ornaments, 20 palettes, 17 local fonts.
- `video.js`: 30 video templates, 8 scene types, timeline, transitions, cartoon couple.
- `audio.js`: decode/capture, trim, fade, volume, loop, WAV + WebM export.
- `app.js`: card editor (drag, layers, undo/redo), galleries, projects, video studio.
- `static/gods`: 9 devotional artworks prepared with Pillow (WebP, 1.2 MB).

## Bugs and gaps found
1. **Audio loop did nothing** — `render()` read `o.loopLen`, but the UI never supplied it, so loop always fell back to a single pass. Fixed by deriving a loop target and repeating the selection.
2. **No monetisation** — no pricing, no premium gate, no payment backend.
3. **Navigation was long** (11 items) with studios, audio and pricing mixed together.
4. **No audit/plan documents**, no `.env.example`, no deployment guide.
5. Deep pages (`payment/status/`) would resolve `../../` instead of `../../../` — fixed with depth-aware roots.
6. `video-maker` crashed when the card-only `#photoDel` button was absent (fixed earlier with a guard).

## Not present before this round
Pricing page, payment flow, premium entitlement, transaction history, restore purchase.
