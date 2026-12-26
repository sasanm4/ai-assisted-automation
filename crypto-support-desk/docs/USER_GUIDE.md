# User Guide — Crypto Support Desk

## Screenshots

> 📸 Screenshot placeholders — capture and replace:
> - `docs/screenshots/dashboard.png` — dashboard with stats and quick actions
> - `docs/screenshots/tickets.png` — ticket list with badges and filters
> - `docs/screenshots/templates.png` — macro cards
> - `docs/screenshots/checklist.png` — safety checklist with progress
> - `docs/screenshots/mobile.png` — installed PWA on a phone home screen

## Daily workflow

1. Open the app (install it from the browser prompt for offline use).
2. **Dashboard:** check open/high-priority counts.
3. **Tickets:** add each case with category, priority, network, hash, notes. Advance status as it moves open → pending → closed.
4. **Templates:** copy the safety opener first, then intake/missing/wrong-network/scam macros as needed.
5. **Checklist:** run the pre-send checklist with the user before any transfer.
6. **Tools:** sanity-check address/hash formats locally; export tickets to JSON for records.

## Privacy

Everything is stored in your browser's `localStorage` under `crypto-support-desk-v1`. Export before clearing browser data. Use **Delete all local data** in Tools to wipe it. The app blocks saving notes that look like seed phrases.

## Troubleshooting the app

- Old version after update: hard-refresh, or clear site data (export first).
- Install button missing: use HTTPS/localhost and a Chromium browser, or Add to Home Screen manually.
- Offline: after first load, the service worker serves the app shell offline.
