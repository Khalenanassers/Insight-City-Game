# Insight City

A web game that teaches data literacy. You arrive in a city that runs on data, answer small challenges in its districts, and earn citizenship.

**Play the demo:** https://khalenanassers.github.io/Insight-City-Game/

## The problem

Data and AI now sit inside almost every job, and most people were never taught to question either. The gap is not about access to tools. Organizations have rolled out dashboards and AI assistants to everyone. What they lack is depth: people who can read a chart before trusting it, ask what a number leaves out, and check an AI answer before it goes into a decision.

Most corporate training chases reach. A one hour course for every employee ticks a box and changes little. A person who sat through it can still be fooled by a cut axis, a lucky spike, or a confident AI answer with one wrong number in it.

What closes the gap is critical thinking, practised on realistic cases and corrected right away. That is what Insight City is built for. Each challenge makes the player commit to an answer and say how sure they are. The game then shows what exposes the mistake, so the player learns to check, not only to know.

## The goal

Most people meet charts and numbers every day and are never taught to question them. Insight City teaches the habits that matter, by playing and not by lecture:

- Read a chart before trusting it.
- Compare change in percent, not in raw units.
- Tell a one off spike from a real trend.
- Notice a cut axis that makes a small change look huge.
- Size a decision to how sure the data really is.
- Use generative AI with care: give it context and a format, then check what it says.

It is built for adults who work with numbers but never studied statistics. A session is about 6 to 8 minutes.

## What is in the demo

1. **Landing, name and arrival.** A short skippable intro.
2. **Placement tutorial (about 90 seconds).** Three bar chart questions. Before each answer you say how sure you are (guess, think so, sure). Dana, the city guide, reacts to what you actually answered. You get a citizen ID card with your level and three skills.
3. **City map.** An isometric map with six districts. Only the Financial District is built so far.
4. **Financial District.** Mira, a loan officer, must pick which of two small shops to back. Five skills: read a line chart, percent change, spike versus trend, a truncated axis, and sizing a loan to the noise. A wrong answer serves a fresh variant of the same skill. A slider lets you preview what a loan would cost against a 20% repayment rule. The result card shows what is strong, what is fragile, what to watch, and one skill to train next.
5. **GenAI mini challenge (planned).** An assistant named Chispa answers the prompts you build. Content is written in `docs/learning/01b-genai-assistant.md`. The game code is not built yet.

All shops, people and numbers are invented, and the game says so. The 20% loan rule is a simplified teaching rule, not real banking practice.

## How the teaching works

Dana is a small rule based tutor. There is no live AI model, no network call and no API key. She tracks, per skill, whether you were right, how sure you were, and whether you used a hint.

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

`npm run check` runs types, the tutor and content self checks, a WCAG contrast check of the palette, the build and a bundle size budget. Browser checks and the review loop are described in [docs/quality-gates.md](docs/quality-gates.md).

## Stack

React 19, TypeScript, Vite, Recharts, Tailwind CSS v4. Fonts and styles ship through npm, with no CDN. The isometric city is drawn in code as SVG, with no stock art.

## Project layout

| Path | What is there |
|---|---|
| `App.tsx`, `types.ts` | Game state and scene switching. State is saved in the browser. |
| `components/` | One file per scene or UI piece. |
| `content/` | Question banks (`tutorial.ts`, `finance.ts`) and their types. |
| `engine/` | Dana (`dana.ts`) and the Finance logic (`finance.ts`), each with a self check. |
| `data/districts.ts` | The six districts and their map plots. |
| `docs/learning/` | What the player learns at each stage. The source of truth for content. |
| `docs/art-direction.md` | Palette, isometric rules, motion and accessibility. |
| `docs/demo-plan.md` | Scope and build order of the demo. |

## Status

A demo in progress. The tutorial and the Financial District are playable. The other five districts and the GenAI challenge are not built. Learning content for the later stages is drafted in `docs/learning/`.

## Accessibility

Keyboard friendly controls, visible focus, no information by color alone, `prefers-reduced-motion` respected, and text contrast checked against the palette.

## Contributing and license

Released under the [MIT License](LICENSE). Feedback and ideas are welcome as issues.
