# Changelog / Release Notes

## v1.0.0 — 2026-12-26

First release of **Crypto Support Desk / Geek Help PWA**.

### Added
- Dashboard with ticket stats, quick actions, recent tickets
- Ticket manager: create/search/filter/advance-status/copy-summary/delete, localStorage persistence
- Secret-phrase guard that blocks saving seed phrases/private keys
- Macro/template library (safety, intake, missing tx, wrong network, scam, test-send, close-out) with click-to-copy
- Pre-send safety checklist with persisted progress
- Address/hash format checker (EVM, TRON, Bitcoin, hex hash), JSON export, sample tickets, wipe local data
- PWA: manifest, service-worker offline shell, install prompt, dark mode
- Node tests for shared logic (`node --test tests/`)
- User guide with screenshot placeholders

### Known limitations
- Data is per-browser (localStorage); export JSON for backup/transfer
- Address check is format-only, not on-chain verification
- Split into its own `crypto-support-desk` repo once GitHub repo-creation limits allow
