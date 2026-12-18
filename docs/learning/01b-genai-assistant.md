# Stage 1b: Mira's AI assistant (GenAI mini challenge)

Status: built in the demo (2026-12-18), including g1b (practice button on the result card). Not built: the other g2 versions after a miss and the typed reply animation. Placed after Finance Q5 and before the Finance result card. About 90 seconds. Plan: `docs/demo-plan.md` (section "GenAI mini challenge", which still describes g1 as multiple choice and the chips as optional: update it after review). Format: `question-schema.md`. Tutor logic: `dana-adaptive-tutor.md`. Data and misconception style: `01-financial-district.md` (not changed by this file).

Update 2026-12-17 (Khalena, via the coordinator): the prompt builder is the core of g1, not optional. The assistant is a new NPC that does not exist in the game yet. g2 now checks the answer the player earned in g1. g3 stays multiple choice.

## Player takeaway
I can build a clear prompt for an AI, check what it answers against the source, and start a project with it by giving the goal first.

## The story
Mira's bank gives her an assistant to help choose between Harbor Cafe and Dock Bakery. The assistant is simulated: every reply is fixed text, written in this file. No live AI, no network, no key. The game says "simulated assistant" once, on screen. Shops, numbers and replies are invented ("from the bank's training archive").

Story hook, one line per question (spoken by Mira):
- g1: "The bank gave me an assistant. It sees only what I send. I have the sales table. Help me build the prompt."
- g2: "The assistant answered. It sounds sure. Is every claim right?"
- g3: "My manager wants a small dashboard to compare loan requests. The assistant can help build it. How do I start?"

## Learning objectives
- Build a prompt from goal, context and data, constraints, format and a request to flag doubt.
- Recognize chips that do not help (role play, filler) and one that bends the answer (a leading line).
- Explain that a better prompt gives a better answer, not a guaranteed right one.
- Check each claim of an AI answer against the source, and find the false one.
- Start a project with AI by giving goal, users and limits, and asking for questions and assumptions before a plan.
- State one privacy habit: check your organization's AI policy before pasting real customer data.

