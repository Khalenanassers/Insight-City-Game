# Learning design: Insight City

Purpose: define what the player learns at each stage, so questions, dialogue and scoring all serve a learning goal.

## Two readers
- Designers (Khalena, Claude): decide what each stage teaches.
- The game: later reads these as data (`/content`). Keep each stage file structured the same way.

## Learning path (draft, challenge this)
The six districts are currently all open at once, but the skills build on each other. Recommended order and the skill each one owns:

| Stage | File | Core skill | Builds on |
|---|---|---|---|
| 0 | `00-tutorial.md` | Read a bar chart | nothing |
| 1 | `01-financial-district.md` | Read change over time | stage 0 |
| 2 | `02-healthcare-hub.md` | Rates, base rates, risk | stage 1 |
| 3 | `03-urban-planning.md` | Spatial data and density | stage 0 |
| 4 | `04-logistics-center.md` | Averages, spread, outliers | stage 1 |
| 5 | `05-social-metrics-bureau.md` | Sampling, bias, survey design | stage 2 |
| 6 | `06-environmental-watch.md` | Trend vs noise, causation, uncertainty | stages 1, 2, 5 |

Open question: unlock in order (guided) or keep all open (free)? Free is nicer, but stage 6 is much harder than stage 1. Option: all open, with a recommended order shown on the map.

## Status
| Stage | Question bank |
|---|---|
| 0 Tutorial | 3 questions written (Q1 built) |
| 1 Financial | 5 questions written |
| 2 to 6 | plan only, questions not written |

Questions follow `question-schema.md`. Stage 1 is the model: copy its format for the next stages.

## Dana, the adaptive tutor
Dana adapts to the player: placement in the tutorial, a confidence step before each answer, a hint ladder, feedback tied to the exact misconception, and a result card. Spec: `dana-adaptive-tutor.md`.

## Who maintains this folder
The `learning-designer` subagent (`.claude/agents/learning-designer.md`) writes and reviews content here. Khalena decides what ships.

## Stage file template
Each stage file has:
1. **Player takeaway**: one sentence, what they can do after.
2. **Learning objectives**: measurable, start with a verb.
3. **Concepts**: terms the player meets.
4. **Common misconceptions**: the wrong beliefs the questions must catch.
5. **Chart types used**
6. **Question plan**: count, format, difficulty ramp.
7. **Feedback rule**: what wrong answers teach.
8. **Pass criteria**
9. **Story hook**: the NPC and scenario.

## Cross cutting rules
- Wrong answers are designed from misconceptions. Each distractor maps to one misconception.
- Feedback explains why, in one or two sentences, not just correct or wrong.
- Difficulty ramps inside a stage: read it, compare it, interpret it, critique it.
- Every stage ends with one critique question: "What is wrong with this chart?"
- Data in questions is realistic but invented. Say so in the story, never present it as real statistics.

## Citizenship levels (draft, to decide)
Score across all six districts. Proposed tiers: Visitor, Resident, Citizen, Councilor. Thresholds not set. Needs a decision: percent correct, or skills mastered per stage?

## Skills tracking idea
Store per skill, not only a score: `{ skillId: { seen, correct } }`. Lets the end screen say "strong on trends, weak on sampling". Requires fixing the state merge bug first (see `CLAUDE.md`).
