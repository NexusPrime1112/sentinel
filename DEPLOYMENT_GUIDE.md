# Sentinel — Final Deployment & Scaling Guide

## 1. Current Architecture (Start Small, Scale Cleanly)
- **Public Frontend (`NexusPrime1112/sentinel`):**
  - Live on GitHub Pages: `https://nexusprime1112.github.io/sentinel/`
  - Built with `base: './'` (`npm run build` → `dist/`), so it works on GitHub Pages **and** can be uploaded directly to any WordPress/static directory or embedded via `wordpress/sentinel-embed.html`.
- **Single Private Backend & Data Store (`sifihub/sentinel-data`):**
  - Stores `data/state.json`, `data/users.json`, `data/communities.json`, `data/teams.json`, `data/networkathon.json`, `data/applications.json`.
  - Runs GitHub Actions (`Sentinel Backend Worker` every 6h + `Validate Sentinel Data Store`).
- **Local-Only Desktop Admin Console (`C:\Users\HP\Desktop\Sentinel Admin.bat`):**
  - Runs `server/server.mjs` locally at `http://127.0.0.1:4455/admin` (password-protected) with full User Management (`Pull/Push users.json`), Announcements, and Community Hierarchy controls.

## 2. Going Live in WordPress Later
1. **Option A (Fastest — Embed):** Paste `wordpress/sentinel-embed.html` into a WordPress **Custom HTML** block on your page.
2. **Option B (Self-Hosted on WordPress Server):** Run `npm run build` and upload the contents of `dist/` to a folder on your WordPress hosting (e.g. `/sentinel/`). All asset paths are relative (`./`).

## 3. Scaling Backend with Multiple GitHub Accounts Later
- Deploy `worker/sentinel-api.js` on Cloudflare Workers (`npx wrangler login && npx wrangler secret put GITHUB_TOKEN && npx wrangler deploy`).
- To distribute traffic across multiple GitHub accounts later, set `GITHUB_TOKENS` (`token1,token2,token3`) in Wrangler secrets — `worker/sentinel-api.js` automatically round-robins requests across all configured tokens.
