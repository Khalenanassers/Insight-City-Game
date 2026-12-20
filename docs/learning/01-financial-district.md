# Stage 1: Financial District (demo stage)

Status: question bank rewritten as one story, not built. Card text in game: "Analyze market trends and economic data." Plan: `docs/demo-plan.md`. Format: `question-schema.md`. Tutor logic: `dana-adaptive-tutor.md`.

## Player takeaway
I can read how a value changes over time, not be fooled by how a chart is drawn, and size a decision to how sure the data really is.

## The story
Mira is a loan officer at Harbor Bank. Two small shops ask for a loan: Harbor Cafe and Dock Bakery. She has six months of sales for each and must decide who to back, and how much. The player helps her one question at a time.

All shops, numbers and bank rules in this stage are invented ("from the bank's training archive"). The 20% repayment rule and the loan terms are a simplified teaching rule, not real banking practice. Every story line says "invented" once.

## Learning objectives
- Read a line chart: find the highest month, not the steepest jump.
- Compare change in percent, not in units.
- Tell a one off spike from a change that holds.
- Spot a truncated axis and work out the real change from the printed values.
- Decide how much to risk when a change may be noise: test the worst case.

## Concepts
Time series, peak, percent change, base (the starting value), spike, level shift, truncated axis, usual level, noise, worst case test.

## Skills (one per question)
| Skill id | Question | Kind |
|---|---|---|
| `read_line` | fin_q1 | read |
| `percent_change` | fin_q2 | compare |
| `trend_vs_spike` | fin_q3 | interpret |
| `truncated_axis` | fin_q4 | critique |
| `change_vs_noise` | fin_q5 | apply |

## Common misconceptions
| Id | Wrong belief | Used in |
|---|---|---|
| M1 | The biggest jump is the highest point. | q1 |
| M2 | A gap read off the chart (in credits) is already the percent. | q2, q4 family |
| M3 | One odd point is the new normal, or starts a trend. | q3, q5b |
| M4 | Bar height always shows the true ratio between values. | q4 family |
| M5 | A rise after an event was caused by the event. | q5c |
| M6 | The last point of a line is the highest. | q1 |
| M7 | Highest means the lowest point (reads it the wrong way round). | q1 |
| M8 | An unusual point must be an error, so delete it. | q3 |
| M9 | The highest point shows the usual level. | q3 |
| M10 | Shops of different sizes cannot be compared. | q2 |
| M11 | Both went up, so both grew the same. | q2 |
| M12 | A ratio ("3 times as tall") is the percent change. | q4 family |
| M13 | The highest percent growth makes the best bet, whatever the size. | q5 |
| M14 | Three good months prove the change will last. | q5, q5b |
| M15 | Any noise means there is nothing to use, so do nothing. | q5, q5b |
| M16 | A small rise inside the usual swings proves no effect. | q5c |
| M17 | One case proves a rule. | q5c |
| M18 | A smaller loan is always the safer, better choice. | q5d |

## Shared dataset (all five questions)
Monthly sales in thousand credits. Invented.

| Month | Jan | Feb | Mar | Apr | May | Jun |
|---|---|---|---|---|---|---|
| Harbor Cafe | 40 | 42 | 41 | 55 | 58 | 56 |
| Dock Bakery | 8 | 9 | 8 | 20 | 9 | 12 |

Derived numbers, each computed two ways:

