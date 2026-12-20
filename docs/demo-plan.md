# Demo plan

Agreed with Khalena on 2026-12-17. The demo is two things: the new tutorial and the Financial District. Everything else waits until people react to these.

## What the demo is
Landing, name, a short Dana introduction to data and AI literacy, city map, Finance story, result card. About 6 to 8 minutes, hosted at a link.

## The introduction: four short lines, not a lesson
Dana welcomes the player, names the habits of data literacy and AI literacy, and says a slip is fine. Skippable, then a citizen ID card (name and level). The placement quiz was retired on 2026-12-19: the questions did not read well and the districts teach the skills.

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
| Content docs, question schema | done (`fin_q5d` written 2026-12-20, Finance still needs Khalena's review) |
| Dana adaptive tutor spec | written, not built |
| `learning-designer` subagent | created |
| Adaptive engine (`engine/dana.ts`, tested) and question types | done |
| Question component (confidence step, hints) | not started |
| GenAI mini-challenge (`01b-genai-assistant.md`, Chispa) | built and in the demo, 10 open questions left for Khalena (defaults assumed) |
| Assistant NPC, chat panel, prompt builder | not started |
| Introduction | done (four Dana lines, skippable, ID card) |
| Finance scene and result card | done, browser tested at 390 wide |
| Hosting | config ready, decision pending |

## Close-out plan (2026-12-20)
The demo is live (`main`, 2026-12-19). Goal for tomorrow: checked, safe to share, and a way to collect feedback.

1. Play the live site end to end at 390 wide: introduction, city map, every Finance question including the loan desk, Chispa builder, check and plan, result card. Confirm the new wording reads right and nothing overflows.
2. Whole codebase `/code-review` at medium effort. Fix the important findings, log the round in `docs/quality-gates.md`.
3. Lazy load Recharts (bundle is 237 of 260 kB gzip).
4. Test with the OS reduced motion setting on. Audit the 1024 wide layout and the name screen at tablet width.
5. Add a reset progress button.
6. Add a way to give feedback, for example a form link on the result card.
7. Refresh `README.md`, which is stale.
8. Settle or write down as deferred: `fin_q5d`, the ten Chispa content decisions, the invented 20% loan rule.
9. Check animation speed on a real phone.
10. Better background for the split view: the city sits above the horizon and the floor below is empty. Design a street level or backdrop that fills the lower half (same colours and style). Affects the arrival and Finance intro scenes.
11. Share the link with a few players, then choose the next district from what they say.

Cut line: steps 1, 2, 6 and 11 close the demo. The rest can move to the next phase.

### Close-out result (2026-12-20)
Done: live site played end to end at 390 wide, whole codebase review round, street reflection background, Recharts loaded on demand (first screens 104 kB gzip, chart chunk loads during Mira's intro), Start over button, feedback link, 1024 wide audit (seven screens clean), README refresh. Not done: real phone speed check, `fin_q5d`, the ten Chispa content decisions, sharing with players.

Update 2026-12-20: `fin_q5d` is written and live in the flow (after a right q5 or q5b). The ten Chispa content decisions are settled in `docs/learning/01b-genai-assistant.md`, pending Khalena's check. Still to write: a g3 variant where the shortest answer is right.
