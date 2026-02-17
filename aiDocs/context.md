# Project Context: Flux

## What We're Building
A web MVP (demo/landing page) for **Flux** — a guilt-free habit tracker that replaces punitive streaks with a "Momentum" mechanic and a "Rest Day" button.

## Key Docs
- PRD: `aiDocs/prd.md` — full product vision, core mechanics, KPIs
- MVP: `aiDocs/mvp.md` — single-page web demo scope, wireframe zones, tech stack options

## Tech Stack
- **Frontend:** React (via Next.js) + Tailwind CSS
- **Backend:** Node.js (Next.js API routes) or Firebase
- **AI:** OpenAI API — powers the "Gentle Nudge" notification copy
- **Hosting:** Vercel

## Core Mechanics (don't lose sight of these)
- **Momentum Ring** — 7-day rolling average, dims slowly, never zeroes on one missed day
- **Sanctuary** — visual biome that goes "sleepy" (not "dead") on low activity
- **Rest Day button** — freezes momentum, hides tasks, shows supportive message
- **Gentle Nudge** — LLM-generated re-engagement message, binary choice (do one thing OR rest)

## Current Focus
- [ ] Build the single-page web MVP (Zones A–D per mvp.md)
- [ ] Implement Momentum Ring animation + task checkbox interactions
- [ ] Implement Rest Day toggle + Sanctuary state changes
- [ ] Add "Simulate Next Day" dev button
- [ ] Wire up email waitlist CTA modal
