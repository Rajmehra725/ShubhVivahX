# ShubhVivah — implementation plan

| Phase | Scope | Status |
|---|---|---|
| 1 | Audit, backup, documents | done (PROJECT_AUDIT.md, this file) |
| 2 | Brand + UI polish | done — nav reduced to 5 items, badge, footer links, pricing/status pages in the same design system |
| 3 | Card maker | existing 75 templates kept; premium gating added |
| 4 | Cartoon studio | cartoon couple exists in cards and video; a dedicated character/scene picker is **not** built |
| 5 | Video studio | existing 30 templates + timeline kept |
| 6 | Audio | loop bug fixed; extract → trim → fade → WAV/WebM → use in video |
| 7 | Cashfree payments | done — FastAPI + SQLite backend, order create, verify, signed webhook, idempotency |
| 8 | Pricing + premium | done — pricing page, upgrade modal, locked templates, history, restore |
| 9 | Project management | localStorage as before; IndexedDB migration **not** done |
| 10 | Remove clutter | nav simplified; placeholder contact details still need your values |
| 11 | SEO | titles, descriptions, canonical, hreflang, sitemap, robots, JSON-LD |
| 12 | Security | server-side price, signature verification, validation, CORS allow-list, no secrets in frontend |
| 13 | Testing | see TESTING.md — real runs, failures listed |
| 14 | Build/deploy | `build.py`, `SV_BASE`, `SV_API`, DEPLOYMENT.md, CASHFREE_SETUP.md |

## Deliberately not done in this round
- Cashfree live keys (yours to add — see CASHFREE_SETUP.md).
- Muslim / Sikh / 30+ new card collections.
- Separate cartoon character library (bride, groom, 9 scenes) — needs art.
- IndexedDB project storage.
- FFmpeg-based MP3 export.
