# Kanz ul Ilm — Build Status & Remaining Manual Steps

## ✅ What's working and verified (build tested, output inspected)
- Eleventy build pipeline (`npx eleventy`) — confirmed writing all pages correctly
- Homepage (`src/index.html`) — lists articles, "Read More / مزید پڑھیے" links
- Article template (`src/_layouts/article.html`) — bilingual body, admission CTA box, in-content ad slot containers
- Sidebar accordion — driven by `src/_data/categories.json`, filters by the `category` front-matter field (not filenames)
- Live client-side search — `src/search-index.json` generated at build time, searched in-browser via `assets/js/main.js`, verified valid JSON
- Header — site title/slogan pulled from `src/_data/headerContent.json`, verified rendering correctly
- Admission CTA box — course lists + WhatsApp link pulled from `src/_data/admissionCta.json`, link verified correctly URL-encoded
- Ad slots (header leaderboard, sidebar sticky, 2× in-content) — all controlled by `src/_data/adSlots.json`, currently `enabled: false` so nothing loads until you add real AdSense codes
- PWA manifest + service worker — both confirmed present in build output at `/manifest.json` and `/sw.js`
- `:root` CSS variables — `--primary-color: #004080`, `--text-color: #000000`, plus the existing locked navy/gold/crimson system
- `.arabic-font`, `.arabic-text`, `.general-arabic` — implemented exactly as specified, with safe fallback fonts until real font files are added

## ⚠️ Files you must supply before this looks "finished"

These are **referenced but not included** (intentionally — fonts especially can't be redistributed without a license):

| File | Where it goes | What happens if missing |
|---|---|---|
| `jameel-noori-nastaleeq.woff2` | `assets/fonts/` | Falls back to Noto Nastaliq Urdu (Google Fonts) — Urdu still displays correctly, just different shape |
| `al-mushaf.woff2` | `assets/fonts/` | Falls back to Amiri (Google Fonts) |
| `traditional-arabic.woff2` | `assets/fonts/` | Falls back to Amiri (Google Fonts) |
| `logo.svg` | `assets/img/` | Logo silently hidden, site still works |
| `icon-192.png`, `icon-512.png` | `assets/img/` | PWA install icon will be blank/broken on phone home screens — site itself unaffected |

## ⚠️ Config values you must edit before going live

1. **`src/_data/admissionCta.json`** → replace `"whatsapp_number": "923000000000"` with your real number (country code, no +, no spaces).
2. **`admin/config.yml`** → replace `repo: your-username/kanzulilm-cms` with your actual GitHub repo path.
3. **`admin/config.yml`** → replace `base_url: https://your-oauth-worker.workers.dev` once the OAuth Worker (in `oauth-worker/`, still a stub) is built and deployed — this is a separate step we haven't done yet.
4. **`src/_data/adSlots.json`** → once approved for AdSense, set `"enabled": true` on whichever slots you want live, and fill in real `slot_id` values + your `adsense_client_id`.

## Not yet built (from the original roadmap)
- `oauth-worker/` — still an empty folder; GitHub OAuth proxy for Decap login not implemented
- GitHub repo creation + Cloudflare Pages connection — not done
