# Stage 0: Arrival (tutorial)

Status: question 1 built. Question 2 is rewritten here (AI question) and not built yet. The tutorial is now 2 questions, with no "How sure are you?" step. Story fix below is not built.

## Player takeaway
I can read a bar chart and answer a question from it. I know an AI chat assistant writes likely words, it does not look facts up.

## Learning objectives
Q1 (data):
- Identify what a bar represents (one category, one value).
- Compare bar lengths to find the smallest value.
- Match a question to the right axis and unit (here: distance in km).

Q2 (AI):
- Say how a large language model (LLM) produces an answer: it predicts likely next words from patterns in the text it was trained on.
- Know it does not look facts up or check that they are true, and that it sounds equally sure when it is wrong.

## Concepts
Q1: category, value, axis, unit, bar length, tooltip.
Q2: LLM, training text, next word prediction, confident tone.

## Common misconceptions
| Id | Wrong belief | Used in |
|---|---|---|
| M1 | Longest bar always means "best" or "the answer". | q1 |
| M2 | The unit does not matter, only the number. | retired q2 |
| M3 | Label order is a ranking. | q1 |
| M4 | Difference between bars can be judged by eye, no need for the numbers. | q1 |
| M5 | An LLM looks the answer up in a database of facts. | q2 |
| M6 | An LLM understands the topic and checks that its answer is true. | q2 |
| M7 | A calm, sure tone means the answer is correct. | q2 |

Id note: these are the ids in `content/tutorial.ts`. The Financial District doc uses M1 to M17 for its own list in prose, but its code ids are `fM1` and up, so there is no clash in the game. Stage docs should not reuse the bare `M` prefix in code.

## Story fix
Problem: Dana sends the player to City Hall, but Q1 asks for the closest location. These do not connect.

Fix: Dana says the player needs a tram pass before anything else. "Ticket offices are at all four stops on this sign. Which one is nearest?" Dana's line 4 becomes: "First, a tram pass. The sign shows how far each stop is."

Q2 hook: at the ticket office a chat assistant on a screen answers the player's question. Dana says: "That screen is an AI. Before you trust it, know how it works." All names and answers are invented.

## Dataset (Q1 only)
Distance from the station, in km: North Station 2.5, City Hall 1.2, Market 3.8, Park 0.8.
Story note: "A sample from the city sign board."

## Question bank
### Q1 (built, unchanged)
| Field | Value |
|---|---|
| id | `tutorial_q1` |
| skill | `read_bar` |
| kind, difficulty | read, 1 |
| prompt | Which stop is nearest to you right now? |
| A | North Station (M3: first in the list) |
| B | City Hall (M4: close, judged by eye) |
| C | Market (M1: longest bar) |
| D | **Park**, 0.8 km |

### Q2 (new)
| Field | Value |
|---|---|
| id | `tutorial_q2` |
| skill | `llm_predicts_text`, citizen card label "Know how an LLM works" |
| kind, difficulty | interpret, 2 |
| story | The ticket screen has a chat assistant. It is an LLM, a large language model. Dana says the Lantern Museum moved last year, so the answer on screen is out of date. This is invented. |
| quote | Ticket assistant: "The Lantern Museum is two minutes past Park Stop. You cannot miss it." |
| prompt | How did the assistant most likely write that answer? |
| A | It searched a city database and copied the matching entry. (M5) |
| B | It understands the city and checked the answer before writing. (M6) |
| C | Its calm, sure tone shows that the answer is correct. (M7) |
| D | **It wrote the words that most often come next, based on patterns in its training text.** |

Note: option text is fixed, but positions are shuffled in the game. No chart. The story states that the answer is out of date, so the player needs nothing else to answer.

Hints:
1. Think about what an LLM is built to do. It writes one word, then the next word, again and again.
2. It does not open a database or run a fact check. It continues text the way its training text usually continues.

Feedback:
- Right: "An LLM predicts likely next words from patterns in the text it learned from. It sounds sure even when the facts are wrong, so check what matters."
- A (M5): "An LLM does not look facts up in a database. It writes words that fit the patterns it learned, so an old or wrong fact can come out."
- B (M6): "An LLM does not check that a sentence is true. It only continues text in a likely way. This answer is out of date, and it did not notice."
- C (M7): "Tone says nothing about truth. The assistant sounds just as sure when it is wrong. Here the museum moved, and the answer did not change."

## Old Q2 and Q3 (retired from the tutorial)
`read_value_and_unit` (gap between two bars, M2 and M4) and `question_decides_answer` (farthest stop, M1 reversed) are cut to keep the tutorial short. Their wording is still in `content/tutorial.ts` history. Candidates to reuse as warm up questions in the Financial District if its first question needs a bridge. Not decided.

## Why two questions
Q1 teaches the basic read and tests data skill. Q2 tests the AI literacy the second half of the demo (Chispa) depends on. Two answers are enough for a coarse placement, and the tutorial stays near 60 seconds.

## Placement rule (2 questions, no confidence step)
Each answer gets points. Hints count, because a right answer after a hint is fragile.

| Answer | Points |
|---|---|
| Right, no hint | 2 |
| Right after a hint (fragile) | 1 |
| Wrong | 0 |

Add the two scores.

| Total | Profile | Examples |
|---|---|---|
| 4 | `strong` | both right, no hint |
| 2 or 3 | `steady` | one clean and one fragile. Both fragile. One clean and one wrong. |
| 0 or 1 | `new` | none right. One fragile and one wrong. |

A wrong answer shows its misconception feedback and the hint ladder, as in every stage. What each profile changes is in `dana-adaptive-tutor.md`.

Why this rule: it uses only what the tutorial still records (right or wrong, hints used), it needs no extra step for the player, and every combination of two answers maps to one profile. One right answer with a hint plus one wrong is the only case that differs from the plain "one right = steady": it is `new`, because the player needed help and still missed one.

## Pass criteria
No fail state. Tutorial teaches, it does not gate. The two answers are a baseline and do not count toward citizenship.

## Story hook
Dana, a local, meets the player at the train station. Everything in the city communicates through data.

## Build notes
- `TutorialQuestion` is hardcoded for one question. Make it take a `Question` object (see `question-schema.md`) so Q2 and later stages reuse it.
- Q2 uses the optional `quote` field to show the assistant's answer above the options. No chart.
- Remove the confidence step from the tutorial flow only. Finance and Chispa keep it.
- Recharts colors must follow the palette in `docs/art-direction.md`.
- Highlighting the correct bar in the chart before the answer is given leaks the answer: the current code colors the Park bar green from the start. Fix when the component is generalized.
