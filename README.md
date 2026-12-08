# Costa del Tech — site redesign

Static HTML/CSS/JS, no build step.

    python3 -m http.server 8794      → http://localhost:8794/

## Live files
- `index.html` — the page (inline CSS + small inline scripts; GSAP from CDN for the magnetic Apply button)
- `music-player.js` — "Play music" record sleeve (Web Audio track; set `TRACK_URL` for a real mp3)
- `tech-text.js` — hero wordmark effect (vanilla port of React Bits TechText)
- `assets/` — only files the page uses; photos are `.webp` (team 320px, event + hub photos up to 2000px)
- `video/trailer-web.mp4` (+ `trailer-poster.webp`; `.jpg` kept for og:image)

## Page blocks
Hero · Video · Our events (next event + glue dots) · Communities we build with (logos) · 2026 so far (event list + photo pile) · Monthly newsletter · FJX Tech Hub (scrubbed bento) · Our team · Join + footer

## _archive/
- `variants/` — all option pages we chose from (may not render fully: paths point to files that moved)
- `iterations/` — earlier versions and backups of the page
- `masters/` — full-size originals (photos, unused MVP assets, the 155 MB trailer master, old hero video)

## To confirm with Natalia
December meetup date + Luma link · what "Talent" in the menu should open · Solar Eclipse / Hiking dates · dark J On The Beach / official Les Roches logo

## Dec 2026 — Natalia's feedback round
- Normal scroll everywhere: the hero no longer stays under the next block; the teaser and The Hub are plain blocks (no pin / scrub). GSAP ScrollTrigger + EasePack removed (GSAP core still used by the magnetic button).
- `digest.html` + `digest.js` — Events Digest page. Data: `digest-events.json`, or a published Google Sheet CSV (set `SHEET_CSV_URL` at the top of `digest.js`; instructions there).
- `signup-forms.html` — four sign-up form layouts (A grid, B pop-up, C split card, D email first). Demo only, not connected to any service. The site's "Apply to join" buttons are still mailto until a layout and a service are chosen.
- EN/ES switch: `assets/lang.js` (engine) + `assets/lang-es.js` (dictionary, English → Spanish). Spanish is a DRAFT — needs a native check. Per-element override: `data-es="…"` on an element replaces its own direct text.
- Shared sub-page styles: `assets/sub.css`.
- Digest layouts (review): A `digest.html` list · B `digest-calendar.html` · C `digest-cards.html` · D `digest-timeline.html`. All read the same data through `digest-data.js` (Google Sheet link goes there now). The dark "Layout" pill at the bottom is for review only — remove it once a layout is chosen.

## Dec 2026 — Natalia's second round
- Events page = "Upcoming Events": Hub Events (big blocks) · <Month> Events Digest (tiles, from the monthly PDF) · Past Hub Events → Luma. Data: `digest-events.json` with `hub` and `digest` lists; events vanish once their last date has passed.
- Home: "Hub Events" section (Next Hub Event, Register on Luma), newsletter block back after Talent, Sep/Oct events with photos in 2026 so far (originals in `_archive/masters/photos-originals/`), hub address (Avenida de Andalucía, 30 — from the December digest PDF) in Hub title, event block and footer.
- Form: newsletter checkbox removed (LinkedIn newsletter can only be joined on LinkedIn).