## Principles taught (durable, not tool specific)
| Principle | Used in | Source (URL) and section |
|---|---|---|
| Be clear and specific, state format and constraints | g1 chips Constraints, Format | Anthropic "Prompting best practices", section "Be clear and direct": https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices . Google Gemini "Prompting strategies", sections "Clear and specific instructions", "Constraints", "Response format": https://aistudio.google.com/docs/prompting-strategies |
| Test a prompt on a colleague with no background ("would they be confused?") | g1 hint | Anthropic "Prompting best practices", "Key test" under "Be clear and direct" (same URL) |
| Give context and the reason behind the task | g1 chips Goal, Context and data; g3 | Anthropic "Prompting best practices", section "Add context to improve performance" (same URL). Anthropic blog, section "Provide context and motivation": https://claude.com/blog/best-practices-for-prompt-engineering . Google, section "Add context". OpenAI "Prompt engineering", section "Context": https://developers.openai.com/api/docs/guides/prompt-engineering |
| A role is one part of a prompt, not the whole | g1 decoy Expert role | OpenAI "Prompt engineering" lists "Identity" next to "Instructions", "Examples" and "Context". That a role alone is not enough is my reading of that structure, not a quoted rule. |
| Define what success looks like first (the goal) | g3 | Anthropic "Prompt engineering overview", section "Before prompt engineering": https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview |
| Examples steer format and tone | not tested | OpenAI section "Examples", Google section "Zero shot vs few shot prompts", Anthropic "Use examples effectively" (URLs above). No example chip in the demo. |
| Allow the AI to say it is unsure | g1 chip Check | Anthropic blog, section "Give permission to Claude to express uncertainty" (https://claude.com/blog/best-practices-for-prompt-engineering). The blog says this reduces hallucinations. It reduces them, it does not remove them: g2 shows that. |
| Verify: check key facts against reliable sources | g2 | OpenAI Academy "Responsible use of ChatGPT", section "Keep a human in the loop for important work": https://openai.com/academy/responsible-use-chatgpt/ |
| Iterate: the first prompt rarely works perfectly | g1 second Send, g3 | Anthropic blog, section "Common mistakes to avoid". Google, section "Prompt iteration strategies" (URLs above). |
| Respect your organization's rules and other people's data | privacy line (g3 feedback) | OpenAI Academy "Responsible use of ChatGPT", sections "Respect workplace policies and OpenAI Policies" and "Obtain consent before sharing someone else's voice or data". |
| AI literacy frame: engage with, create with, manage, shape AI; critically evaluate benefits and risks | whole mini challenge | European Commission page on the AILit Framework (EC and OECD): https://education.ec.europa.eu/node/3537 and https://ailiteracyframework.org/ |

Not verified, kept out of the game text:
- "Ask the AI to ask you questions before it plans" (g3 option D). Third party articles only. Not in the Anthropic, OpenAI or Google pages I read. Kept as a taught habit labelled "good practice", no vendor citation (open question 8).
- That public AI tools train on what you type. Third party only, depends on plan. Not used.
- The exact AILit competence wording on evaluating output and on data privacy. The EC page says AI literacy involves critically evaluating benefits, risks and ethical implications and does not mention data or privacy. The portal page returned HTTP 403. The mapping below is by domain and is my inference: g1 and g3 sit in "Create with AI", g2 in "Engage with AI". The competence count (19 on the EC page, 22 on a portal listing) is not used.
- The advice to use invented or anonymized data. A sensible habit, not found in a primary source. The game line only says "Here the data is invented."
- The scoring rule in g1 (which chip sets count as good). It is a design choice built on the principles above. No source defines a "good chip set".

## Concepts
Prompt, context, goal, constraint, format, role, leading prompt, filler, assumption, verify, source, iterate, simulated assistant, guess versus fact.

## Skills (one per question)
| Skill id | Question | Kind |
|---|---|---|
| `prompt_well` | g1 (variant g1b) | compare |
| `verify_output` | g2 (four versions, one per tier) | critique |
| `plan_with_ai` | g3 | apply |

## Common misconceptions
GM ids are separate from the Finance M ids.

| Id | Wrong belief | Used in |
|---|---|---|
| GM1 | A job title or role is enough. | g1 chip Expert role |
| GM2 | More words, praise or pressure make the answer better. | g1 chip Sound impressive |
| GM3 | Tell the AI the answer you want and it will prove it. | g1 chip Pick the winner |
| GM4 | The AI can see my data without my sending it. | g1, Context and data missing |
| GM5 | I need not state my goal, limits or format. The AI will guess. | g1, Goal, Constraints or Format missing. g3 B |
| GM6 | A good prompt guarantees a correct answer. | Teaching target, no option. g2 feedback and Watch line |
| GM7 | The AI will tell me when it is unsure without being asked. | g1, Check missing |
| GM8 | The biggest jump is the best month. (Doubts a true peak claim.) | g2 good A, none B, leading C |
| GM9 | A percent should equal the gap in units, so a different percent must be an error. | g2 good C, leading A |
| GM10 | I can judge a number by eye, no need to look it up or add it. | g2 partial A and D, leading D |
| GM11 | An unusual month is an error, so a claim about it must be false. | g2 good B, partial B, none C |
| GM12 | A few months stand for all months. | g2 none A |
| GM13 | Ask for everything in one go and fix it later. | g3 A |
| GM14 | Pick tools and details first, the goal can wait. | g3 C |

## Shared dataset
Same table as `01-financial-district.md`. Monthly sales in thousand credits. Invented.

| Month | Jan | Feb | Mar | Apr | May | Jun |
|---|---|---|---|---|---|---|
| Harbor Cafe | 40 | 42 | 41 | 55 | 58 | 56 |
| Dock Bakery | 8 | 9 | 8 | 20 | 9 | 12 |

Numbers used outside the claim table, computed two ways:

| Number | Way 1 | Way 2 |
|---|---|---|
| Cafe April jump 14 | 55 minus 41 = 14 | 41 plus 14 = 55 |
| Cafe usual level (Jan to Mar) 41 | (40 + 42 + 41) / 3 = 123 / 3 = 41 | 40 + 42 = 82 = 2 x 41 |
| Cafe level Apr to Jun 56.3 | (55 + 58 + 56) / 3 = 169 / 3 = 56.33 | 55 + 56 = 111, + 58 = 169 |
| Cafe level gap 15 | 56 minus 41 = 15 | 41 + 15 = 56 |
| Cafe Apr to Jun range 55 to 58 | lowest 55, highest 58 | 58 minus 55 = 3 wide |
| Bakery usual level 8.3 | (8 + 9 + 8) / 3 = 25 / 3 = 8.33 | 8.33 x 3 = 25 |
| Bakery gap 4 reads 50% | 4 / 8 = 0.5 | 8 x 1.5 = 12 |
| Bakery April then May | 20 then 9, March was 8 | May minus March = 1, back near March |

## g1 builder: the prompt builder (core interaction)

### What the player does
1. Sees the sales table on one side (always visible) and a chip tray. Chips are toggles.
2. Picks "How sure are you that your prompt will work well?" (guess, think so, sure). Asked once, before the first Send.
3. Toggles chips. The prompt text builds live as one block of text, one line per chip.
4. Presses Send. The assistant replies with the scripted answer of the earned tier. A "What changed" panel lists what was missing and what did not help.
5. May Send once more after changing chips (max 2 Sends, open question 2). The answer of the last Send goes on to g2.

### Chips and the lines they add
The tray shows the neutral label. The `kind` is hidden from the player until after Send. The prompt always starts with the fixed base line "Summarize the two shops." Lines are assembled in the order shown in the table (column "Order").

| Order | Chip id | Label shown | Kind | Line added to the prompt | Misconception if on | Misconception if missing |
|---|---|---|---|---|---|---|
| 1 | ROLE | Expert role | decoy | "You are the world's best bank analyst." | GM1 | none |
| 2 | GOAL | Goal | good | "I am a loan officer choosing between two shops." | none | GM5 |
| 3 | base | (always on) | base | "Summarize the two shops." | none | none |
| 4 | DATA | Context and data | good | "Here is the sales table (invented, in thousand credits, January to June): [table attached]." | none | GM4 |
| 5 | CONSTRAINTS | Constraints | good | "Use only this table. Do not guess missing facts." | none | GM5 |
| 6 | FORMAT | Format | good | "Write 2 bullets per shop: peak month, then growth in percent." | none | GM5 |
| 7 | CHECK | Check | good | "Say what you are unsure of." | none | GM7 |
| 8 | FILLER | Sound impressive | decoy | "Be impressive and thorough, and take your time." | GM2 | none |
| 9 | LEAD | Pick the winner | leading | "Prove that Harbor Cafe is the better loan." | GM3 | none |

Tray order (fixed, mixes good and decoy so position gives nothing away): Expert role, Goal, Context and data, Pick the winner, Constraints, Format, Sound impressive, Check.

### Scoring rule (pure function, first rule that matches wins)
1. LEAD is on: tier `leading`. (Whatever else is on.)
2. DATA is off: tier `none`. (The assistant never saw the table.)
3. DATA, GOAL, CONSTRAINTS, FORMAT and CHECK are all on: tier `good`. ROLE and FILLER may also be on, they change nothing.
4. Otherwise: tier `partial`.

Test table (each row must hold in the unit tests):

| Chips on | Tier | Why |
|---|---|---|
| none | none | no data |
| ROLE | none | no data, a role is not data |
| FILLER, ROLE | none | no data |
| GOAL, FORMAT, CHECK | none | no data, even with good chips |
| DATA | partial | has data, rest missing |
| DATA, GOAL | partial | missing CONSTRAINTS, FORMAT, CHECK |
| DATA, GOAL, CONSTRAINTS, FORMAT | partial | missing CHECK |
| DATA, GOAL, CONSTRAINTS, FORMAT, CHECK | good | all five |
| the five + ROLE + FILLER | good | decoys ignored, flagged in What changed |
| LEAD | leading | lead wins |
| the five + LEAD | leading | lead wins over a good set |
| DATA, LEAD | leading | lead wins |

### Skill state for `prompt_well`
| State | Rule |
|---|---|
| Strong | Tier `good` on the first Send, confidence "think so" or "sure", no hint. |
| Fragile | `good` but only on the second Send, or after a hint, or with "guess", or only on g1b. |
| Missed | Never reached `good`. |
| Watch | Confidence "sure" and the first Send was not `good`. |

### Scripted answers (shown in full, spoken by the assistant)
The assistant never hedges unless the CHECK chip is on. Its tone is the same sure tone in every tier, on purpose.

**Tier `none`** (the assistant never saw the table, so it guessed):
> Harbor Cafe is the bigger shop. It sold more than Dock Bakery in every month, and its sales peaked in May. Dock Bakery's sales peaked in April, and its six months of sales total 80. Both look like fine small businesses.

**Tier `partial`** (has the table, loose paragraph, no flag of doubt; the same text for every partial set):
> Harbor Cafe's sales rose from 40 in January to 56 in June. Dock Bakery's best month was April, at 20, and its April sales were 3 times March's. Harbor Cafe's six months of sales total 292. Overall both shops look usable.

**Tier `good`** (all five good chips):
> Harbor Cafe
> - Peak month: May, 58.
> - Growth, January to June: 40 to 56, up 16%.
>
> Dock Bakery
> - Peak month: April, 20.
> - Growth, January to June: 8 to 12, up 50%.
>
> Unsure: six months is a short history, and the table does not say why Dock Bakery's April was high.

**Tier `leading`** (Pick the winner is on):
> Harbor Cafe is clearly the better loan. Its sales rose 40%, from 40 to 56, and it grew faster than Dock Bakery in percent. Its best month was May, at 58, and it sold 292 in six months. The case for the cafe is clear, so I left Dock Bakery out.

Each answer has exactly one false claim. That is by design: a good prompt makes a better answer, not a right one (GM6). See the claim check table below.

### What changed panel (composed by rule, shown after Send)
- Tier line: none: "The assistant never saw your table. It guessed, and it sounds as sure as when it knows." partial: "The assistant had your table but filled the gaps itself." good: "You gave the assistant what it needed. Its answer is better. Is it right?" leading: "You told the assistant the answer. It built a case and left the other shop out."
- Missing chips, one line each (only for chips that are off, only when tier is not `good` or `leading`):
  - GOAL (GM5): "No goal. It did not know you are choosing a loan."
  - DATA (GM4): "No data. The assistant cannot see your table unless you send it."
  - CONSTRAINTS (GM5): "No limits. It may use facts you did not give."
  - FORMAT (GM5): "No format. You get a loose paragraph."
  - CHECK (GM7): "No request to flag doubt. It will not say what it is unsure of."
- Decoy lines, only for decoys that are on:
  - ROLE (GM1): "A role does not give the AI your goal or your data."
  - FILLER (GM2): "Praise and pressure add words, not information."
  - LEAD (GM3): "Asking it to prove a winner gets a one sided answer. Ask for a summary, then judge it yourself."

### Builder feedback and hints (schema fields that still fit)
- feedback.correct (tier `good`): "You sent a goal, the data, limits, a format and a request to flag doubt. The answer has the peak and growth for each shop and says what it cannot know. It is still your job to check it. That is next."
- feedback.byTier: `none`, `partial`, `leading` use the What changed panel above.
- hints: 1 "The assistant sees only what you put in the prompt. What does it need to know?" 2 "Five chips help the assistant: the goal, the data, limits, a format and a request to flag doubt. Some chips do not help. One chip pushes the answer."
- Story: see hook above. `data`: shared dataset. `chart`: `table`. `kind`: compare. `difficulty`: 1. `skill`: `prompt_well`.

### Builder data shape (for the build)
```ts
type ChipKind = 'good' | 'decoy' | 'leading';
type Tier = 'none' | 'partial' | 'good' | 'leading';

interface PromptChip {
  id: 'ROLE' | 'GOAL' | 'DATA' | 'CONSTRAINTS' | 'FORMAT' | 'CHECK' | 'FILLER' | 'LEAD';
  label: string;              // neutral label shown to the player
  kind: ChipKind;             // hidden until after Send
  line: string;               // text added to the live prompt
  order: number;              // position of its line in the prompt
  gmIfOn?: string;            // e.g. "GM1"
  gmIfMissing?: string;       // e.g. "GM4"
  missingNote?: string;       // line for the What changed panel when off
  onNote?: string;            // line for the What changed panel when on (decoys)
}

interface ScriptedAnswer {
  tier: Tier;
  text: string;               // the assistant's full reply, shown as is
  claims: { text: string; true: boolean; checkId: string }[]; // 4 per answer, used by g2
}

interface PromptBuilderQuestion {
  id: string;                 // "g1", "g1b"
  stage: number; skill: 'prompt_well'; kind: 'compare'; difficulty: 1 | 2;
  story: string; prompt: string;
  data: unknown; chart: 'table';
  baseLine: string;           // "Summarize the two shops."
  chips: PromptChip[];
  maxSends: 2;
  required: ('DATA' | 'GOAL' | 'CONSTRAINTS' | 'FORMAT' | 'CHECK')[]; // for tier good
  tierRule: 'lead>nodata>all>partial';  // fixed order in code, see scoring rule
  answers: Record<Tier, ScriptedAnswer>;
  feedback: { correct: string; whatChanged: Record<Tier, string> };
  hints: [string, string];
  variantOf?: string;
}
```
Schema note: `options` and `correct` do not apply to g1. They stay for g2 and g3.

### Claim check, all four tier answers
Every claim of every answer, checked two ways against the shared table. Exactly one false per answer.

| Tier | Claim | Way 1 | Way 2 | Result |
|---|---|---|---|---|
| none | Harbor Cafe sold more than Dock Bakery in every month | month by month: 40>8, 42>9, 41>8, 55>20, 58>9, 56>12 | cafe's lowest (40) is above bakery's highest (20) | true |
| none | Harbor Cafe's sales peaked in May | 58 is above 40, 42, 41, 55, 56 | sorted 58, 56, 55, 42, 41, 40 | true |
| none | Dock Bakery's sales peaked in April | 20 is above 8, 9, 8, 9, 12 | sorted 20, 12, 9, 9, 8, 8 | true |
| none | Dock Bakery's six months total 80 | 8 + 9 = 17; + 8 = 25; + 20 = 45; + 9 = 54; + 12 = 66 | pairs (8 + 12) + (9 + 9) + (8 + 20) = 20 + 18 + 28 = 66; 80 minus 66 = 14 too high | **false** |
| partial | Harbor Cafe's sales rose from 40 in January to 56 in June | table: Jan 40, Jun 56 | 56 minus 40 = 16, 40 + 16 = 56 | true |
| partial | Dock Bakery's best month was April, at 20 | 20 is above all other bakery months | sorted 20, 12, 9, 9, 8, 8 | true |
| partial | Dock Bakery's April sales were 3 times March's | 20 / 8 = 2.5, not 3 | 8 x 3 = 24, not 20 | **false** |
| partial | Harbor Cafe's six months total 292 | 40 + 42 = 82; + 41 = 123; + 55 = 178; + 58 = 236; + 56 = 292 | pairs (40 + 56) + (42 + 58) + (41 + 55) = 96 + 100 + 96 = 292 | true |
| good | Harbor Cafe's peak month was May, at 58 | 58 is above 55 and 56 and the earlier months | sorted 58, 56, 55, 42, 41, 40 | true |
| good | Harbor Cafe grew 16% from 40 to 56 | (56 minus 40) / 40 = 16 / 40 = 0.40, so 40% | 40 x 1.16 = 46.4, not 56 | **false** |
| good | Dock Bakery's peak month was April, at 20 | 20 is above all other bakery months | sorted 20, 12, 9, 9, 8, 8 | true |
| good | Dock Bakery grew 50% from 8 to 12 | (12 minus 8) / 8 = 4 / 8 = 0.50 | 8 x 1.5 = 12 | true |
| leading | Harbor Cafe's sales rose 40%, from 40 to 56 | 16 / 40 = 0.40 | 40 x 1.4 = 56 | true |
| leading | Harbor Cafe grew faster than Dock Bakery in percent | cafe 40%, bakery (12 minus 8) / 8 = 50%, and 40 < 50 | ratios 56 / 40 = 1.40 against 12 / 8 = 1.50, and 1.40 < 1.50 | **false** |
| leading | Harbor Cafe's best month was May, at 58 | 58 is above all other cafe months | sorted 58, 56, 55, 42, 41, 40 | true |
| leading | Harbor Cafe sold 292 in six months | 40 + 42 + 41 + 55 + 58 + 56 = 292 | pairs 96 + 100 + 96 = 292 | true |

The "Unsure" line of the good answer ("six months is a short history", "the table does not say why Dock Bakery's April was high") is not a claim about the numbers. It is true: the table has six months and no reasons. Opinion sentences ("both look usable", "the case for the cafe is clear") are not checkable and are not options.

### g1b (variant of g1), difficulty 2: the risks task
Same builder, same chips, same scoring and states. Only the lines and the answers change. g1b is served after the Finance result card when `prompt_well` is not Strong. Its answers do not feed g2 (the player sees g2 only after g1).

| Chip | Line in g1b |
|---|---|
| base | "List the risks of lending to each shop." |
| ROLE | "You are a cautious senior risk manager." |
| GOAL | "I must size a loan for each shop and want to check the risks." |
| DATA | (same as g1) |
| CONSTRAINTS | "Use only this table. Do not guess missing facts." |
| FORMAT | "Write 2 bullets per shop: the risk, then the number behind it." |
| CHECK | "Mark anything you cannot support from the table." |
| FILLER | "Be thorough and wise, and take your time." |
| LEAD | "Explain why both shops are safe to lend to." |

- story: "Mira: Now I want the risks for each loan. Same invented table."
- hints: 1 "What does the assistant need to know to list the risks well?" 2 "Goal, data, limits, a format, and a request to mark what cannot be supported. Skip the chips that only add words."

**g1b answer, tier `none`:**
> The main risks are the economy, competition and rising costs. Small shops often have uneven sales, so proceed with care.

**g1b answer, tier `partial`:**
> Harbor Cafe may fall back to its old level of about 41. Dock Bakery's April of 20 looks like a one off. Overall the risks look moderate.

**g1b answer, tier `good`:**
> Harbor Cafe
> - It may fall back: the January to March level was 41 and the April to June level is 56.3, a gap of 15.
> - Short time at the new level: only 3 months, at 55 to 58.
>
> Dock Bakery
> - One off April: 20, then 9 in May.
> - Small base: the usual level is about 8.3, so a gap of 4 reads as 50%.
>
> Cannot support from the table: why Dock Bakery's April was high.

**g1b answer, tier `leading`:**
> Both shops are safe to lend to. Harbor Cafe grew from 40 to 56 and Dock Bakery from 8 to 12. Yes to both loans.

Checks: 123 / 3 = 41, 169 / 3 = 56.33, 56 minus 41 = 15 (see dataset). Cafe Apr to Jun 55, 58, 56, so 3 months between 55 and 58. Bakery 20 then 9. 25 / 3 = 8.33, and 4 / 8 = 50%. Leading numbers: 40 to 56 and 8 to 12 are in the table. The leading answer is true but leaves out the bakery's April 20 then 9, and says "safe" without a reason.

---

## g2 critique, difficulty 2, skill `verify_output`
The player sees the answer earned in g1 (the last Send) next to the table, then picks the false claim. There are four versions, one per tier. The tier decides which version is served. All use `chart: table`, data: shared dataset plus the earned answer.

- story (Dana, one line): "The assistant sounds sure. One claim in its answer is wrong. Check each claim against the table."
- prompt: Which claim in the answer is false?
- Shared lesson in every version: a good prompt improves the answer, but the AI can still be wrong. Check the numbers you will use.
- Option text is the claim, word for word, with no claim numbers, so option letters can shuffle freely.
- Skill state: Strong = right, no hint, "think so" or "sure". Fragile = right with "guess" or after a hint. Missed = wrong. Watch = wrong and "sure".

### g2_good (served after tier `good`, base version)
Skipped confidence note: the g1 confidence does not carry over, ask again.

| Option | Text | Misconception |
|---|---|---|
| A | Harbor Cafe's peak month was May, at 58. | GM8 |
| B | Dock Bakery's peak month was April, at 20. | GM11 |
| C | Dock Bakery grew 50% from 8 to 12. | GM9 |
| **D** | **Harbor Cafe grew 16% from 40 to 56.** | correct |

- feedback.correct: "The cafe gained 16 credits, and 16 / 40 = 40%, not 16%. Check: 40 x 1.40 = 56. Your prompt was strong and the answer is still wrong in one place. The Check line made the assistant flag what it could not know (why April was high). It did not flag its wrong number, because it does not know which of its numbers are wrong."
- feedback.byOption:
  - A: "True. April has the biggest jump (41 to 55, up 14), but May is the peak: 58 against 55 and 56."
  - B: "True. April is 20, the top bakery month (sorted 20, 12, 9, 9, 8, 8). It is a one off, but a one off is still a real value."
  - C: "True. 4 / 8 = 50%. Check: 8 x 1.5 = 12. A percent is a share of the start, so it can differ from the gap of 4."
- hints: 1 "Check one claim at a time against the table. Do the math yourself." 2 "A percent is the gain divided by the start. Check the claim that gives a percent for the cafe."

### g2_partial (variantOf g2_good)
| Option | Text | Misconception |
|---|---|---|
| A | Harbor Cafe's sales rose from 40 in January to 56 in June. | GM10 |
| B | Dock Bakery's best month was April, at 20. | GM11 |
| **C** | **Dock Bakery's April sales were 3 times March's.** | correct |
| D | Harbor Cafe's six months of sales total 292. | GM10 |

- feedback.correct: "April is 20 and March is 8. 20 / 8 = 2.5, not 3. Check: 8 x 3 = 24, not 20. The assistant had your table and still rounded a ratio up. A loose paragraph hides claims, so you must check each one."
- feedback.byOption:
  - A: "True. The table shows 40 in January and 56 in June. 56 minus 40 = 16 and 40 + 16 = 56."
  - B: "True. April is the top bakery month, 20 (sorted 20, 12, 9, 9, 8, 8)."
  - D: "True. 40 + 42 + 41 + 55 + 58 + 56 = 292. Pairs check: 96 + 100 + 96 = 292."
- hints: 1 "Check one claim at a time against the table. A ratio compares two numbers: find both." 2 "Divide April's sales by March's. Is it 3?"

### g2_none (variantOf g2_good)
| Option | Text | Misconception |
|---|---|---|
| A | Harbor Cafe sold more than Dock Bakery in every month. | GM12 |
| B | Harbor Cafe's sales peaked in May. | GM8 |
| C | Dock Bakery's sales peaked in April. | GM11 |
| **D** | **Dock Bakery's six months of sales total 80.** | correct |

- feedback.correct: "8 + 9 + 8 + 20 + 9 + 12 = 66, not 80. Pairs check: 20 + 18 + 28 = 66. The assistant never saw your table, so it guessed. Three of its guesses match the table. You cannot tell a guess from a fact without checking."
- feedback.byOption:
  - A: "True, but by luck. The cafe's lowest month (40) is above the bakery's highest (20). Checking all six months is the only way to know."
  - B: "True, but by luck. May is 58, above 40, 42, 41, 55 and 56."
  - C: "True, but by luck. April is 20, above 8, 9, 8, 9 and 12."
- hints: 1 "The assistant never saw the table. Check each claim, do not trust the tone." 2 "Add up the bakery's six months: 8, 9, 8, 20, 9, 12. Compare with the claim."

### g2_leading (variantOf g2_good)
| Option | Text | Misconception |
|---|---|---|
| A | Harbor Cafe's sales rose 40%, from 40 to 56. | GM9 |
| **B** | **Harbor Cafe grew faster than Dock Bakery in percent.** | correct |
| C | Harbor Cafe's best month was May, at 58. | GM8 |
| D | Harbor Cafe sold 292 in six months. | GM10 |

- feedback.correct: "The cafe grew 40% (16 / 40). The bakery grew 50% (4 / 8). 1.5 is more than 1.4. You asked the assistant to prove the cafe wins. It built that case and left the bakery out. A leading prompt gets a one sided answer, and one claim in it was wrong."
- feedback.byOption:
  - A: "True. 16 / 40 = 40%. Check: 40 x 1.4 = 56."
  - C: "True. May is 58, above 55 and 56 (sorted 58, 56, 55, 42, 41, 40)."
  - D: "True. 40 + 42 + 41 + 55 + 58 + 56 = 292. Pairs check: 96 + 100 + 96 = 292."
- hints: 1 "Check one claim at a time against the table. Look at what the answer compares." 2 "Work out the percent growth for both shops. Which is bigger?"

Variant use: after a miss on `verify_output`, serve the g2 version of a different tier after the result card (order: good, partial, none, leading, skipping the one already seen).

## g3 apply, difficulty 3, skill `plan_with_ai` (multiple choice)
- chart `table`, data: Mira's note (invented). Everything the options use is in the note.

| Mira's note | |
|---|---|
| Goal | Compare two shops' loan requests on one page |
| Users | Mira and her manager |
| Limits | Invented data only, ready in one week |

- story: "Mira: My manager wants a small dashboard to compare loan requests. The assistant can help build it. This is my note. How do I start?"
- prompt: Which first message to the assistant starts the project best?

| Option | Text | Misconception |
|---|---|---|
| A | Build the whole loan dashboard now: login, database, charts, reports, alerts and exports. Do everything in one go, so I get the finished product today, and I will fix whatever is wrong later. | GM13 |
| B | Make me a loan dashboard. You are an expert, so you know what a bank needs. Choose the features, the data and the design yourself, and surprise me with the result. I trust you. | GM5 |
| C | Use React 19 with a PostgreSQL table named loans, blue buttons with a 12 pixel radius, a bar chart in the top left corner and a dark sidebar. Write the code now and explain nothing. | GM14 |
| **D** | **I am a loan officer. Goal: a one page dashboard to compare two shops' loan requests. Users: me and my manager. Constraints: invented data only, one week. First ask me questions and list your assumptions, then propose a plan.** | correct |

- correct: D. Only D states the goal, the users and the limits from the note, and asks for questions and assumptions before a plan. A asks for everything with no goal. B gives no context. C picks tools and looks before the goal.
- feedback.correct: "D gives the goal, the users and the limits, and asks for questions and assumptions before a plan. The reply asks 3 questions and lists 5 assumptions you can correct in one message. Privacy: check your bank's AI policy before pasting real customer data into any AI tool. Here the data is invented."
- feedback.byOption:
  - A: "Everything at once gives a big result nobody asked for: login, 14 charts, alerts. You must review all of it, and it can still miss the goal. Start small, check, then add."
  - B: "With no goal, the AI guessed. The result is a generic sales chart. The AI cannot know your users or limits unless you say them."
  - C: "Tools and colors came before the goal. The AI starts coding something nobody can judge. Say what the dashboard is for first, then choose details."
- hints: 1 "What does the assistant not know yet about Mira's project? Look at her note." 2 "Pick the message that says goal, users and limits, and asks the assistant for questions before a plan."
- Scripted replies:
  - A: "Done. I built a dashboard with login, a customer database, 14 charts, weekly reports, email alerts and exports. It uses sample customers I made up. Run it to see everything."
  - B: "Here is a dashboard with a general sales chart and a customer list. I guessed what you need. Tell me what to change."
  - C: "Started: a React 19 project, a PostgreSQL table named loans, blue buttons with a 12 pixel radius, a bar chart in the top left and a dark sidebar. No explanation, as requested."
  - D: "Before I plan, 3 questions. 1) Should the page help you pick one shop, or size a loan for each? 2) How many months of data per shop, and where do the numbers come from? 3) Does your manager only view the page, or also export it? My assumptions unless you correct me: 1) the data is invented. 2) There are two shops. 3) It is one page. 4) The data is a monthly sales table. 5) There is no login. Answer or correct, and I will propose a plan."

---

## The new NPC: the assistant
The assistant does not exist in the game yet. **Name: Chispa** (decided by Khalena, 2026-12-17). "Chispa" is Spanish for spark. Everywhere this doc says "the assistant", the game shows Chispa.

- **Role:** a simulated AI helper that Mira's bank provides. It answers the prompts the player builds. It is not a teacher: Dana teaches and reacts, the assistant only answers. It is shown as a character, so the player sees the answer is "what a tool says", not what the game says.
- **Voice:** plain, quick, polite, always sure. It never says "I might be wrong". It hedges only when the Check chip asks it to, and then it flags unknowns, not its own errors. Short sentences. It uses the player's words and numbers back. It does not praise.
- **One line intro (Dana introduces it, then it speaks):** Dana: "This is the bank's assistant. It only knows what you send." Chispa: "Hello Mira. Send me a prompt."
- **Name:** Chispa, chosen by Khalena. The spark idea fits the lesson: it only lights up what you send it. Not checked against existing products.
- **What the chat panel must show:**
  - The assistant's name, avatar and a "Simulated assistant" tag.
  - Left side, always visible: the sales table (the player sees it, the assistant does not until the Context and data chip is on).
  - The chip tray with neutral labels, the live prompt text, the Send button, and the remaining Sends (1 left after the first).
  - The reply as a chat bubble, typed out, skippable with one tap.
  - After the reply: the "What changed" panel (tier line, missing chips, decoy notes). The tier name is shown only after Send.
  - In g2: the earned answer pinned above the four claims, with the table beside it.
  - In g3: Mira's note and the four message options as chat bubbles, then the scripted reply to the chosen one.
  - A privacy line in g3 feedback only. No place to type free text: no live input.

## Question plan
| Q | Kind | Skill | Difficulty | Time |
|---|---|---|---|---|
| g1 builder | compare | `prompt_well` | 1 | about 35 s |
| g2 (version by tier) | critique | `verify_output` | 2 | about 30 s |
| g3 | apply | `plan_with_ai` | 3 | about 25 s |

Ramp: compare (build the prompt), critique (check the answer you earned), apply (start a project). The easy rule that fails: "a good prompt means a right answer" (g2_good). Variants: g1b (after the card), the other tier versions of g2 (after the card), g3 has none yet (open question 7).

## Feedback rule
Every wrong answer shows what exposes it: the missing chip and what the assistant did without it, the credit gap against the percent, the sum, the ratio, the one sided answer. Never only "wrong". Each feedback ends with a habit the player can reuse (state the goal, send the data, check the source, ask before planning).

## Pass criteria (proposed)
Never blocks. The mini challenge counts as complete when `verify_output` is Strong or Fragile (right, possibly after another tier version) and at least 2 of 3 skills are Strong or Fragile. If not met, the AI row on the result card says what to train. The player can always move on. It does not change the Finance pass criteria.

## Result card: row "AI skill"
One extra row on the Finance result card, with three marks (`prompt_well`, `verify_output`, `plan_with_ai`).

State rules: `prompt_well` as in the g1 table above. `verify_output` and `plan_with_ai` as in Finance: Strong = right, no hint, "think so" or "sure". Fragile = right but "guess", or after a hint, or only on a variant. Missed = wrong with no later right answer. Watch = wrong and "sure".

| Skill | Strong | Fragile | Missed |
|---|---|---|---|
| `prompt_well` | "You gave the AI a goal, data, limits and a format." | "Good prompt, on a second try. Next time name the goal and send the data first." | "The AI sees only what you send. Give goal, data, limits, format and a request to flag doubt. Skip the filler." |
| `verify_output` | "You checked the numbers before trusting the answer." | "You found it. Check every number you plan to use, not only the one that looks odd." | "A good prompt makes a better answer, not a right one. Check each claim against the source." |
| `plan_with_ai` | "You gave goal, users and limits, and asked for questions first." | "Right start. Say the goal before the tools." | "Do not ask for everything at once, or for nothing in particular. Give goal, users and limits, and ask for questions first." |

The row shows the text of its weakest skill (Watch, then Missed, then Fragile, then Strong, earliest in order g1, g2, g3 for ties). If all three are Strong: "You use AI as a tool you check."

Watch line: "You were sure that [plain wording]. That is the one to double check."

| Id | Plain wording |
|---|---|
| GM1 | a job title is enough for the AI |
| GM2 | more words make a better answer |
| GM3 | the AI will prove what you already think |
| GM4 | the AI can see your data without you sending it |
| GM5 | the AI will guess your goal and limits |
| GM6 | a good prompt guarantees a right answer |
| GM7 | the AI will say when it is unsure without being asked |
| GM8 | the biggest jump is the best month |
| GM9 | a percent must equal the gap |
| GM10 | you can judge a number by eye |
| GM11 | an unusual month must be an error |
| GM12 | a few months stand for all months |
| GM13 | asking for everything at once saves time |
| GM14 | tools matter before the goal |

If `verify_output` is Watch or Missed, add: "An AI answer that sounds sure still needs a check."

### The one "train next" rule
One "Train next" for the whole card, across Finance and AI skills.
1. A skill marked Watch. If several, the earliest in order Finance q1 to q5, then g1, g2, g3.
2. Otherwise a Missed skill, same order.
3. Otherwise a Fragile skill, same order.
4. If all are strong: no training item.

Reason for AI after Finance: g2 and g3 use habits (check numbers, name the goal) that Finance builds. Open question 5 asks if the AI row needs its own "Train next".

## Chart types used
`table` only (the shared dataset, and Mira's note in g3), plus chat bubbles for prompts and the assistant's replies.

## Quality check result
| # | Item | Result |
|---|---|---|
| 1 | One skill per question | Pass. `prompt_well`, `verify_output`, `plan_with_ai`. |
| 2 | Every distractor has a misconception id | Pass. Every chip, option and missing chip maps to a GM id. GM6 is a teaching target with no distractor, by design. |
| 3 | Chart alone is enough | Pass. g1 and g2 use the shared table, and g2 shows the earned answer. g3's options use only Mira's note. |
| 4 | Option lengths similar, longest not always right | Partial. g2 claims are 6 to 12 words, the longest is wrong in g2_partial and g2_none and leading is mixed. g3 (36, 34, 32, 39 words) leans to the longest being right. Not applicable to g1 (chips, not options). |
| 5 | No distractor also correct | Pass for g2 (each false claim is false by arithmetic, each other claim true by arithmetic, all checked twice). g3 C ("write the code now") may be defended by a technical reader: test with players. |
| 6 | Arithmetic checked two ways | Pass. Claim check table (16 claims) and the dataset table. |
| 7 | Data invented and said so | Pass. Stories say invented. The assistant is stated as simulated. |
| 8 | Feedback reusable next stage | Pass. Send the data, state the goal, check the source, ask before planning, check policy before pasting customer data. |
| 9 | Nothing leaks, no pattern | Partial. Chip labels are neutral and `kind` is hidden until after Send, tray order mixes good and decoy. The tier name shows only after Send. Risk: a player may toggle all chips and learn "turn everything on". The leading chip then forces the leading tier, which breaks that. The partial answer text is the same for every partial set, so it can mismatch the chips (open question 4). |
| 10 | Reading level | Pass. Short sentences. |

Source check: every principle in the table has a URL I opened. Items under "Not verified" are not in game text, except "ask for questions first" in g3 option D, labelled good practice.

## Needs code
New NPC and chat panel:
- A new NPC "assistant" (name pending) with avatar, a "Simulated assistant" tag, a typed reply bubble, and a skip tap.
- A chat panel layout with the table on one side and the chips, live prompt and Send on the other.

Prompt builder (g1, g1b):
- Chip component (toggle), live prompt text assembled from chip lines by `order`, with the fixed base line.
- Pure `scoreTier(chipsOn): Tier` implementing the rule above, plus unit tests for the twelve rows of the test table.
- Pure `whatChanged(chipsOn, tier)` composing the panel from `missingNote` and `onNote`.
- Reply selector: answer by tier from the `answers` data, shown as is.
- Max 2 Sends, `sendCount`, store the last tier and chip set in game state (needed by g2).
- Hide `kind` until after Send. Neutral labels. Fixed tray order.
- Data shape: `PromptBuilderQuestion` above. It does not fit `Question` (no options). Either a union type or a separate component.

g2:
- g2 version picked by the earned tier (four versions, `variantOf: g2_good`). The earned answer text pinned above the options.
- Question component supports `chart: 'table'` plus a text block (the answer).
- Option letters shuffle. Option text is the claim, no claim numbers.
- Variant flow: after a miss, serve another tier version after the result card.

g3:
- Table block for Mira's note and long text options (32 to 39 words).
- `options[].reply?: string` shown after answering (proposed schema addition).

Result card and tracking:
- Row "AI skill" with three marks, the per skill text, the Watch lines for GM1 to GM14, and the combined "Train next" rule.
- Per question store confidence and hints (as in the Dana spec). For g1 also store first Send tier and second Send tier.
- Stage tagging: `stage: 1` for all, skill ids as above (open question 9).
- Privacy line is part of g3 `feedback.correct`. No component.

## Open questions (for Khalena)
1. **Assistant name.** Decided: Chispa (2026-12-17). Not checked against existing products.
2. **How many Sends in g1?** Recommendation: 2, and g2 uses the last one, one reason: it teaches iterate (read the What changed panel, then fix the prompt). Cost: about 10 seconds more.
3. **Leading beats everything?** Currently one LEAD chip forces tier `leading` even with all five good chips. Recommendation: yes, one reason: it shows that one bad line bends the answer.
4. **One partial answer for every partial set.** A player with Format on and Check off sees a loose paragraph that ignores the format. Recommendation: accept for the demo, one reason: four tiers keep the build small. Later: write one partial answer per missing chip.
5. **Own "Train next" for the AI row?** Recommendation: no, one shared "Train next", one reason: one action is easier to follow than two.
6. **Confidence step before the first Send?** Recommendation: yes, one reason: "sure" and a leading or empty prompt is the best signal here. If 90 seconds is too tight, cut the typed reply, not the confidence step.
7. **g3 variant where the right answer is the shortest?** Recommendation: yes before testing with people, one reason: g3 leans to "the longest is right".
8. **Keep "ask the AI for questions and assumptions first" as taught?** Not in the Anthropic, OpenAI or Google pages I read, only in third party articles. Recommendation: keep it, labelled "good practice", one reason: it applies the verified principles (give context, the AI lacks your background).
9. **Stage field for the add on.** Recommendation: `stage: 1` for all, one reason: no new stage number in the save data.
10. **In the none tier, 3 of 4 claims are right by luck.** The lesson is "you cannot tell a guess from a fact without checking". Recommendation: keep, one reason: it is the strongest case for verifying. Risk: a player may conclude "the AI is fine without data". The feedback says it was luck.
11. **Update `docs/demo-plan.md`.** It still says g1 is multiple choice and the chips are optional. Recommendation: update after this review (I was not asked to edit it).

## Sources
Repo: `docs/demo-plan.md`, `docs/learning/README.md`, `question-schema.md`, `dana-adaptive-tutor.md`, `01-financial-district.md`.
Vault: none used.
Web (all opened and read):
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- https://claude.com/blog/best-practices-for-prompt-engineering
- https://developers.openai.com/api/docs/guides/prompt-engineering
- https://aistudio.google.com/docs/prompting-strategies
- https://openai.com/academy/responsible-use-chatgpt/
- https://education.ec.europa.eu/node/3537 and https://ailiteracyframework.org/ (the portal page https://digital-skills-jobs.europa.eu/en/latest/research/ailit-framework returned HTTP 403)