| Number | Way 1 | Way 2 |
|---|---|---|
| Cafe peak | May 58 (58 is above 55 and 56) | sort: 58, 56, 55, 42, 41, 40, top is 58 |
| Cafe biggest jump | Apr minus Mar: 55 minus 41 = 14 | 41 plus 14 = 55 |
| Cafe Jan to Jun | 56 minus 40 = 16; 16 / 40 = 0.40 = 40% | 56 / 40 = 1.40, so +40% |
| Bakery Jan to Jun | 12 minus 8 = 4; 4 / 8 = 0.50 = 50% | 12 / 8 = 1.50, so +50% |
| Cafe usual level (Jan to Mar) | (40 + 42 + 41) / 3 = 123 / 3 = 41 | 41 is the middle value, and 40 + 42 = 2 x 41 |
| Cafe level after the jump (Apr to Jun) | (55 + 58 + 56) / 3 = 169 / 3 = 56.3 | 55 + 56 = 111, plus 58 = 169 |
| Cafe usual swing | highest minus lowest in Jan to Mar: 42 minus 40 = 2 | 41 plus 1 and 41 minus 1 cover the three values, so about 1 each side, 2 across |
| Bakery usual level (Jan to Mar) | (8 + 9 + 8) / 3 = 25 / 3 = 8.33 | 8.33 x 3 = 25 |
| Bakery April jump | 20 / 8 = 2.5 times March; 20 minus 8 = 12; 12 / 8 = 150% | 8 x 2.5 = 20 |
| Cafe half year total | 40 + 42 + 41 + 55 + 58 + 56 = 292 | pairs: (40 + 56) + (42 + 58) + (41 + 55) = 96 + 100 + 96 = 292 |
| Bakery half year total | 8 + 9 + 8 + 20 + 9 + 12 = 66 | pairs: (8 + 12) + (9 + 9) + (8 + 20) = 20 + 18 + 28 = 66 |

Last year totals used in q4 and q4b (invented): cafe 284, bakery 62.

Loan terms used in q5 (invented, simplified): repaid in 10 equal monthly payments, no interest. Bank rule: the monthly payment must stay under 20% of the shop's usual monthly sales (January to March average), so the loan is safe even if sales fall back. Requests: Harbor Cafe asks for 100, Dock Bakery asks for 20 (thousand credits).

---

## Question bank

### fin_q1 read, difficulty 1, skill `read_line`
- stage 1, chart `line`, data: Harbor Cafe Jan to Jun (table above).
- story: "Mira: Harbor Cafe wants a loan. Invented data from the bank's training archive. First, how has it sold?"
- prompt: In which month were Harbor Cafe's sales highest?

| Option | Text | Misconception |
|---|---|---|
| A | Jan | M7 |
| B | Apr | M1 |
| **C** | **May** | correct |
| D | Jun | M6 |

- feedback.correct: "May is the top of the line, at 58. April has the biggest jump (41 to 55, up 14), but a jump is not a peak."
- feedback.byOption:
  - A: "January is the lowest point, 40. Highest means the top of the line."
  - B: "April is where the line climbed fastest, 41 to 55. It kept going up to 58 in May, so April is not the peak."
  - D: "June is the last point, 56. The last point is not always the highest. May is 58."
- hints: 1 "Look for the top of the line, not the steepest part." 2 "Jan, Feb and Mar are all under 45. Compare the months above 50."

### fin_q2 compare, difficulty 2, skill `percent_change`
- chart `bar`, data: grouped bars, Jan and Jun for each shop. Cafe 40 and 56, Bakery 8 and 12. Values printed on the bars.
- story: "Mira: Both shops say they are growing. Same invented archive. Which one grew more, compared with where it started?"
- prompt: From January to June, which shop grew more in percent?

| Option | Text | Misconception |
|---|---|---|
| A | Harbor Cafe, it gained more credits | M2 |
| **B** | **Dock Bakery, a bigger share of its start** | correct |
| C | Cannot say, the shops are different sizes | M10 |
| D | Both the same, both rose from January | M11 |

- feedback.correct: "Percent compares a change with its own start. Bakery: 4 on 8 is 50%. Cafe: 16 on 40 is 40%."
- feedback.byOption:
  - A: "The cafe gained 16 credits and the bakery 4. But 16 on a start of 40 is 40%, and 4 on a start of 8 is 50%. Credits are units, not percent."
  - C: "Percent exists to compare shops of different sizes. Change divided by start gives 40% for the cafe and 50% for the bakery."
  - D: "Both went up, but not by the same share: 40% and 50%."
- hints: 1 "Compare each change with the shop's own January value." 2 "Divide the gain by the January value for each shop. Which result is bigger?"

