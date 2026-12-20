# Insight City

A web game that teaches data & AI literacy. You arrive in a city that runs on data, answer small challenges in its districts, and earn citizenship.

**Play the demo:** https://khalenanassers.github.io/Insight-City-Game/

## The problem

Data and AI now sit inside almost every job, and most people were never taught to question either. The gap is not about access to tools. Organizations have rolled out dashboards and AI assistants to everyone. What they lack is depth: people who can read a chart before trusting it, ask what a number leaves out, and check an AI answer before it goes into a decision.

Most corporate training chases reach. A one hour course for every employee ticks a box and changes little. A person who sat through it can still be fooled by a cut axis, a lucky spike, or a confident AI answer with one wrong number in it.

What closes the gap is critical thinking, practised on realistic cases and corrected right away. That is what Insight City is built for. Each challenge makes the player commit to an answer and say how sure they are. The game then shows what exposes the mistake, so the player learns to check, not only to know.

## The goal

Most people meet charts and numbers every day and are never taught to question them, it moment were tools have the spotlight, critical thinking becomes fundamental. Insight City teaches the habits that matter, by playing and not by lecture:

It is built for adults who work with numbers but never studied statistics, data or AI related topics. 

## What is in the demo

1. **Landing, name and arrival.** The landing page opens on a wall of monitors that disagree. You step off a train and Dana, the city guide, gives a short introduction to data and AI literacy. It is four lines and skippable. You get a citizen ID card.
2. **City map.** An isometric map with six districts. Only the Financial District is built so far.
3. **Financial District.** Mira, a loan officer, must pick which of two small shops to back. Five skills: read a line chart, percent change, spike versus trend, a truncated axis, and sizing a loan to the noise. Each question is a small room: the chart is on the wall, you tap an answer on the floor. A wrong answer serves a fresh variant of the same skill. A slider lets you preview what a loan would cost against a 20% repayment rule.
4. **GenAI challenge.** Chispa, the bank's simulated assistant, answers the prompt you build. You find the one false claim in its answer, then plan a small project with it. Every Chispa reply is fixed text, so there is no live model.
5. **Result card.** What is strong, what is fragile, what to watch, and one skill to train next. A link lets you tell us what you think.

All shops, people and numbers are invented, and the game says so. The 20% loan rule is a simplified teaching rule, not real banking practice.

## How the teaching works

Dana and Mira speak in a calm, encouraging voice. Dana is a small rule based tutor. There is no live AI model, no network call and no API key. She tracks, per skill, whether you were right, how sure you were, and whether you used a hint.

| You were | Dana does |
|---|---|
| Sure and right | Moves on. |
| Unsure and right | Marks the skill fragile and brings it back. |
| Sure and wrong | Always explains the exact misconception, with the number that exposes it. |
| Unsure and wrong | Offers a hint first, then explains. |

Every wrong answer maps to a named misconception, and the feedback shows the number that exposes it. The full design is in `docs/learning/`.

## Run it locally

You need Node 22 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run check    # the full quality gate
```

## Quality gates

`npm run check` runs types, the engine and content self checks, a WCAG contrast check of the palette, the build and a bundle size budget. Browser checks and the review loop are described in [docs/quality-gates.md](docs/quality-gates.md).

## Stack

React 19, TypeScript, Vite, Recharts, Tailwind CSS v4. Fonts and styles ship through npm, with no CDN. The isometric city is drawn in code as SVG, with no stock art.

## Project layout

| Path | What is there |
|---|---|
| `App.tsx`, `types.ts` | Game state and scene switching. State is saved in the browser. |
| `components/` | One file per scene or UI piece. |
| `content/` | Question banks (`finance.ts`, `genai.ts`) and their types. |
| `engine/` | Dana (`dana.ts`), the Finance logic (`finance.ts`), the prompt builder (`genai.ts`) and the question room (`room.ts`), each with a self check. |
| `data/districts.ts` | The six districts and their map plots. |
| `docs/learning/` | What the player learns at each stage. The source of truth for content. |
| `docs/art-direction.md` | Palette, isometric rules, motion and accessibility. |
| `docs/demo-plan.md` | Scope and build order of the demo. |

## Status

A demo you can play from start to finish: the introduction, the Financial District and the Chispa challenge. The other five districts are not built. Learning content for them is drafted in `docs/learning/`, and the next district waits for player feedback.

## Accessibility

Keyboard friendly controls, visible focus, no information by color alone, `prefers-reduced-motion` respected, and text contrast checked against the palette.

## Contributing and license

Released under the [MIT License](LICENSE). Feedback and ideas are welcome as [issues](https://github.com/Khalenanassers/Insight-City-Game/issues/new).
