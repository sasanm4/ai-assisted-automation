# 🛟 Crypto Support Desk — Geek Help PWA

A full written-first support desk in the browser: **dashboard, tickets, macros/templates, safety checklist, and address-format tools** — installable as a PWA, offline-ready, and private by design (all data in `localStorage`, nothing uploaded).

Built by **Sasan M — Written Geek Help Delivered**.

## Features

- **Dashboard** — total/open/closed/high-priority stats, quick actions, recent tickets
- **Tickets** — create, search, filter by status, advance status, copy summary, delete; secret-phrase guard blocks saving seed phrases
- **Templates / macros** — safety opener, intake, missing transaction, wrong network, scam warning, test-send, close-out (click to copy)
- **Safety checklist** — pre-send checks with progress, persisted locally
- **Tools** — local address/hash format check (EVM, TRON, Bitcoin, hex hash), sample tickets, JSON export, wipe local data
- **PWA** — `manifest.webmanifest`, service worker offline shell, install prompt, dark mode

## Run it

```bash
python -m http.server 8000
# http://localhost:8000/crypto-support-desk/
```

Service workers require HTTPS or localhost. On GitHub Pages it installs as an app.

## Tests

```bash
node --test tests/
```

## Files

| File | Purpose |
|---|---|
| `index.html` / `styles.css` | UI shell and styling (light/dark) |
| `logic.js` | Shared logic: templates, checklist, summarize/filter, address check, secret guard |
| `app.js` | Dashboard/tickets/checklist/tools wiring, localStorage, export, install |
| `manifest.webmanifest` / `sw.js` / `icon.svg` | PWA install + offline |
| `tests/logic.test.js` | Node built-in test runner tests |
| `docs/` | User guide and screenshot placeholders |
| `CHANGELOG.md` | Release notes |

## Safety

Never share seed phrases, private keys, passwords, or one-time codes. Address-format checks are sanity checks only — always verify network and address before sending, and test with a small amount first. Not financial advice. Sample tickets are synthetic.
