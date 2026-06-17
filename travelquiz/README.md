# TravelQuiz

A mobile-first travel personality app. Answer 10 questions, get a travel persona, and generate a Jet Age illustrated trading card from your selfie.

## What it does

1. Upload or capture a selfie (optional — demo avatar works)
2. Enter places you've already visited (for destination filtering)
3. Answer 10 travel quiz questions
4. Get scored across 6 axes: pace, taste, planning, social, style, novelty
5. Receive a persona (e.g. *The Reservation Whisperer*)
6. Get 3 destination recommendations matched to your score
7. Generate a Jet Age illustrated trading card via AI image API

## Run locally (with AI card generation)

```bash
cp .env.example .env
# Fill in your API key in .env
npm start
```

Open: http://localhost:5173

### Use OpenAI (gpt-image-2)
```
IMAGE_PROVIDER=openai
OPENAI_API_KEY=sk-...
```

### Use xAI / Grok
```
IMAGE_PROVIDER=xai
XAI_API_KEY=xai-...
```

## Deploy as a static site (no AI card)

The `index.html` is fully self-contained — all CSS and JS are inlined. Drop it anywhere:

- **Netlify**: drag `index.html` into the Netlify dashboard
- **Vercel**: `vercel --prod` from this directory
- **GitHub Pages**: push to a repo, enable Pages on main branch
- **Any static host**: upload `index.html`

Without a server, the quiz and persona scoring work fully. The card step renders a canvas-based fallback card (same data, retro layout, no AI illustration).

## Personas

| Persona | Triggered by |
|---|---|
| The Sunrise Cartographer | pace > 1 AND planning > 1 |
| The Reservation Whisperer | taste > 2 AND social > 0 |
| The Outfit-First Explorer | style > 2 AND planning ≤ 0 |
| The Side-Quest Romantic | novelty > 2 AND planning < 1 |
| The Soft-Landing Minimalist | style < 0 AND social < 0 |
| The Group Chat Catalyst | social > 2 |
| The Postcard Plot-Twister | fallback |

## Files

- `index.html` — entire app, self-contained (CSS + JS inlined)
- `server.js` — static file server + `/api/generate-traveler-card` endpoint
- `package.json` — `npm start` script
- `.env.example` — environment variable template

## Good next steps

1. Add the `assets/` folder (logo PNG, demo avatar SVG) for the branded logo lockup
2. Test both image providers — record which preserves facial identity better
3. Add a share screen / Passport tab
4. Expand persona rules and destination data
5. Replace CSS pseudo-art quiz panels with real travel thumbnails
