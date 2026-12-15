# Badminton Space Bratislava — app prototype

Clickable, installable demo app (PWA) for a badminton club in Bratislava: booking,
punch-card passes, cash payments recorded by the coach, announcements, tournament sign-up.

- `app/` — the app: plain HTML/CSS/JS, no build step. `index.html`, `app.js`, `styles.css`,
  `manifest.webmanifest`, `sw.js` (offline cache), `icons/`.
- Run locally: `python3 -m http.server 5178 --directory app` → http://localhost:5178
- Two roles on the start screen: member («Аня») and coach («Маша»). Switch in Профиль / Ещё.
- All data is demo data in `localStorage` on the device («Сбросить демо» resets it). A real
  version needs a shared backend (members and the coach must see the same data) and real auth.
- Club facts (formats, prices, rules): `CLUB.md`.
- To install on a phone it must be served over HTTPS (e.g. GitHub Pages), then
  iPhone: Safari → Share → Add to Home Screen; Android: Chrome → Install app.

