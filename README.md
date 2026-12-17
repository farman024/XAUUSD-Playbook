<p align="center">
  <img src="icon.svg" width="120" height="120" alt="XAU Playbook — 3-bar bullion">
</p>

# XAU/USD Playbook

> **Keep your mind still while XAU/USD moves.** Read it before you click anything.

![License](https://img.shields.io/badge/License-MIT-gold)
![Version](https://img.shields.io/badge/Version-1.0-C9A84C)
![PWA](https://img.shields.io/badge/PWA-Ready-27AE60)
![Made for](https://img.shields.io/badge/Made%20for-XAU%2FUSD-8A6D1B)

---

## Table of Contents
- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Data & Backup](#data--backup)
- [Contributing](#contributing)
- [License](#license)

---

## About the Project

XAU/USD is possessive, addictive, and dangerous. She rewards patience and punishes hope. **XAU/USD Playbook** is a single-file dashboard that puts your rules in front of your emotions — so you execute, not predict.

You open it before the session, log what you actually did after, and see over 30 days whether following the plan pays. No signals, no predictions — just discipline you can see.

**Live:** `https://farman024.github.io/XAUUSD-Playbook/` — or open `xauplaybook.html` locally.

---

## Features

- 📜 **Playbook 01–05, editable** — Core Mindset, Profit Rules, Execution Checklist (Before/After), Behavior Rules, Reminders — tweak `01-05` in `Settings → Playbook CMS` without touching code.
- ✅ **Daily Record** — Date + Before/After checks + Notes + **P&L ($)** + **Screenshot** (preview, 2MB) — one record per day (upsert by date).
- 🔍 **History** — `Last 7 / 30 / All` + search by notes/date, `Avg 78%` + `30-day sparkline`, `Edge — Compliance vs P&L` (gold line vs green/red P&L bars, filtered by your current view).
- 🖼️ **Image + Notes in View** — `View` opens an in-dashboard modal with checklist, P&L, notes, and your screenshot.
- 💾 **Data — Import / Export** — `Settings → Data` 2×2 grid: `JSON` / `IMPORT` / `CSV` (green) / `PDF` (with P&L + thumbnails) — single `IMPORT` handles both.
- 📱 **PWA** — `manifest.json` + `sw.js` + `icon.svg` (3-bar bullion) — installable, offline.
- ✨ **Alive** — gold grid + drifting orbs, top ticker (`PLAYBOOK AVG% • RECORDS • LAST P&L`), card hover glow, gold `line-through` on checked items, gold brick cursor on header/cube/buttons, cube banner (`Three.js` 3600 ingots, auto-morph, CSS fallback for `file://`).

---

## Tech Stack

- **Frontend:** Single-file `HTML` + `CSS` (`C9A84C` gold, `Cormorant Garamond` / `DM Sans` / `DM Mono`) + vanilla `JavaScript` — no build step.
- **Motion:** `Three.js r128` (`BoxGeometry` ingots, `FogExp2`, `instanceColor` gold) for the banner.
- **Storage:** `localStorage` (`xau_playbook_records` + `xau_playbook_content`) — stays on device.

---

## Getting Started

### 1. Clone or download
```bash
git clone https://github.com/farman024/XAUUSD-Playbook.git
cd XAUUSD-Playbook
```

### 2. Open
- **Local:** Double-click `xauplaybook.html` (or `index.html`) — or serve for cubes: `python -m http.server 8000` → `http://localhost:8000/xauplaybook.html`
- **Live:** `https://farman024.github.io/XAUUSD-Playbook/`

No `npm`, no env, no keys.

---

## Usage

### Before the session
1. Open `Playbook` → read `01-05` (tweak in `Settings → Playbook CMS` if your rules changed).
2. Wait for your level/zone.

### After the session
1. `Daily Record` → pick `Date` → tick `Before`/`After` → add `Notes` + `P&L` + `Screenshot` → `Save Record` (gold tick if `≥50%`, buzz if `<50%`).
2. `History` → see `Avg`, `sparkline`, and `Edge` chart — does following the plan move with green P&L?
3. `View` a past day → see checks, P&L, image. `Edit` → loads back into `Daily Record` → `Update Record`.

### Backup
`Settings → Data` → `Export JSON` / `Export CSV` / `Export PDF` — `IMPORT`: JSON restores replace all saved records (after confirm); CSV imports merge by date and keep existing screenshots.

---

## Data & Backup

All records live in `localStorage` (`xau_playbook_records`). Clear site data = lost. Export `JSON` weekly.

---

## Contributing

This is a personal playbook, but ideas are welcome:

1. Fork the repo
2. Create a branch: `git checkout -b fix/playbook-typo`
3. Commit: `git commit -m "Fix: ..."`
4. Push & open a PR

Keep it single-file, dark luxury, and no external deps unless needed.

---

## License

This project is licensed under the [MIT License](LICENSE). Built for Falcon’s Hunt · Farman J · AI Generalist.

*Read it before you click anything.*
