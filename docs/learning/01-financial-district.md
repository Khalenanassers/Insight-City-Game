# Stage 1: Financial District

Status: question bank written, not built. Card text in game: "Analyze market trends and economic data."

## Player takeaway
I can read how a value changes over time and not be fooled by how the chart is drawn.

## Learning objectives
- Read a line chart: find a peak, a dip and the direction of a trend.
- Compare change using percent, not only units.
- Tell a one time spike from a trend.
- Spot a truncated y axis and work out the real change.
- Say when a change is smaller than normal swings.

## Concepts
Time series, trend, percent change, baseline, truncated axis, spike, noise.

## Common misconceptions
| Id | Wrong belief |
|---|---|
| M1 | The biggest jump is the highest point. |
| M2 | Absolute change equals percent change. |
| M3 | One odd point starts a trend. |
| M4 | Bar height always shows the true ratio between values. |
| M5 | A rise after an event was caused by the event, and will continue. |

## Story hook
Mira, a loan officer at the Harbor Bank, wants a second opinion before she approves loans to small shops. All data is invented ("from the bank's training archive").

## Question bank (5 questions)

### fin_q1 read, difficulty 1, skill `read_line`
Chart: line, monthly sales of Harbor Cafe (thousand credits): Jan 40, Feb 42, Mar 41, Apr 55, May 53, Jun 56.
Prompt: In which month were sales highest?
- A Jan
- B Mar
- C Apr (M1: the month with the biggest jump)
- **D Jun** (56)

Feedback: "Look at the height of the line, not the jump. June is highest at 56. April is where the jump happened, from 41 to 55."

### fin_q2 compare, difficulty 2, skill `percent_change`
Chart: two small bar pairs. Shop A: 20 to 30. Shop B: 200 to 215.
Prompt: Which shop grew most in percent?
- **A Shop A** (+10 on 20 = +50%)
- B Shop B (M2: +15 units is bigger) (+7.5%)
- C Both the same
- D Not possible to tell

Feedback: "Shop B gained more units, but from a much bigger base. Shop A: 10 divided by 20 is 50%. Shop B: 15 divided by 200 is 7.5%."

### fin_q3 interpret, difficulty 2, skill `trend_vs_spike`
Chart: line, weekly visitors to the Market, weeks 1 to 8: 100, 102, 99, 101, 160, 103, 100, 102.
Prompt: What is the best description of week 5?
- A The start of a new upward trend (M3)
- **B A one time spike worth checking** (back to about 100 after)
- C Proof that visitors fall every week
- D A data error that should be deleted (leaps to conclusions, an outlier needs checking before deleting)

Feedback: "Visitors jumped to 160, then returned to about 100. One point does not make a trend. Check what happened in week 5 (a festival?) before deciding."

### fin_q4 critique, difficulty 3, skill `truncated_axis`
Chart: two bars, Q1 sales 92 and Q2 sales 95. The y axis starts at 90, so the Q2 bar looks about 2.5 times taller (heights above the axis: 2 and 5).
Prompt: The Q2 bar looks more than twice as tall. What is the real change from Q1 to Q2?
- A About 150% (M4)
- B About 50% (M4: estimated from the bar heights relative to the axis)
- **C About 3%** ((95 minus 92) divided by 92 is 3.3%)
- D About 2.5 times

Feedback: "The axis starts at 90, so the bars show only the part above 90. The real change is 3 on 92, about 3%. Always check where an axis starts."

### fin_q5 apply, difficulty 3, skill `change_vs_noise`
Chart: line, monthly visitors to the Market after a new tram line opened. Change over 3 months: +4% in total. Month to month swings before the tram, usually between plus and minus 6%.
Prompt: Mira asks: "Did the tram work? Should we fund two more lines?" What is the best answer?
- A Yes, visitors rose, fund more lines (M5)
- B No, the rise is tiny, the tram failed
- **C Too early to say, the 4% rise is smaller than the usual monthly swings**
- D Visitors always rise after new transit

Feedback: "The rise (4%) is smaller than the normal swings (6%). It could be noise. Get more months of data before spending money. Not enough evidence to say it failed either."

## Feedback rule
Wrong answers show the number that exposes the mistake (the percent math, the axis start, the return to baseline).

## Pass criteria (proposed)
4 of 5 right, and fin_q4 must be correct (it is the critique skill). If not met, Mira offers a short replay of the missed skills (not the same questions).

## Reward idea
Unlocks a visual change: the Financial District landmark lights up in blue on the city map.

## Open questions
- Show a "re-draw with full axis" toggle after fin_q4? It teaches strongly.
- Should the player choose how much budget to give in fin_q5 (slider), to feel consequences?