### fin_q3 interpret, difficulty 2, skill `trend_vs_spike`
- chart `line`, data: Dock Bakery Jan to Jun (8, 9, 8, 20, 9, 12).
- story: "Mira: The bakery's April looks great. Invented data again. Is it a change or a blip?"
- prompt: What best describes the jump in April?

| Option | Text | Misconception |
|---|---|---|
| A | A new, higher normal level for the bakery | M3 |
| **B** | **A one off spike, May was back near March** | correct |
| C | A data error, so the point can be deleted | M8 |
| D | The usual level, the other months are dips | M9 |

- feedback.correct: "April is 20, 2.5 times March's 8. In May sales are back at 9, near March. One month does not make a trend. Find out what happened in April before using it."
- feedback.byOption:
  - A: "A new level stays up. April was 20, May was 9. One point does not make a new normal."
  - C: "Unusual is not the same as wrong. Check the source before deleting. Here the line falls back, which fits a real one off event."
  - D: "Five of six months sit between 8 and 12. Only April is 20. The usual level is where most months sit."
- hints: 1 "Look at the months before and after April." 2 "Did sales stay high after April? Compare May with March."

### fin_q4 critique, difficulty 3, skill `truncated_axis`
- chart `bar`, data: two bars, "First half last year" 284 and "First half this year" 292, values printed on the bars. Y axis starts at 280. Bars above the axis: 4 and 12, so this year looks 3 times as tall.
- story: "Mira: The cafe's brochure shows its half year sales. Invented numbers. The second bar looks huge."
- prompt: This year's bar looks three times as tall. What is the real change in percent?

| Option | Text | Misconception |
|---|---|---|
| A | About 200% | M4 |
| B | About 8% | M2 |
| **C** | **About 3%** | correct |
| D | About 300% | M12 |

- feedback.correct: "The axis starts at 280, so the bars show only what is above 280: 4 and 12. The real change is 292 minus 284 = 8, and 8 / 284 = 2.8%, about 3%. Always check where an axis starts."
- feedback.byOption:
  - A: "Three times as tall is only the picture (12 to 4). A rise of 200% would make 284 into 852. The label says 292."
  - B: "8 is the gap in credits, not a percent. 8 / 284 = 2.8%."
  - D: "Three times as tall is a ratio, not a percent change. Even if the bars were true, that is a rise of 200%, not 300%. And the labels say 284 to 292."
- hints: 1 "Check where the vertical axis starts." 2 "Ignore the bar heights. Use the printed values, 284 and 292."
- In game: after answering, a toggle redraws the chart from 0. The bars become 284 and 292, almost the same height.

#### fin_q4b (variant of fin_q4), difficulty 3
- chart `bar`: "First half last year" 62 and "First half this year" 66 for Dock Bakery. Axis starts at 60. Bars above the axis: 2 and 6 (3 times as tall).
- story: "Mira: Now the bakery's brochure. Invented numbers."
- prompt: This year's bar looks three times as tall. What is the real change in percent?

| Option | Text | Misconception |
|---|---|---|
| A | About 200% | M4 |
| B | About 4% | M2 |
| **C** | **About 6%** | correct |
| D | About 300% | M12 |

- feedback.correct: "The axis starts at 60, so the bars show 2 and 6 above it. The real change is 66 minus 62 = 4, and 4 / 62 = 6.5%, about 6%."
- feedback.byOption:
  - A: "Three times as tall is the picture. A rise of 200% would make 62 into 186. The label says 66."
  - B: "4 is the gap in credits, not a percent. 4 / 62 = 6.5%."
  - D: "Three times as tall is a ratio, not 300%. The labels say 62 to 66."
- hints: 1 "Where does this axis start?" 2 "Use the printed values, 62 and 66, and divide the gap by 62."

#### fin_q4c (variant of fin_q4), difficulty 3, a fall
- chart `bar`: Pier Florist, "First half last year" 175 and "First half this year" 165 (this year: 20 + 22 + 21 + 33 + 35 + 34, see q5b). Axis starts at 160. Bars above the axis: 15 and 5, so this year looks one third as tall.
- story: "Mira: A florist shows a drop. Invented numbers. It looks like a collapse."
- prompt: This year's bar looks one third as tall. What is the real change in percent?

