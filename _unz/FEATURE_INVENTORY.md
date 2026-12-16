# Feature inventory (v12)

## Working
| Area | What works | Where |
|---|---|---|
| Cards | 83 templates, 10 layouts, 21 backgrounds, 23 palettes, 17 fonts | `static/designs.js` |
| Card editor | live canvas, drag, show/hide, order, duplicate, undo/redo, photo slot (top/bottom/round), background picker, shayari picker, **PNG/JPEG/PDF** | `static/app.js` |
| Devotional art | 9 characters, arch frame, preset on devotional templates | `static/gods/*.webp` |
| Video | 39 scene-based templates (ceremonies included), timeline, add/remove scene, duration, transitions | `static/video.js` |
| Video audio | music upload, extracted-audio library, volume, loop, fade-out, preview with sound, record with audio | `static/app.js`, `static/audio.js` |
| Cartoon | flat couple, walk-in, namaste, garland, petals, hearts — in cards and video | `static/video.js`, `static/designs.js` |
| Audio tool | extract from video, trim, fade, loop, volume, WAV/WebM, send to video studio | `static/audio.js` |
| Photos | multi-photo (6) slideshow with Ken Burns, background cut-out for plain backdrops | `static/cutout.js` |
| QR code | byte-mode encoder written in-house, QR on any card corner + video closing scene, download PNG | `static/qr.js` |
| Projects | save/open/delete, JSON export/import, thumbnails | `static/app.js` |
| Site | 21 pages EN+HI, sitemap, robots, hreflang, OG/Twitter, JSON-LD (Organization, Person, WebSite, WebApplication, FAQPage) | `build.py` |

## Partial
- Background cut-out: works on plain/studio backdrops, not on busy photos.
- Cartoon: one flat style, one pose set; no separate bride/groom library or 9 scenes.
- Audio: single music track; no voice-over mixing.
- Projects: localStorage only (no IndexedDB), ~5 MB budget.

## Not implemented
- MP3 export, digital invitation mini-site, QR generator, biodata maker,
  wedding planning tools (guest list, budget), photo studio (collage/album), IndexedDB storage.

## Broken / removed on purpose
- Payment + premium (removed on request — everything is free).
