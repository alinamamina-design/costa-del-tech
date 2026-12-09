# Costa del Tech — site redesign

Live: https://alinamamina-design.github.io/costa-del-tech/
Static HTML/CSS/JS. No build step and no dependencies to install.

To run it locally, from this folder:

    python3 -m http.server 8794      → http://localhost:8794/

## Files

| File | What it is |
|---|---|
| `index.html` | Home page. CSS and small scripts are inline. |
| `digest.html` | "Upcoming Events" page: Hub Events · Upcoming Events · Past Hub Events → Luma |
| `digest-events.json` | Events data for `digest.html` (`hub` and `digest` lists). Events disappear on their own once their last date has passed. |
| `digest-data.js` | Loads the events. To edit them in a Google Sheet instead of the JSON, set `SHEET_CSV_URL` at the top (instructions are in the file). |
| `tech-text.js` | Hero wordmark "Costa del Tech" (typing intro, outline letters, hover effect) |
| `music-player.js` | "Play music" record sleeve. To play a real mp3, set `TRACK_URL`. |
| `assets/lang.js`, `assets/lang-es.js` | EN/ES switch and the Spanish dictionary |
| `assets/sub.css` | Shared styles for `digest.html` |
| `assets/` | Photos (`.webp`), partner logos, team photos, favicon |
| `video/trailer-web.mp4` | Documentary teaser, with `trailer-poster.webp`. The `.jpg` is used for link previews (og:image). |

External: GSAP 3.13 + ScrollTrigger from the jsDelivr CDN, fonts from Google Fonts (Poppins, Geist, Geist Mono).

## Home page blocks

1. Hero
2. "From sun and tourism to software and AI" + teaser video + numbers
3. Hub Events (next event, Register on Luma)
4. Communities we build with
5. 2026 so far
6. Tech Talent
7. FJX Tech Hub (photo grid)
8. Our team
9. Join: Become a member form · Share your story · Partner with us · Monthly newsletter
10. Footer

Phones (≤760px) use their own layouts for several blocks:

- two-line wordmark in the hero;
- "2026 so far" as a list with thumbnails;
- Hub photos as a static mosaic;
- burger menu.

## Before launch: still to do

- **Apply form is not connected to anything yet.** Until `FORM_ENDPOINT` is set in `index.html` and `digest.html`, submitting the form opens an email to press@thefjx.com with the answers filled in. Set it to a Formspree / Brevo / Google Apps Script URL.
- **Spanish (ES) is a draft.** It needs a check by a native speaker (`assets/lang-es.js`).
- **Next Hub Event:** update the date and the Luma link in `index.html` and `digest-events.json` for every new event.
- **Music:** `TRACK_URL` is empty. The player plays a melody generated in the browser instead of a track.

## Not part of the site

`_archive/` holds files that are not part of the site. Git ignores it and it is not published.

- `variants/` — option pages we chose from (forms, event pages, mobile blocks…)
- `iterations/` — backups of earlier versions
- `masters/` — full-size originals (photos, trailer master)
