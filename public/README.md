# PenmanShip Studio — Website

A Vite + React site for PenmanShip Studio, founded by Tonya Batts. Built to be
imported directly into Lovable, or run/deployed on its own.

## What's inside

- `src/App.jsx` — the full site (hero, about, templates, follow/CTA, footer)
- `src/App.css` — all styles (ink-blue / brass / aged-paper palette)
- `index.html`, `src/main.jsx` — standard Vite entry points

## Importing into Lovable

1. Go to your Lovable dashboard → **New Project** → **Import from GitHub**
   (or use Lovable's "import code" / upload option if available).
2. If importing via GitHub: push this folder to a new repo first
   (see "Push to GitHub" below), then connect that repo in Lovable.
3. Once imported, Lovable will detect this as a Vite + React project and
   should be able to run/edit it directly — no extra config needed.

## Push to GitHub (if you don't have a repo yet)

```bash
cd penmanship-studio
git init
git add .
git commit -m "Initial PenmanShip Studio site"
git branch -M main
git remote add origin <your-new-repo-url>
git push -u origin main
```

Then in Lovable: **New Project → Import from GitHub** → select the repo.

## Running locally (optional, to preview before importing)

```bash
npm install
npm run dev
```

Open the local URL it prints (usually `http://localhost:5173`).

## What to edit first

- **Template links**: All three template cards and the footer "Follow" button
  currently point to the PenmanShip Studio TikTok profile:
  `https://www.tiktok.com/@penmanship.studio?_r=1&_t=ZT-97SeeOBJbxO`
  Each card link also appends a `?ref=` tag (`foundations`, `everyday`,
  `signature`) — TikTok ignores these, but they're there in case Tonya later
  routes traffic through a link-in-bio tool that can read them for click
  tracking.
- **If/when these templates move to an actual storefront** (Payhip, Gumroad,
  etc.), update the `href` in each `TemplateCard` call inside `src/App.jsx`
  (look for the `TEMPLATES` array near the top of the file) to point straight
  to the product page instead of TikTok.
- **Copy**: All hero, about, and template copy is placeholder-quality but
  written to be genuinely usable — edit directly in `src/App.jsx`.

## Notes

- Fonts (`Caveat` for script/display, `Lora` for body) load from Google Fonts
  via `@import` in `App.css` — no extra setup needed, but requires an internet
  connection at load time.
- Respects `prefers-reduced-motion` for the handwriting animation and scroll
  reveals.
