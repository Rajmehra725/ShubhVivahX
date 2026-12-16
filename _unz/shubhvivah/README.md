# ShubhVivah 2.0 — Wedding Invitation Design Studio

A premium, offline-first wedding invitation studio for Indian families. Static site generated
by Python, designed and rendered in the browser with the Canvas API. No backend, no database,
no external APIs, no paid services.

**What it does**

- **75 designer invitation cards** in 8 collections (Royal, Devotional, Traditional, Floral,
  Minimal, Luxury, Creative, Photo) — each with its own layout engine, ornament set, frame
  and typography.
- **30 separate video templates** — scene-based cinematic invitations (photo slideshows and
  cartoon-couple scenes included) with their own motion, palette and transitions.
- **Audio tool**: pull the audio out of your own video, trim it, fade it, download WAV/WebM **or send it straight to the video studio** as the audio track.
- **Your own photo on any card**: top / bottom / round slot, works on every design.
- **Cartoon couple card**: flat bride-and-groom illustration drawn in code, no assets needed.
- Live card editor: theme, 6 independent font controls (Hindi/English × heading/names/body),
  size, weight, letter spacing, line height, alignment, per-element size/colour, drag-to-move,
  show/hide, reorder, duplicate, delete, undo/redo.
- Photo invitations: upload a couple photo, zoom, position, framed inside the design.
- Formats: 1080×1350 (WhatsApp), 1080×1920 (story), 1080×1080 (post), 1080×1600 (portrait),
  1240×1748 (A5), 1600×1080 (landscape). PNG and JPEG export at full resolution.
- Bilingual cards: Hindi, English or both, with correct Devanagari shaping and Unicode-safe export.
- **Video studio**: separate gallery, scene timeline (six scenes: opening, names, family, date,
  venue, closing) with per-scene duration, on/off and order, five transitions, three formats
  (1080×1920, 1920×1080, 1080×1080), local music, browser recording.
- Local projects: save, reopen, delete, export/import JSON backup. Everything stays on the device.
- SEO: canonical + hreflang, sitemap, robots, JSON-LD (WebSite, WebApplication, FAQPage).

## Requirements

```
pip install -r requirements.txt      # Jinja2 only
```

Python 3.9+. No Node, no bundler, no runtime dependencies.

## Deploy on Vercel

The repo already contains `vercel.json`, so Vercel builds the site for you:

1. Push this folder to GitHub (or drag it into Vercel).
2. Vercel → New Project → import the repo → Framework preset **Other**.
3. Build command `pip install -r requirements.txt && python3 build.py`, output directory `dist`
   (already set in `vercel.json`).
4. Optional: set `SV_BASE=https://your-project.vercel.app` in Vercel → Settings → Environment
   Variables so canonical URLs, hreflang and the sitemap point at the live domain, then redeploy.

## Build

```
python3 build.py                                  # -> ./dist
SV_BASE=https://yourdomain.com python3 build.py   # correct canonical/sitemap URLs
```

Deploy the **contents of `dist/`** (not the project folder) to any static host — Netlify,
Cloudflare Pages, GitHub Pages, Vercel, or plain S3. `dist/index.html` redirects `/` to
`/en/` or `/hi/` based on the browser language.

## Project layout

```
build.py              site generator (Jinja2, 17 pages, sitemap, robots)
static/designs.js     card design system: 15 palettes, 17 fonts, 15 ornaments, 6 frames,
                      10 layout engines, 60 card templates, card renderer
static/video.js       video studio: 30 video templates, 8 scene renderers (incl. photo and
                      cartoon), motion, transitions, scene timeline
static/audio.js       audio engine: decode / capture, trim, fade, loop, WAV + WebM export
tools/optimize_photos.py   Pillow helper: resize + compress photos for cards/videos
tools/check_site.py        pre-deploy check: links, assets, sitemap, robots
static/app.js         card editor, card gallery, video gallery, video studio, projects, storage
static/style.css      UI (mobile-first, 360px and up)
static/fonts.css      @font-face rules for the local font library
static/fonts/*.woff2  41 font files (2.0 MB), latin + Devanagari subsets
dist/                 build output (generated)
```

## Fonts