| Option | Text | Misconception |
|---|---|---|
| A | About 67% lower | M4 |
| B | About 10% lower | M2 |
| **C** | **About 6% lower** | correct |
| D | About 33% lower | M12 |

- feedback.correct: "The axis starts at 160, so the bars show 15 and 5 above it. The real change is 165 minus 175 = minus 10, and 10 / 175 = 5.7%, about 6% lower."
- feedback.byOption:
  - A: "15 to 5 is the picture, a drop of 67%. A real drop of 67% would take 175 down to 58. The label says 165."
  - B: "10 is the gap in credits, not a percent. 10 / 175 = 5.7%."
  - D: "One third is the ratio of the bars (5 to 15), not the drop. And the bars are drawn from 160, not from 0."
- hints: 1 "Check where the vertical axis starts." 2 "Use the printed values, 175 and 165, and divide the gap by 175."

### fin_q5 apply, difficulty 3, skill `change_vs_noise`
- chart `line`, data: both shops Jan to Jun (table above), plus a loan table:

| | Harbor Cafe | Dock Bakery |
|---|---|---|
| Usual monthly sales (Jan to Mar average) | 41 | 8.3 |
| Loan asked | 100 | 20 |
| Payment per month (loan / 10) | 10 | 2 |

- story: "Mira: Time to decide. Invented archive. Loans are repaid in 10 equal monthly payments, no interest. Bank rule: the payment must stay under 20% of the shop's usual monthly sales, so the loan is safe even if sales fall back."
- prompt: Which choice follows the rule and backs the shop whose change looks real?

| Option | Text | Misconception | Decision and amount |
|---|---|---|---|
| A | Back Dock Bakery with the full 20, it grew fastest | M13 | bakery, 20 |
| B | Back Harbor Cafe with the full 100, it will last | M14 | cafe, 100 |
| **C** | **Back Harbor Cafe with 50, wait on Dock Bakery** | correct | cafe, 50 |
| D | Back neither shop, both charts are too noisy | M15 | none, 0 |

- feedback.correct: "The cafe moved from about 41 to about 56 and stayed there for 3 months. Its usual swing is 2, so 15 is far outside noise. A loan of 50 costs 5 a month, 12.2% of 41, so it is safe even if sales fall back. The bakery's jump did not last (20, then 9), so wait for more months."
- feedback.byOption:
  - A: "The bakery grew 50%, but from 8 credits (see question 2). A loan of 20 costs 2 a month, 24.0% of its usual 8.3. That is over the 20% limit. April's 20 was a one off."
  - B: "The cafe's rise looks real, but 3 months is short. A loan of 100 costs 10 a month, 24.4% of the usual 41. If sales fall back, that breaks the rule. The most the rule allows is 82."
  - D: "The cafe's change is 15 credits against a usual swing of 2, and it held 3 months. That is a signal. A loan of 50 stays safe even in the worst case (12.2%). Doing nothing throws the evidence away."
- hints: 1 "Test each loan against the usual sales, not the best month." 2 "The monthly limit is 20% of usual sales: about 8.2 for the cafe, 1.7 for the bakery. Compare each payment with it."

Arithmetic check for q5:

| Value | Way 1 | Way 2 |
|---|---|---|
| Cafe 100 | 100 / 10 = 10; 10 / 41 = 0.2439 = 24.4% | limit 0.20 x 41 = 8.2 a month, so max loan 82; 100 is over |
| Cafe 50 | 50 / 10 = 5; 5 / 41 = 0.1220 = 12.2% | 5 is under 8.2 |
| Bakery 20 | 20 / 10 = 2; 2 / 8.33 = 0.24 = 24.0% | limit 0.20 x 8.33 = 1.67 a month, so max loan 16.7; 20 is over |
| Cafe at June sales | 10 / 56 = 17.9% | 56 x 0.179 = 10.0 |

#### fin_q5b (variant of fin_q5), difficulty 3
New shops, same rules. Invented. Monthly sales:

