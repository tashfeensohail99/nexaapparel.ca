# Nexa Apparel Company — Website

Production website for **Nexa Apparel Company Inc.** — corporate uniforms, workwear & branded apparel for Canadian SMEs.

- **Live (Railway):** https://nexaappearal-production.up.railway.app
- **Target domain:** https://www.nexaapparel.ca (once DNS is configured)

## Stack
Static HTML/CSS/JS in [`site/`](site/), served in production by **Caddy** via the [`Dockerfile`](Dockerfile) + [`Caddyfile`](Caddyfile). Hosted on **Railway** with auto-deploy on push to `main`.

## Run locally
```bash
cd site
python -m http.server 5757
# open http://localhost:5757
```

## Structure
- `site/` — the website: 15 pages (home, services + 4 detail pages, industries, why-nexa, about, quality, contact, privacy, terms, accessibility, 404) plus `assets/`, `sitemap.xml`, `robots.txt`
- `Dockerfile` / `Caddyfile` — production static server (binds Railway's `$PORT`, gzip, custom 404)

## Deploy
Push to `main` and Railway rebuilds automatically. Manual deploy: `railway up` from this directory.

## Editing
Pages are plain HTML in `site/`. Contact form: set the `data-endpoint` on `#quoteForm` in `site/contact.html` to a Formspree/Netlify Forms URL to receive submissions (otherwise it opens the visitor's email client pre-filled).
