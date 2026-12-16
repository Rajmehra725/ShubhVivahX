# Change log

## 8.0 — payments, premium, polish
- **New**: FastAPI + SQLite payment backend (`server/`) with Cashfree orders, verification,
  signed webhooks (HMAC-SHA256 of timestamp+raw body), idempotent replay handling, entitlements.
- **New**: pricing page, upgrade modal, premium badge, locked premium templates (39 cards, 16 videos),
  payment status page, order history, restore purchase.
- **Fixed**: audio loop produced a single pass because `loopLen` was never supplied.
- **Fixed**: nested pages resolved `../../` assets instead of `../../../`.
- **Changed**: navigation trimmed to 5 items; studios/audio/about/contact/blog moved to the footer.
- **Docs**: PROJECT_AUDIT.md, IMPLEMENTATION_PLAN.md, CASHFREE_SETUP.md, DEPLOYMENT.md, CHANGELOG.md.
