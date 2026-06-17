# Becca's Cursor Quest

A highly polished, interactive single-page web experience — a five-world "quest"
that presents Becca as a product marketing & growth strategist for Cursor.
Inspired by classic console world-maps and game progression screens (all art is
original; no copyrighted assets are used).

## Highlights

- **React + TypeScript + Vite**
- **Tailwind CSS** design system (dark, premium, neon-on-ink)
- **Framer Motion** animations and scene transitions
- **Synthesized game sounds** via the Web Audio API (no audio files)
- **Canvas particle effects** + one-shot interaction bursts
- Fully **responsive** (desktop + mobile), **no login**, ~3 minutes end to end
- **Hiring Manager Mode** — a condensed 90-second run with one high-impact idea,
  one mock metric, and one visual per world
- An animated, game-style **final scorecard**

## The five worlds

1. **The Applicant — Meet Becca**
2. **Community Mode** — interactive map (Discord Island, Reddit Mountain, X Forest, University Village)
3. **Content Engine** — collectable content power-ups
4. **Product-Led Growth Kingdom** — activate systems and watch metrics climb
5. **Cursor City 2030** — clickable future districts

…ending with a results-screen scorecard: *"Why Becca Would Be a Strong Product
Marketing Hire at Cursor."*

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173 (or next free port)
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Tech notes

- All content lives in `src/data/quest.ts` so copy/metrics are easy to tweak.
- Sounds are generated on the fly in `src/lib/sound.ts`; a 🔊 toggle is in the HUD.
- Honors `prefers-reduced-motion`.
