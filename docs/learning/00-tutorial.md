# Stage 0: Arrival (tutorial)

Status: question 1 built (`ArrivalScene.tsx`, `TutorialQuestion.tsx`). Questions 2 and 3 are written here, not built. Story fix below is not built.

## Player takeaway
I can read a bar chart and answer a question from it.

## Learning objectives
- Identify what a bar represents (one category, one value).
- Compare bar lengths to find the smallest or largest value.
- Match a question to the right axis and unit (here: distance in km).
- Know that "longest" is only good or bad depending on the question.

## Concepts
Category, value, axis, unit, bar length, tooltip.

## Common misconceptions
| Id | Wrong belief |
|---|---|
| M1 | Longest bar always means "best" or "the answer". |
| M2 | The unit does not matter, only the number. |
| M3 | Label order is a ranking. |
| M4 | Difference between bars can be judged by eye, no need for the numbers. |

## Story fix
Problem: Dana sends the player to City Hall, but Q1 asks for the closest location. These do not connect.

Fix: Dana says the player needs a tram pass before anything else. "Ticket offices are at all four stops on this sign. Which one is nearest?" Then City Hall comes in Q2 as the next stop. Dana's line 4 becomes: "First, a tram pass. The sign shows how far each stop is."

## Dataset (shared by all three questions)
Distance from the station, in km: North Station 2.5, City Hall 1.2, Market 3.8, Park 0.8.
Story note: "A sample from the city sign board."

## Question bank
| Field | Q1 (built) | Q2 | Q3 |
|---|---|---|---|
| id | `tutorial_q1` | `tutorial_q2` | `tutorial_q3` |
| skill | `read_bar` | `read_value_and_unit` | `question_decides_answer` |
| kind, difficulty | read, 1 | compare, 1 | interpret, 2 |
| prompt | Which stop is nearest to you right now? | After the pass, you go to City Hall. How many km farther is the Market than the Park? | Dana says: "Now the opposite. Which stop is the farthest?" |
| A | North Station | 1.2 km (M2: read City Hall's value) | Park (M1 reversed: still choosing shortest) |
| B | City Hall | 2.4 km (M4: guessed by eye) | City Hall |
| C | Market | **3.0 km** | **Market** |
| D | **Park** | 4.6 km (M2: added the two values) | North Station (M3: first in the list) |
| Right answer | Park, 0.8 km | 3.8 minus 0.8 = 3.0 km | Market, 3.8 km |

Note: option text is fixed, but positions are shuffled in the game.

## Feedback
- Q1 wrong: "Shorter bars mean shorter distances. The Park at 0.8 km is closest."
- Q2 wrong: "Read both bars: Market 3.8, Park 0.8. The gap is 3.8 minus 0.8 = 3.0 km. Use the numbers, not only your eye."
- Q3 wrong: "Longest is right here because the question asks for the farthest. The question decides which bar you want."

## Why three questions
Q1 teaches the basic read. Q2 forces numbers and units instead of looking. Q3 breaks the habit of "always pick the short bar", so the player learns to read the question first.

## Pass criteria
No fail state. Tutorial teaches, it does not gate. The three answers are a baseline and do not count toward citizenship.

## Story hook
Dana, a local, meets the player at the train station. Everything in the city communicates through data.

## Build notes
- `TutorialQuestion` is hardcoded for one question. Make it take a `Question` object (see `question-schema.md`) so Q2 and Q3 and later stages reuse it.
- Recharts colors must follow the palette in `docs/art-direction.md`.
- Highlighting the correct bar in the chart before the answer is given leaks the answer: the current code colors the Park bar green from the start. Fix when the component is generalized.
