# Demo plan

Agreed with Khalena on 2026-12-17. The demo is two things: the new tutorial and the Financial District. Everything else waits until people react to these.

## What the demo is
Landing, name, 90 second placement tutorial, city map, Finance story, result card. About 6 to 8 minutes, hosted at a link.

## The tutorial: a 90 second placement game, not a lesson
1. **Confidence before answer.** "How sure are you?" (guess, think so, sure). Wrong and sure is the most valuable signal, and it is engaging.
2. **Three questions that diagnose.** Tutorial Q1 to Q3 (read, units, question decides the answer) classify the player. The result sets Dana's style (more hints for beginners, challenge mode for strong players) and the recommended district order.
3. **Do something, not only click.** Tap the bar, drag a marker on the axis, or fix a deliberately bad chart.
4. **Dana reacts to the actual answer** in one line, instead of a fixed script.
5. **A reward:** a citizen ID card with a small skill profile, and the city lights up on the map.
6. **Skippable dialogue,** cut from 5 clicks to 2.

Content: `docs/learning/00-tutorial.md`. Dana's logic: `docs/learning/dana-adaptive-tutor.md`.

## The Financial District: one story with a decision at the end
Mira, a loan officer, must decide between two small shops, Harbor Cafe and Dock Bakery.

| Q | Kind | What |
|---|---|---|
| 1 | read | Highest month of the cafe's sales. |
| 2 | compare | Which shop grew more in percent, not units. |
| 3 | interpret | Is the bakery's jump a trend or a one off spike? |
| 4 | critique | A truncated axis makes a 3% change look huge. A toggle redraws it with a full axis. |
| 5 | apply | "Which shop do you back, and how much?" A slider shows the consequence. Best answer: "too early to say" or a smaller amount. |

Finish: a result card says what the player is strong at, what they missed, and which skill to train next.

Content: `docs/learning/01-financial-district.md`, rewritten around the two shop story by the `learning-designer` subagent (shared dataset, 5 questions, 2 variants each for Q4 and Q5, result card). Open questions in that file are for Khalena. The invented 20% repayment rule is not checked against real lending.

## Build order
1. Generalize the question component and add the adaptive engine (both stages need it).
2. The new tutorial.
3. The Finance scene and result card.
4. Host it, so a link can be shared early and tested with real people.

## Hosting
GitHub Pages, workflow already in `.github/workflows/deploy.yml`. Blocker: the repo is private, and Pages on a private repo needs a paid plan. Options: make the repo public, or use Cloudflare Pages or Netlify. Decision pending.

## Status
| Item | Status |
|---|---|
| Visual style, map, landing, tutorial look | done |
| Content docs, question schema | done (Finance two shop rewrite done, needs Khalena's review and `fin_q5d`) |
| Dana adaptive tutor spec | written, not built |
| `learning-designer` subagent | created |
| Question component and adaptive engine | not started |
| New tutorial | not started |
| Finance scene and result card | not started |
| Hosting | config ready, decision pending |
