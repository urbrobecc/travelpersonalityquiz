# AGENTS.md

## Repository layout

This repo was delivered as a "handoff bundle". The original drop is in `files/`
(`files/travelquiz-handoff.zip` + a standalone `files/travelquiz-index.html`).
The working project has been extracted into `travelquiz/` — that is the codebase
to develop and run.

## Product

**TravelQuiz** — a mobile-first vanilla-JS travel personality web app. The user
answers 10 quiz questions, gets scored across 6 axes, receives a travel persona
plus 3 destination recommendations, and can optionally generate an AI-illustrated
"trading card" from a selfie. See `travelquiz/README.md` for the full flow and
persona rules.

## Cursor Cloud specific instructions

- **Project root for all commands is `travelquiz/`** (not the repo root). Standard
  commands live in `travelquiz/package.json` and `travelquiz/README.md`.
- **Run (dev):** `cd travelquiz && npm start` → serves the app at
  `http://localhost:5173` (override with `PORT`). The server (`server.js`) uses
  only Node built-ins; there are **no npm dependencies** and **no lockfile**, so
  `npm install` is effectively a no-op. Node `>=18` is required (VM has Node 22).
- **No build step, no bundler, no tests, no linter** are configured. `index.html`
  is fully self-contained (CSS + JS inlined); the server only adds the optional
  AI card endpoint.
- **The core flow needs no secrets.** Copy `travelquiz/.env.example` to
  `travelquiz/.env` if you want to configure an image provider. `.env` is
  gitignored.
- **AI trading-card generation requires an external image-provider API key**
  (`OPENAI_API_KEY` or `XAI_API_KEY`). Without a real key, `npm start` still runs
  and the quiz/persona/recommendations work fully; the card step just stays in a
  loading/fallback state and `POST /api/generate-traveler-card` returns an error
  (501 when no key is set). This is expected — do not treat it as a failure when
  testing the core flow.
- `travelquiz/assets/` is intentionally empty (a known "next step" in the README);
  missing logo/avatar assets are not a setup error.
