# GitHub + Vercel deployment

The site is already built into `dist/`, so Vercel only has to serve it. `vercel.json`
points Vercel at `dist` and skips the build step, which means **no Python is needed on Vercel**.

## 1. Put the project on GitHub (on a laptop)

```bash
cd shubhvivah
git init
git add .
git commit -m "ShubhVivah wedding studio"
git branch -M main
git remote add origin https://github.com/<your-username>/shubhvivah.git
git push -u origin main
```

Create the empty repository on github.com first (New repository → no README → Create).
If git asks for a password, use a **Personal Access Token** (GitHub → Settings → Developer
settings → Tokens (classic) → Generate new token → scope `repo`), not your account password.

## 2. Import it in Vercel

1. vercel.com → **Add New… → Project** → **Import Git Repository** → pick `shubhvivah`.
2. Framework preset: **Other**. Root directory: `./`.
3. Build command: leave empty. Output directory: `dist` (already in `vercel.json`).
4. **Deploy**. You get `https://<project>.vercel.app`.

## 3. Point the SEO URLs at your live domain

Vercel → Project → **Settings → Environment Variables** → add
`SV_BASE = https://<project>.vercel.app`, then **Redeploy**. This changes canonical URLs,
hreflang and `sitemap.xml`. (Locally you would run `SV_BASE=... python3 build.py` and commit
the new `dist/`.)

## 4. If you want Vercel to build the site itself

Replace the build command in `vercel.json` with:

```json
"buildCommand": "pip install -r requirements.txt && python3 build.py"
```

Vercel's build image ships Python 3; if a deploy fails on that step, keep the empty build
command and commit `dist/` (the setup above) — it always works.

## 5. Updating the site later

```bash
python3 build.py          # rebuild dist/
git add .
git commit -m "update"
git push
```

Vercel redeploys automatically on every push to `main`.
