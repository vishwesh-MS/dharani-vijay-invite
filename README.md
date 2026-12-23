# Dharani & Vijay — Wedding Invitation (Bride's Side)

Bespoke, mobile-first digital wedding invitation website crafted in a **Baby Pink & Peach Blossom** light theme (baby pink, soft peach, warm cream, rose-peach gold, and deep rosewood typography) with jasmine, lotus, and rose motifs. Built as a pure static site (HTML + CSS + vanilla JS) ready to host free on **Vercel**.

## Event Highlights
- **Couple:** E. Elakkiyadharani, B.Com., MBA., weds V. Vijay Krishna, B.Tech.
- **Hosts (Bride's Parents):** Mr. P. Elango & Mrs. E. Latha
- **Groom's Parents:** Mr. K. Veeramoorthy & Mrs. V. Nanammal
- **Date:** Wednesday, 20 January 2027 (IST)
- **Muhurtham:** 9:00 AM – 10:30 AM · Arulmigu Sri Vaalmel Nadantha Amman Temple, Kalayarkovil
- **Reception:** 11:00 AM onwards (Lunch: 12:00 Noon onwards) · Senthil Mahal, Near Dhandapani Hospital, Kalayarkovil
- **Languages:** English (default) & Tamil (`EN / தமிழ்` toggle)

## Updating Content
All names, dates, times, venues, Google Maps links, Tamil transliterations, quotes, and UI copy live in a single file:

- [`data/invite.config.js`](data/invite.config.js) (`window.INVITE`)

### Adding Exact Google Maps Links
Open `data/invite.config.js` and fill in `mapsUrl` (and optionally `embedUrl`) for either venue in `window.INVITE.venues`. If left empty, directions automatically fall back to a Google Maps search URL for that venue in Kalayarkovil.

### Adding Background Music (Optional)
1. Place an MP3 file at `assets/audio/theme.mp3`.
2. In `data/invite.config.js`, set `audio.enabled` to `true`.
3. If the file is missing or fails to load, the music button automatically hides itself. Playback never starts before a guest taps.

## Local Preview
No build step or `npm install` is needed. Serve the repo root with any static server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` or personalize the cover greeting with `http://localhost:8000/?to=Karthik&lang=en`.

## Deploying on Vercel
Import this repository into Vercel with Framework Preset **Other** (no build command, output directory `.`). All asset paths are relative, and `.nojekyll` is included for static compatibility.

## Project Structure
- `index.html` — Cover gate with skippable blooming lotus loader and scalloped arch card
- `invitation.html` — Full 7-section invitation with live IST countdown, dual-venue lazy maps, share action, and interactive celebration crest
- `data/invite.config.js` — Single Source of Truth (`window.INVITE`)
- `css/` — `tokens.css`, `shared.css`, `cover.css`, `invitation.css` (includes `@media print` one-page card)
- `js/` — `config-apply.js`, `audio.js`, `motion.js`, `cover.js`, `invitation.js`
- `preview.jpg` — 1200×630 Open Graph / WhatsApp link preview (safe-zone framed for 1:1 square crops)
