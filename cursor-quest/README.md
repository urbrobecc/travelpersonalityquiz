# Cursor Quest: The First 100 Days

A single-page, click-through **mini game** that doubles as a job application for a
**Product Marketing Manager** role at Cursor — built by Becca Meyer.

Inspired by classic side-scroller world maps and game progression screens, with a
clean white canvas and subtle, playful accents. The whole thing plays in about
**60–90 seconds**. All art is original (no copyrighted assets).

## Stack

- **Next.js** (App Router) + **React** + **TypeScript**
- **Tailwind CSS**
- **Framer Motion** for animations and the "jump into each world" transitions
- **canvas-confetti** for the finale
- Tiny Web Audio sound effects (no audio files), with a mute toggle
- No backend, no auth, no database — fully static & responsive

## The five worlds

1. **Meet Builder Becca** — dodges Generic Marketing, Corporate Playbooks, Overthinking
2. **Community Engine** — the *Built With Cursor* initiative (spotlights, short videos, storytelling)
3. **Cursor Olympics** — weekly competitions (Best AI Workflow, Weirdest App, Most Useful App, Funniest Build)
4. **Build In Public Machine** — `#30DaysOfCursor` leaderboard + streaks
5. **Cursor Everywhere** — 100 Things Built With Cursor, ending with a planted flag + confetti

A world-map progress bar (`World X / 5`) tracks completion, with a little avatar
that hops to the next node each time you click **Next World**.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Notes

- All copy lives in `src/data/worlds.ts`.
- Honors `prefers-reduced-motion`.
