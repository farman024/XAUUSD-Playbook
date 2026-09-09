# XAU/USD Playbook — Falcon's Hunt

Dark luxury Order Flow playbook for XAU/USD. Built for execution, not prediction — the same gold `#C9A84C` / `Cormorant Garamond` / `DM Sans` system as the GER40 dashboard.

Live: `https://farman024.github.io/XAUUSD-Playbook/xauplaybook.html`

## Features
- **Playbook 01–05** — Core Mindset, Profit Rules (20–30 pips / 1:1 partial 0.07 lots + BE / 1:2), Execution Checklist (Before/After), Behavior Rules, Reminders — editable in **Settings → Playbook CMS** (no code, `localStorage`).
- **Cube Banner** — `Three.js r128` 3600 gold ingots auto-morph `GOLD → XAUUSD → Bullion` (220px, `file://` CSS fallback).
- **Daily Record** — date + Before/After checks + Notes + P&L ($) + Screenshot (2MB preview) → `localStorage` (`xau_playbook_records`).
- **History** — `Last 7/30/All` + search (notes/date), `Avg 78%` + 30-day `sparkline`, `Edge — Compliance vs P&L` (gold line + green/red P&L bars) — Playbook shows 30-day overview, History respects filter.
- **Data** — `Settings → Data` 2×2 grid (Falcon Ledger style): `JSON` / `IMPORT` / `CSV` / `PDF` (with image + P&L), single `IMPORT` handles `.json`/`.csv`.
- **PWA** — `manifest.json` + `sw.js v1` + `icon.svg` (3-bar bullion), installable offline.
- **Alive** — gold grid + orbs + ticker (`PLAYBOOK AVG% • RECORDS • LAST P&L`), card hover glow, gold `line-through` on checked checklist, gold brick cursor on header/cube/buttons.

## Stack
Single-file `xauplaybook.html` (1156 lines) + `icon.svg` + `manifest.json` + `sw.js`. No build step.

## Usage
Open `xauplaybook.html` via `http` (for cubes: `python -m http.server`). Log daily, check `Edge` to see if discipline = profit.

*Falcon's Hunt · Farman J · AI Generalist*
