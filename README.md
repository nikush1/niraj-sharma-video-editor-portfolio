# Niraj Kumar Sharma — Video Editor Portfolio

Static site for [nirajvisuals.in](https://nirajvisuals.in): Meta ads, UGC and D2C video editing portfolio.

- No build step. Vercel serves the files as they are (`vercel.json`).
- Pages for case studies, services, regions, the guide, contact, `sitemap.xml`, `robots.txt` and `llms.txt` are generated from `content.js` and `tools/data/`:

```bash
node tools/build-seo.mjs
```

- Preview locally: `python3 -m http.server 4173`, then open http://localhost:4173
- `tools/` is excluded from deployment (`.vercelignore`).
- Google Analytics: `G-PBWNPH0W3T` (set in `tools/build-seo.mjs`).
