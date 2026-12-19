# Dana: the in-game adaptive tutor

Status: spec, not built. Replaces the scripted Dana in `ArrivalScene.tsx`.

Not to be confused with the `learning-designer` subagent, which is a development helper that writes this content. Dana is part of the game and runs in the player's browser.

## What it is
Dana is a rule-based adaptive tutor. After every answer she updates what she knows about the player, then decides what happens next: a hint, an explanation of the specific wrong belief, an easier variant, or moving on.

It is deterministic code. No network, no API key, no cost, works on free static hosting, and can be unit tested. An LLM can be added later for phrasing only (see "Optional LLM layer").

## Why rule-based first
- A live chat model on a static site needs a backend to hide the key: cost, abuse risk, and a demo that can fail in front of people.
- Every wrong option in the question banks is already tied to a named misconception. That is the data an adaptive tutor needs. No model is required to use it.
- Scoring and progression must be trustworthy. They stay in code, never in a model.

## What Dana tracks (per player)
```ts
interface SkillState {
  attempts: number;
  correct: number;          // answered right without the final hint
  lastCorrect: boolean;
  fragile: boolean;         // right but unsure, or right only after a hint
}

interface PlayerModel {
  skills: Record<string, SkillState>;        // key = skill id from the question bank
  misconceptions: Record<string, number>;    // key = misconception id, value = times chosen
  profile: 'new' | 'steady' | 'strong';      // set by the tutorial placement
  hintsUsed: number;
  calibration: { sureRight: number; unsureRight: number; unsureWrong: number; sureWrong: number };
}
```
Stored in localStorage (`insightCityGameState` v2). v1 data (`answeredQuestions` only) is migrated: each true becomes one correct attempt on that question's skill.

## Events in, decisions out
```ts
interface AnswerEvent {
  questionId: string;
  optionId: 'A' | 'B' | 'C' | 'D';
  confidence?: 'guess' | 'think' | 'sure';  // absent for tutorial (stage 0) questions
  hintsUsed: 0 | 1 | 2;
}

type Action = 'celebrate' | 'explain_misconception' | 'offer_hint' | 'serve_variant' | 'move_on';

interface Decision {
  action: Action;
  line: string;             // Dana's one line reaction
  nextQuestionId?: string;
}

// Pure function. No side effects, easy to test.
function decide(model: PlayerModel, event: AnswerEvent, bank: QuestionBank): { model: PlayerModel; decision: Decision };
```

## Confidence matrix
In the Financial District and the Chispa stage, before answering, the player picks: guess, think so, or sure. This is the most useful signal we have. The tutorial does not ask it (2 questions, kept short), so tutorial answers add nothing to `calibration`.

| | Right | Wrong |
|---|---|---|
| **Sure** | Mastered. Move on. | **Misconception.** Highest priority. Explain it, and bring the skill back later as a variant. |
| **Think so / guess** | Fragile. Move on, but schedule one more check. | Known gap. Hint, then explain. |

A player who is often "sure and wrong" gets a gentle note on the result card about checking their assumptions. That is a calibration lesson, and it is a feature, not a penalty.

## Placement (the tutorial)
Tutorial Q1 and Q2 are the placement test (`docs/learning/00-tutorial.md`). The tutorial has no confidence step. Placement uses right or wrong and hints used. Points per answer: right with no hint 2, right after a hint 1, wrong 0. Add the two.

| Total | Profile | Effect |
|---|---|---|
| 4 (both right, no hint) | `strong` | Hints are hidden by default (shown on request). Recommended order starts with a harder stage. Dana is brief. |
| 2 or 3 | `steady` | Default behavior. |
| 0 or 1 | `new` | Hint offered after the first wrong answer. Dana explains more. Easier variants available. |

Profile can change later: two stage answers in a row at the opposite level move it one step.

## Hint ladder
Each question has two hints in its data (see `question-schema.md`).
1. **Nudge:** points at where to look. "Check where the axis starts."
2. **Narrow:** removes one wrong option or names the idea. "Compare the bar lengths, not the labels."
3. **Reveal:** shown with the explanation after answering.

Using hint 1 or 2 means the answer counts as `fragile`, not as a clean correct. Hints cost no score, so asking is never punished.

## Feedback composer
1. Look up the chosen option's `misconception` in the question data.
2. Use `feedback.byOption[optionId]` as the explanation. It must show the number that exposes the mistake.
3. Add Dana's reaction line from the table below, by action and profile.
4. If this misconception was chosen before, say so: "This is the second time the unit slipped by. Watch the label on the axis."

| Action | `new` | `strong` |
|---|---|---|
| celebrate | "Yes. The Park is 0.8 km, the shortest bar." | "Right." |
| explain_misconception | Two sentences plus the number. | One sentence plus the number. |
| offer_hint | "Want a nudge?" (button) | Hint button only. |

Voice rules: one idea per line, say the number, never mock a wrong answer, never say only "wrong".

## Choosing what comes next
- **Inside a stage:** fixed order read, compare, interpret, critique, apply. Difficulty rises. The agent can insert one easier variant after a misconception, then continue.
- **Between stages:** the district map highlights the recommended next stage. Rule: the stage whose first skill is `fragile` or has an open misconception, otherwise the next in the learning path.
- **Spaced repeat:** a misconception chosen with "sure" comes back as a variant (same skill, different data) two stages later. This needs at least 2 variants per critique skill. Mark them `variantOf` in the bank.

## Mastery rule
A skill is mastered when it has 2 correct answers, the latest with no hints and not "unsure". A stage is complete when its required skills are mastered or after one variant retry. Passing is never blocked: the player can always move on, and the result card says what is still fragile.

## Result card (the demo finish)
Shown after a stage, and as the citizen ID after the tutorial.
- Skill bars or a small radar: mastered, fragile, not seen.
- Top strength, and the one skill to train next.
- Misconceptions to watch (max 2), in plain words.
- Calibration note if "sure and wrong" was frequent.
- Share image is a later idea, not for the demo.

## Optional LLM layer (later, not for the demo)
Only for rephrasing Dana's lines and answering "why?" free text.
- Goes through a serverless proxy with rate limiting. The key is never in the browser.
- It never decides scores, progression or correctness. It only edits the text of a feedback the code already chose.
- Always falls back to the templates if the call fails or is slow.
- No player name or other personal data is sent.

## Testing
Pure functions make this testable (needs Vitest, which is not installed yet):
- Placement: all 9 combinations of two answers (right clean, right with hint, wrong) map to the profile in the table above.
- Confidence matrix: all four cells produce the expected action.
- Hint use turns a correct answer into `fragile`.
- A repeated misconception changes Dana's line.
- v1 to v2 save migration.
- Scenario scripts: a "new" player and a "strong" player play the Financial stage, and the sequence of decisions is asserted.

## Build plan
1. Types and the pure `decide` function, plus tests.
2. Generalize `TutorialQuestion` into a `Question` component with hint buttons, and the confidence step for stages 1 and up (off for stage 0).
3. Replace scripted Dana in `ArrivalScene` with placement and the reaction lines.
4. Result card.
5. Reuse the same agent in the Financial District scene.

## Open questions
- Resolved: the confidence step is removed from the tutorial. Stages 1 and up keep it.
- Should `strong` players skip Financial Q1 entirely?
- How many variants per skill can we write before the demo? Minimum: 2 for `truncated_axis` and `change_vs_noise`.
- Where do hints get written? Proposal: in the question bank, 2 per question, reviewed like the distractors.
