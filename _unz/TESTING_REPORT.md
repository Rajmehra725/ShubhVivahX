# ShubhVivah 2.0 — testing report

Tested on Debian 12 / Chromium 158 (headless) at 360×800 (phone) and 1280×900 (desktop),
served over HTTP exactly as a static host would serve `dist/`.

## Build

| Check | Result |
|---|---|
| `python3 build.py` from a clean extract | 17 pages, 5 static files, 41 font files |
| Sitemap URL count | 14 (7 pages × 2 languages), no duplicates |
| robots.txt / root redirect / hreflang / canonical | present, `SV_BASE` honoured |
| `node --check` on designs.js and app.js | clean |

## Pages (all 9 page types, EN + HI)

| Check | Result |
|---|---|
| Console errors | 0 |
| Failed requests (fonts, css, js) | 0 |
| Gallery renders 54 thumbnails | yes |
| Home teaser renders 6 canvases | yes |
| Editor panel renders 6 sections / 22 controls | yes |

## Card editor

| Check | Result |
|---|---|
| Change template → canvas redraws | yes (palette + layout change) |
| Change theme → canvas redraws | yes |
| Change font → canvas redraws | yes |
| Type a name → live update | yes |
| Custom colours (bg / ink / accent) | applied, reset button restores template |
| Size presets → canvas resizes | 1080×1350, 1240×1748 verified |
| Drag a line on the card | moves that element (dy 0 → 135 px), persists |
| Show/hide, reorder, duplicate, delete element | works, list re-renders |
| Undo / redo | returns to the previous and next state exactly |
| Photo upload | switches to a photo layout, renders, zoom/position controls work |
| PNG export | 1 file, correct name (`Priya-Rohan.png`) |
| JPEG export | 1 file, `.jpg`, quality 0.93 |
| Save project | appears in My Projects with a live thumbnail |
| Open → edit → save | updates the same project, no duplicate |
| Bad JSON import | rejected with a message, no crash |
| 300-word message + scale 130% | wraps, no overflow |

## Gallery

| Check | Result |
|---|---|
| Collection filter | All 54 → Photo 4 |
| Theme / language / sort filters | applied |
| Search "peacock" | Royal Peacock, Traditional Peacock |
| Favourite toggle | persists in localStorage |
| Preview dialog + "Use this template" | opens editor with that template |

## Audio tool (new)

| Check | Result |
|---|---|
| Upload a 5.8 MB MP4 recorded by the app | loads, preview plays |
| Extract | decode failed for VP9/Opus-in-MP4, real-time capture ran and produced a 16.9 s buffer |
| Trim 3.4 s → 10.1 s, download WAV | valid RIFF/WAVE, 6.75 s stereo, 1.19 MB |
| Waveform + selection markers | drawn from decoded peaks |
| Volume / fade / loop controls | applied in the offline render |

## Video studio (separate collection)

| Check | Result |
|---|---|
| Video gallery lists 30 templates, card gallery lists 72 | yes, two independent pages |
| Video templates are not card templates | separate data (`static/video.js`) and renderer |
| Six-scene timeline renders | 6 rows, total 18.2 s default |
| Cartoon template | timeline swaps in the cartoon scene, flat couple illustration renders |
| Photo template | timeline adds the photo scene; two uploaded photos render with Ken Burns |
| Photo list | add, reorder, remove (max 6) |
| Scene duration slider | updates total and redraws |
| Scene on/off + reorder | works |
| Transition select | crossfade / dip / slide / wipe / none |
| Formats | 1080×1920, 1920×1080, 1080×1080 |
| Preview plays the whole timeline | frames advance, loops to record |
| Font combinations | six presets apply to headings, names and body |

## Video maker

| Check | Result |
|---|---|
| Preview animation | 14 s, frames advance |
| Record with music | 4.1 MB file, audio track present, status text + buttons reset |
| Record button disabled during capture | yes |
| Editing a field mid-record | does not break the animation loop |

## PDF export

| Check | Result |
|---|---|
| Download PDF from the card maker | 190 KB file, header `%PDF-1.4`, 1 page, trailer `%%EOF` |
| Status message | "PDF ready · 0.2 MB" |

## QR code

| Check | Result |
|---|---|
| Generate a QR for a URL | renders on the card, stored in the project |
| Decode the QR from the finished card | OpenCV decoded exactly `https://shubhvivah.example/en/invite/priya-rohan` |
| QR in the video closing scene | drawn bottom-centre |
| Download QR PNG | 900 px PNG |

## Not verified here

- Real phones: iOS Safari, Android Chrome, Firefox. Only headless Chromium was available.
- Codec compatibility of the recorded file on WhatsApp. In this Chromium the MP4 container
  held VP9 video + Opus audio; desktop Chrome on Android normally produces H.264/AAC.
- Print colour accuracy on paper.
- Font rendering on Windows (no `Mangal`/`Nirmala UI` fallback tested).
