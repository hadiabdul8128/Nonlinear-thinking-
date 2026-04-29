# Nonlinear Founder

**Nonlinear Founder** is an MVP web app that trains startup founders to think nonlinearly — not by generating ideas for them, but by putting them through realistic scenarios, forcing nonlinear thinking techniques, critiquing their solutions like a sharp coach, and requiring a second iteration under a different lens. Progress is stored locally in the browser.

## Product

- **Landing (`/`)** — Product explanation and entry points.
- **Training (`/train`)** — Core loop: scenario → technique → your solutions → critique → **mandatory** second attempt with a new technique → comparison → save session.
- **Dashboard (`/dashboard`)** — Streak, aggregates, technique strengths/weaknesses, recent attempts, lightweight personalization hints.

AI runs **only on the server** via Next.js Route Handlers. The OpenAI API key never ships to the client.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Create `.env.local` in the project root (see `.env.example`):


| Variable         | Required    | Description                                             |
| ---------------- | ----------- | ------------------------------------------------------- |
| `OPENAI_API_KEY` | For live AI | Server-side OpenAI key                                  |
| `OPENAI_MODEL`   | For live AI | e.g. `gpt-4o-mini` — **must** be set when using the API |


If the key or model is missing, the app stays usable in **demo mode**: canned scenarios and rule-based critiques, with a visible banner.

Never commit `.env.local` or real keys.

## Scripts

- `npm run dev` — Development server  
- `npm run build` — Production build  
- `npm run start` — Run production build  
- `npm run lint` — ESLint

## Future ML roadmap

1. **Collect structured attempt data** — Scenario id, techniques used, dimensional scores, deltas across iterations.
2. **Learn technique effectiveness per user** — Which drills correlate with score lifts for each founder.
3. **Personalized drill recommendations** — Beyond heuristics: rank next scenario difficulty, category, and technique from history.
4. **Founder thinking profiles** — Clusters (e.g. strong distribution / weak originality) for cohort insights.
5. **Fine-tuned critique model** — After enough labeled critiques and founder edits, train or distill a model that matches your coaching voice and rubric.

---

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and OpenAI on the server only.