| Month | Jan | Feb | Mar | Apr | May | Jun |
|---|---|---|---|---|---|---|
| Pier Florist | 20 | 22 | 21 | 33 | 35 | 34 |
| Mill Books | 50 | 52 | 51 | 52 | 83 | 50 |

- loan table: usual sales Florist 21, Books 51. Loan asked Florist 60, Books 150. Payment per month Florist 6, Books 15.
- story: "Mira: Two more shops, same bank rule, same 10 payments. Invented archive."
- prompt: Which choice follows the rule and backs the shop whose change looks real?

| Option | Text | Misconception | Decision and amount |
|---|---|---|---|
| A | Back Mill Books with the full 150, May was strong | M3 | books, 150 |
| B | Back Pier Florist with the full 60, the rise will last | M14 | florist, 60 |
| **C** | **Back Pier Florist with 35, wait on Mill Books** | correct | florist, 35 |
| D | Back neither shop, both charts are too noisy | M15 | none, 0 |

- feedback.correct: "The florist moved from about 21 to about 34 and stayed for 3 months, with a usual swing of 2. A loan of 35 costs 3.5 a month, 16.7% of 21. That is safe even if sales fall back. Books jumped to 83 in May, then went back to 50."
- feedback.byOption:
  - A: "May's 83 was followed by 50. One point is not a new level. A loan of 150 costs 15 a month, 29.4% of the usual 51, over the limit."
  - B: "The rise looks real, but 3 months is short. A loan of 60 costs 6 a month, 28.6% of 21. The most the rule allows is 42."
  - D: "The florist's change is 13 credits against a usual swing of 2, and it held 3 months. A loan of 35 stays safe in the worst case. Doing nothing throws the evidence away."
- hints: 1 "Which shop's high months stayed high?" 2 "Limit per month: about 4.2 for the florist, 10.2 for the books. Compare each payment with it."
- Arithmetic: florist 60 / 10 = 6; 6 / 21 = 28.6%; limit 0.20 x 21 = 4.2, max loan 42; 35 / 10 = 3.5; 3.5 / 21 = 16.7%; 3.5 is under 4.2. Books 150 / 10 = 15; 15 / 51 = 29.4%; limit 0.20 x 51 = 10.2, max loan 102; 150 is over. Usual: florist (20 + 22 + 21) / 3 = 63 / 3 = 21 (20 + 22 = 42 = 2 x 21); books (50 + 52 + 51) / 3 = 153 / 3 = 51 (50 + 52 = 102 = 2 x 51). After level: florist (33 + 35 + 34) / 3 = 34; 34 minus 21 = 13. Books May jump: 83 minus 52 = 31; 31 / 52 = 59.6%.

#### fin_q5d (variant of fin_q5), difficulty 3, the full request is right
Written 2026-12-20 to break the "never the full amount" pattern. Served after a right answer on q5 or q5b. Invented. Monthly sales:

| Month | Jan | Feb | Mar | Apr | May | Jun |
|---|---|---|---|---|---|---|
| Reed Tea | 60 | 62 | 61 | 80 | 82 | 81 |
| Oak Cycles | 30 | 31 | 29 | 31 | 52 | 30 |

- loan table: usual sales Reed 61, Oak 30. Loan asked Reed 100, Oak 90. Payment per month Reed 10, Oak 9.
- story: "Mira: One more pair, same rule, same 10 payments. Invented archive. This time, lend what a shop asked for whenever the rule allows it." plus the loan note.
- prompt: Which choice follows the rule, backs the shop whose change looks real, and lends the amount asked?

| Option | Text | Misconception | Decision and amount |
|---|---|---|---|
| A | Back Oak Cycles with the full 90, May was strong | M3 | oak, 90 |
| B | Back Reed Tea with 50, a smaller loan is safer | M18 | reed, 50 |
| **C** | **Back Reed Tea with the full 100, the rule allows it** | correct | reed, 100 |
| D | Back neither shop, both charts are too noisy | M15 | none, 0 |