All fonts are bundled locally — nothing is fetched from Google or any font API at runtime.
They are all SIL Open Font License 1.1 (Google Fonts):

| Devanagari | Latin |
|---|---|
| Tiro Devanagari Hindi | Great Vibes |
| Noto Serif Devanagari (400/600) | Cormorant Garamond (400/600) |
| Noto Sans Devanagari (400/600) | Playfair Display (400/600) |
| Mukta (400/600) | Cinzel (400/600) |
| Hind (400/600) | Poppins (400/600) |
| Kalam (400/700) | Montserrat (400/600) |
| | Lora (400/600), Libre Baskerville (400/700) |
| | Dancing Script (400/700), Allura, Parisienne |

## Pages

`/en/` `/hi/` · `templates/` (card gallery) · `video-templates/` (video gallery) ·
`card-maker/` · `video-maker/` · `audio-extract/` · `my-projects/` · `about/` · `contact/` · `blog/`

## Card templates

`static/designs.js` holds one row per template:

```js
['maharaja','Maharaja Royal Red','महाराजा रॉयल रेड','royal','royalred','stack','double','double',ROY]
//  id        en name             hi name          coll    palette   layout  ornament frame  fonts
```

- **Layouts** (`LAY`): stack, topbottom, band, arch, editorial, masthead, date, photo, ribbon, panel
- **Ornaments** (`ORN`): plain, double, arch, mandala, peacock, floral, temple, lattice, deco, foil, lotus, wash, photoframe
- **Frames** (`FRAME`): none, line, double, dots, scallop, flourish
- **Palettes** (`PAL`): 15 coordinated themes, each with background gradient, ink, heading, accent and border colours

Adding a card template is one row; adding an ornament or layout is one function.

## Video templates

`static/video.js`:

```js
{id:'royalpalace', n:['Royal Palace Cinematic','रॉयल पैलेस सिनेमैटिक'], pal:'royalred',
 motif:'arch', anim:'zoom', trans:'crossfade', f:{fh:[...],fn:[...],fb:[...]}}
```

- **Motifs**: particles, mandala, peacock, floral, arch, temple, foil, deco, lattice, wash, photo, none
- **Motion**: zoom, fade, slide, bloom, wipe, track
- **Transitions**: crossfade, dip, slide, wipe, none
- **Scenes**: open, couple, family, date, venue, close, photo (slideshow, Ken Burns), cartoon (flat couple illustration)

## Devotional and cultural designs

The Devotional and Traditional collections use **abstract, respectful motifs** — Om, kalash,
mandap, temple silhouette, mandala, alpona and floral patterns — with devotional opening lines
in Hindi and English. No deity is drawn or depicted, so nothing can be distorted or misplaced.

## Audio tool

`/audio-extract/` — pick a video or audio file from your device:

1. The browser tries to decode the audio track directly (fast, most MP3/WAV/M4A and H.264 MP4).
2. If it cannot, the audio is captured in real time through Web Audio (works for most files, but
   takes as long as the clip).
3. Trim, fade in/out, volume and loop, then download **WAV** (lossless, always) or **WebM/Opus**.

MP3 encoding needs an encoder such as FFmpeg, which is not bundled — the tool says so instead of
pretending. Files never leave the device.

## Notes and limits

- Video is recorded with `MediaRecorder`, so the codec is whatever the browser supports. Chrome
  on Android usually produces H.264/AAC in MP4; some builds produce VP9/Opus inside an MP4
  container. Test playback on the phone you will share from.
- Video is rendered frame-by-frame on a canvas and recorded with `MediaRecorder`; audio is mixed
  through Web Audio into the same stream.
- The cartoon couple is drawn in code (flat vector style), not a sprite or Lottie asset.
- Photos and projects live in `localStorage`, which is per-device and per-browser. Clearing site
  data deletes them — use **Export JSON** for a backup.
- Contact details in `build.py` (`hello@shubhvivah.example`, `wa.me/910000000000`) are placeholders.

## Credits

Designed and built by **Raj Mehra**, Professional Software Engineer — Seoni, Madhya Pradesh.
Contact: nagiyaraj.725@gmail.com · +91 75092 91446

## Licence

Site code: yours. Bundled fonts: SIL OFL 1.1. Template designs are generated by code, not copied
from any designer's artwork.
