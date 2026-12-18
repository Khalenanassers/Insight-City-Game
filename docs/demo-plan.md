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

## GenAI mini-challenge: Mira's AI assistant (added 2026-12-17)
About 90 seconds, after Finance Q5 and before the result card. Same Finance data, scripted assistant answers (no live AI, no API key). Three skills:
- **G1 prompt well:** pick the best prompt (goal, data, constraints, format, "flag what you are unsure of") over vague, role play only, contradictory or leading prompts.
- **G2 verify the output:** find the false claim in an AI summary by checking it against the chart.
- **G3 plan a project with AI:** the best first message states goal, users and constraints, and asks the AI for questions and assumptions before a plan.

Principles taught are durable (context, goal, constraints, format, verify, iterate), not tool tricks. The result card gets one extra row, "AI skill". Content: `docs/learning/01b-genai-assistant.md`.

**New in the game (decided with Khalena):** there is no AI assistant in the game yet, so the demo adds one: a new NPC named **Chispa** and a chat panel. Answers are scripted, no live model.

**Prompt builder (core interaction for g1, agreed):** the player toggles chips to compose a prompt, sees the prompt text build live, presses Send, and the assistant replies with a scripted answer whose quality depends on the chips chosen.
- Good chips: Goal, Context and data, Constraints, Format, Check ("flag what you are unsure of").
- Decoy chips: role play ("you are the world's best analyst"), leading ("prove the cafe is best"), filler.
- Answer tiers: no chips (generic), partial (useful but vague), good (specific), leading (confirms the bias).
- **g2 feeds from g1:** the answer the player just earned contains exactly one false claim, checkable against the chart. A good prompt improves the answer but the AI can still be wrong, so the player must verify.
- g3 (plan a project with AI) stays a short multiple choice.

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
| Adaptive engine (`engine/dana.ts`, tested) and question types | done |
| Question component (confidence step, hints) | not started |
| GenAI mini-challenge content (`01b-genai-assistant.md`) | draft written, assistant named Chispa, 10 open questions left for Khalena (defaults assumed) |
| Assistant NPC, chat panel, prompt builder | not started |
| New tutorial | done (placement, Dana reactions, skippable intro, ID card), browser tested at 390 wide |
| Finance scene and result card | done, browser tested at 390 wide |
| Hosting | config ready, decision pending |