- feedback.correct: "Yes. Reed Tea moved from about 61 to about 81 and stayed for 3 months, with a usual swing of 2. A loan of 100 costs 10 a month, 16.4% of 61. The rule allows up to 12.2 a month, so the full amount is safe. Oak Cycles jumped to 52 in May, then went back to 30."
- feedback.byOption:
  - A: "May's 52 was followed by 30. One point is not a new level. A loan of 90 costs 9 a month, 30.0% of the usual 30, over the limit. The most the rule allows is 60."
  - B: "You picked the right shop, and the rule allows more. A loan of 50 costs 5 a month, 8.2% of 61, well under the 12.2 limit. A smaller loan is safe, but it is not the best answer here. The rule allows the full 100."
  - D: "Reed Tea's change is 20 credits against a usual swing of 2, and it held 3 months, which is a signal worth using. A loan of 100 stays within the rule even in the worst case (16.4%). Doing nothing throws the evidence away."
- hints: 1 "Test each loan against the usual sales, and ask whether the full amount fits." 2 "The monthly limit is 20% of usual sales: about 12.2 for Reed Tea, 6 for Oak Cycles. Compare each payment with it."
- Arithmetic: Reed usual (60 + 62 + 61) / 3 = 183 / 3 = 61 (60 + 62 = 122 = 2 x 61). After level (80 + 82 + 81) / 3 = 243 / 3 = 81 (80 + 82 = 162 = 2 x 81); 81 minus 61 = 20; usual swing 62 minus 60 = 2. Loan 100: 100 / 10 = 10; 10 / 61 = 0.1639 = 16.4% (61 x 0.164 = 10.0); limit 0.20 x 61 = 12.2, max loan 122, so 100 is within. Loan 50: 5 / 61 = 8.2% (61 x 0.082 = 5.0). Oak usual (30 + 31 + 29) / 3 = 90 / 3 = 30 (29 + 31 = 60 = 2 x 30). May jump 52 minus 31 = 21, back to 30 in June. Loan 90: 90 / 10 = 9; 9 / 30 = 30.0% (30 x 0.30 = 9); limit 0.20 x 30 = 6, max loan 60, so 90 is over.

#### fin_q5c (variant of fin_q5), difficulty 3, no loan, a claim
- chart `line`: Lane Print monthly sales (thousand credits, invented). Jan 100, Feb 94, Mar 103, Apr 97, May 105, Jun 99. A marker after June: "New window display installed". Then Jul 104, Aug 102, Sep 103.
- story: "Mira: Lane Print fitted a new window display at the end of June. Invented data. The bank is asked to pay for the same display in ten more shops."
- prompt: What is the best answer today?

| Option | Text | Misconception |
|---|---|---|
| A | Yes, sales rose right after the display went in | M5 |
| B | No, a 3% rise is too small to be a real effect | M16 |
| **C** | **Too early, the new months fit the old range** | correct |
| D | Yes, a display always lifts sales in a shop | M17 |

- feedback.correct: "Before the display, sales ran between 94 and 105. After it, 104, 102 and 103 sit inside that range. The average rose 3.3% (99.7 to 103), less than the normal month to month swings. Wait for more months."
- feedback.byOption:
  - A: "Sales rose, but they were already moving up and down by as much as 9 between months (94 to 103) before the display. A 3.3 credit average rise is smaller than that."
  - B: "A small rise inside the noise does not show the display failed either. It shows nothing yet. More months could show a small real effect."
  - D: "One shop and one display do not make a rule. Another shop may react differently."
- hints: 1 "Compare the new months with the whole range before the display, not only with June." 2 "Before the display the lowest was 94 and the highest 105. Are 102 to 104 outside that?"
- Arithmetic: before total 100 + 94 + 103 + 97 + 105 + 99 = 598 (pairs 100 + 99 = 199, 94 + 105 = 199, 103 + 97 = 200, total 598). Average 598 / 6 = 99.67. After total 104 + 102 + 103 = 309, average 103. Change 103 minus 99.67 = 3.33; 3.33 / 99.67 = 3.3% (check: 99.67 x 1.0334 = 103.0). Largest month to month swing before: Feb to Mar, 103 minus 94 = 9.

