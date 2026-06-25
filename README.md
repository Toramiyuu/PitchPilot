# PitchPilot ✈️

Turn a messy client brief into a polished, client-ready proposal in seconds —
scope, deliverables, timeline, and three pricing tiers — powered by Claude.

It's a small, focused **micro-SaaS**: paste a brief, get a proposal you can copy
and send. The "magic moment" works on first run even without an API key (you get
a realistic sample), so you can demo the flow immediately.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # add your ANTHROPIC_API_KEY (optional to start)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), paste a brief (or click
**Try a sample**), and hit **Generate proposal**.

- **No API key?** You'll get a realistic sample proposal so the flow works end to end.
- **With `ANTHROPIC_API_KEY`?** Each proposal is generated for the specific brief via Claude.

## How it works

| Layer | File | What it does |
|-------|------|--------------|
| UI | `src/app/page.tsx`, `src/components/*` | Brief form + rendered proposal with copy-to-Markdown |
| API | `src/app/api/generate/route.ts` | Validates input, calls the generator |
| Model | `src/lib/generate.ts` | Calls Claude with **structured outputs** (Zod schema) — or a deterministic mock when no key is set |
| Schema | `src/lib/types.ts` | One source of truth for the proposal shape (Zod) |

The model returns a **validated JSON proposal** via Claude's structured-outputs
(`messages.parse()` + `zodOutputFormat`), so the UI never has to parse free text.

## Configuration

| Env var | Default | Notes |
|---------|---------|-------|
| `ANTHROPIC_API_KEY` | _(unset → mock)_ | Your Claude API key. |
| `PITCHPILOT_MODEL` | `claude-opus-4-8` | Set to `claude-sonnet-4-6` for lower cost. |

## Roadmap (the micro-SaaS plan)

- **Week 1 (this):** Paste brief → generated proposal. ✅
- **Week 2:** Accounts + saved proposals + a brand kit (logo, colors, default rates).
- **Week 3:** PDF / shareable link export + Stripe paywall (free vs Pro).
- **Week 4:** Landing page + ship to real freelancers for first dollars.

## Stack

Next.js (App Router) · TypeScript · Tailwind v4 · `@anthropic-ai/sdk` · Zod.
