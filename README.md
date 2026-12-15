# Badminton Space Bratislava — app prototype

Clickable, installable demo app (PWA) for a badminton club in Bratislava (coach Masha, with
Andrey on trainings): booking, passes, cash payments recorded by the coach, in-app chat,
announcements, tournament sign-up.

- Live demo: https://anechkahata.github.io/badminton-app/ (GitHub Pages from `main`, public repo
  `anechkahata/badminton-app`). Every push deploys in ~1–2 min.
- `app/` — the app: plain HTML/CSS/JS, no build step. `index.html`, `app.js`, `styles.css`,
  `manifest.webmanifest`, `sw.js` (offline cache), `icons/`, `img/`.
- Run locally: `python3 -m http.server 5178 --directory app` → http://localhost:5178
- **On every deploy bump `CACHE` in `app/sw.js`** (`bsb-vN`), otherwise installed apps keep the old version.
  If the demo data shape changes, bump `v` in `seed()`/`load()` in `app.js` so old local data is reseeded.
- Start screen: «Я участник» (member «Аня») or «Я тренер» (Masha). Switch inside: member Кабинет →
  «Режим Маши»; coach header «⇄ Я участник».
- All data is demo data in `localStorage` on the device («Сбросить демо» resets it).

## Docs
- `CLUB.md` — club facts and their sources (formats, real prices, weekly schedule, rules, parking).
- `PRICING.md` — our pass price proposal for Masha (she has no passes yet).
- `docs/masha-message.md` — the message sent to Masha with the demo link.
- `design/` — GPT design ideas and mockups; `design/variants/` — 4 alternative styles kept for choice.
- `prompts/` — prompts used with GPT.

## Ideas (not built yet)
- Coach creates and edits announcements with more control: pin, edit, delete, photo; today she can
  only send a plain text one (coach → Ещё → Объявление).
- Coach creates tournaments and events herself (title, date, fee, format, seats, registration
  deadline), sees the registered pairs and closes registration; today the tournament is hard-coded
  demo data.

## Status (2026-12-15)
Done in the demo: booking with seat shuttles and waitlist, 24 h cancellation, passes (pause,
renew reminders), coach cash desk and reconciliation, people list, in-app chat coach↔member,
«open next week» notification, coach-editable prices, rules, directions & parking, tournament,
profile photo, install prompts, real weekly schedule from the club bot.

Next (waiting for Masha's feedback):
- Masha's answers on pass prices / discounts / validity (`PRICING.md`).
- Decide whether the club wants it; if yes — a real backend (shared data, login, real push
  notifications, chat that reaches people), and real member list.