---

## Needs code
Nothing here edits code. This is the list for the build.

Question component (generalized):
- Support `chart: 'line'`, `'bar'` (grouped bars for q2), and a `y axis start` field in the data for q4 and its variants. Print values on bars.
- Support a second line on the same chart (q5, q5b) and a marker line with a label (q5c).
- A small table block next to the chart for the loan terms in q5 and q5b.

q4 toggle:
- A "Show full axis" toggle, shown after the answer. It redraws the same data with the axis from 0.

q5 slider and consequence display:
- The four options keep the schema format. Each option carries `decision` (shop or none) and `amount`. Add these as optional fields in the option data, for example `meta: { shop: 'cafe', amount: 50 }`.
- A slider per chosen shop, range 0 to the loan asked, step 5. Selecting an option sets the slider to that option's amount. Dragging only previews the consequence (what if). Grading uses the option the player confirms. Recommendation for the demo, to avoid free amounts that match no option.
- Consequence panel, updated live: payment per month = amount / 10; share of usual sales = payment / usual sales; share of latest month (June) = payment / June sales; verdict "within the 20% rule" or "over the rule" against usual sales. Show the limit line (20% of usual sales) as a marker.
- A "worst case" reading in the panel: the usual sales figure, not the best month.
- Reference numbers for testing the panel:

| Shop | Loan | Payment | Share of usual sales | Within rule |
|---|---|---|---|---|
| Cafe | 25 | 2.5 | 6.1% | yes |
| Cafe | 50 | 5 | 12.2% | yes |
| Cafe | 75 | 7.5 | 18.3% | yes |
| Cafe | 82 | 8.2 | 20.0% | at the limit |
| Cafe | 100 | 10 | 24.4% | no |
| Bakery | 10 | 1 | 12.0% | yes |
| Bakery | 20 | 2 | 24.0% | no |

Checks: 2.5 / 41 = 0.0610; 7.5 / 41 = 0.1829; 8.2 / 41 = 0.2000; 1 / 8.33 = 0.1200.

Variants and flow:
- Selection order for a repeated skill: q4 wrong, serve `fin_q4b`, then `fin_q4c` if wrong again. q5 wrong, serve `fin_q5b`, then `fin_q5c`. q5 or q5b right, serve `fin_q5d`, where the full request is right. `variantOf` points to the base question.
- Store the answer confidence and hints per question (see Dana spec) so the result card can compute the states below.

---

## Finance result card
Shown after the last Finance question. Also shows Mira's decision: shop, amount and what it costs ("Your loan: Harbor Cafe, 50. Payment 5 a month, 12.2% of usual sales. Within the rule.").

### Skills measured
`read_line`, `percent_change`, `trend_vs_spike`, `truncated_axis`, `change_vs_noise`, plus the confidence record (guess, think so, sure against right or wrong).

### State of each skill
| State | Rule |
|---|---|
| Strong | Right, no hint used, confidence "think so" or "sure". |
| Fragile | Right but "guess", or right only after a hint, or right only on a variant. |
| Missed | Wrong, and no later right answer on the same skill. |
| Watch | Wrong and "sure" (highest priority signal). Shown as an extra mark, not a separate bar. |

### Card text per skill
| Skill | Strong | Fragile | Missed |
|---|---|---|---|
| `read_line` | "You read the peak, not the jump." | "You found the peak. Check the top of the line each time." | "Look for the top of the line. The steepest part is not the peak." |
| `percent_change` | "You compared change with the start." | "Right answer. Divide the gain by the start to be sure." | "Credits are not percent. Divide the gain by the starting value." |
| `trend_vs_spike` | "You spotted a one off spike." | "You saw the spike. Check the months after it." | "One point does not make a trend. Look at what comes next." |
| `truncated_axis` | "You checked the axis and used the labels." | "Right answer. Check where the axis starts first." | "A short axis exaggerates. Use the printed values, not the bar heights." |
| `change_vs_noise` | "You sized the loan to the worst case." | "Safe choice. Compare the change with the usual swings." | "Test the worst case. A change smaller than the usual swings may be noise." |

### Extra lines
- If a misconception was chosen with "sure" (Watch): "You were sure about [plain wording of the misconception]. That is the one to double check."
- If 2 or more "sure and wrong" in the stage: "You often felt sure and were wrong. Pause and check the numbers before you answer."
- If all five are strong: "Mira would back your call."

### The one "train next" rule
Pick one skill and show it as "Train next: [skill]". Order of priority:
1. A skill marked Watch (sure and wrong). If several, the earliest in question order.
2. Otherwise a Missed skill, earliest in question order.
3. Otherwise a Fragile skill, earliest in question order.
4. If all are strong: no training item. Show the next district from Dana's "between stages" rule.

Reason for "earliest": later skills use earlier ones (the axis question needs percent, the loan question needs both).

---

## Feedback rule
Every wrong answer shows the number that exposes the mistake: the percent math, the axis start, the return to the usual level, or the payment against the 20% limit. Never only "wrong".

## Pass criteria (proposed)
Never blocks. Stage counts as complete when `truncated_axis` is Strong or Fragile (right, possibly after the variant) and at least 4 of 5 skills are Strong or Fragile. If not met, the card says what to train and Dana offers the variants for the missed skills. The player can always move on.

## Reward idea
The Financial District landmark lights up in blue on the city map, and the citizen ID card gets a "Finance" stamp with the skill bars.

## Chart types used
`line` (q1, q3, q5 family), `bar` (q2, q4 family), table block next to a line (q5, q5b).

## Quality check result
| # | Item | Result |
|---|---|---|
| 1 | One skill per question | Pass. |
| 2 | Every distractor has a misconception id | Pass (M1 to M17 listed above). |
| 3 | Chart alone is enough | Pass. q4 family prints values and axis start. q5 family puts terms and usual sales in the table. |
| 4 | Option lengths similar, longest not always right | Pass. In q5 the longest is A (wrong). In q5c the longest is C (right), but q1 to q4 differ. |
| 5 | No distractor also correct | Mostly pass. Risk: in q5 and q5b a strict reader may argue "back neither" is safe. The prompt says "backs the shop whose change looks real", which rules D out. Needs a test with real players. |
| 6 | Arithmetic checked two ways | Pass. All numbers above were computed twice. |
| 7 | Data invented and said so | Pass. The 20% rule is a simplified teaching rule, said in the story hook. |
| 8 | Feedback reusable next stage | Pass (percent from the start, axis start, usual level, worst case). |
| 9 | Nothing leaks, no pattern | Partial. In q5, q5b the right answer is a smaller amount and q5c is "too early". A player may learn "never the full amount". Fixed 2026-12-20 with `fin_q5d`, where the full request is right. |
| 10 | Reading level | Pass, short sentences. Option "worst case" is named once in feedback and defined in the story. |

## Open questions (for Khalena)
- **Lock the slider to the option amount?** Recommendation: yes for the demo (preview only), one reason: free amounts match no option and break grading. A free slider needs a new grading rule.
- **Is the 20% rule too invented?** Recommendation: keep it, with the "invented" tag. Real lenders look at profit and cash flow, not sales alone. Unverified against any real standard, so it is not presented as one.
- **Add a q5d where the full request is right?** Done 2026-12-20. Served after a right answer on q5 or q5b.
- **Should `strong` players skip q1?** Recommendation: no for the demo, it is the 20 second warm up.
- **Variants for q1 to q3?** Not written. The tutor repeats mostly critique and apply skills. Recommendation: write them after the first test with people.
- **Hard stage gate on q4?** Recommendation: no (Dana never blocks). Pass criteria above only changes the card text.

## Sources
Repo: `docs/demo-plan.md`, `docs/learning/README.md`, `question-schema.md`, `dana-adaptive-tutor.md`, `00-tutorial.md`.
Vault (read only): "Mentor Me Workshop" (framing of absolute versus relative figures, The Art of Statistics), "Foundations of Probability, Statistics, and Mathematical Modeling" (summary statistics, spread).
