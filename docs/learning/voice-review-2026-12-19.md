# Voice review: before and after (2026-12-19)

Calm, encouraging voice for Dana and Mira, from the `bob-ross` writing skill. Chispa is unchanged on purpose. Numbers and arithmetic are unchanged.


## components/FinanceResult.tsx

- Before: {r.watch && <p className="text-sm text-warn font-semibold">! Watch: you were sure {watchText(r.watch)}. That is the one to double check.</p>}
  After: {r.watch && <p className="text-sm text-warn font-semibold">! Watch: you were sure {watchText(r.watch)}. That is the one to look at twice, and that is all right.</p>}

- Before: <p className="text-ink/80 mb-4">{passed(results) ? 'Mira has what she needs.' : 'Mira needs more practice with you here. You can still move on.'}</p>
  After: <p className="text-ink/80 mb-4">{passed(results) ? 'Mira has what she needs.' : 'Mira could use a little more practice with you here. You can still move on.'}</p>

- Before: {sureWrong >= 2 && <p className="mb-3 text-sm">You often felt sure and were wrong. Pause and check the numbers before you answer.</p>}
  After: {sureWrong >= 2 && <p className="mb-3 text-sm">You often felt sure and were wrong, which happens to everyone. Pausing to check the numbers will help.</p>}


## components/QuestionCard.tsx

- Before: {decision.fragile && <p className="mt-1 text-sm font-normal text-ink/80">Right, but not a sure one. Dana will check this skill again later.</p>}
  After: {decision.fragile && <p className="mt-1 text-sm font-normal text-ink/80">Right, and that counts. It was not a sure one yet, so Dana will bring this skill back for another look.</p>}

- Before: {sureWrong && <p className="mt-1 text-sm font-normal text-ink/80">You were sure, so this is the idea to watch.</p>}
  After: {sureWrong && <p className="mt-1 text-sm font-normal text-ink/80">You were sure about this one, so it is the idea to keep an eye on. It happens to everyone.</p>}


## content/finance.ts

- Before: story: 'Mira: Harbor Cafe wants a loan. Invented data from the bank\'s training archive. First, how has it sold?',
  After: story: 'Mira: Harbor Cafe would like a loan. This is invented data from the bank\'s training archive. Let\'s see how it has sold, month by month.',

- Before: correct: 'May is the top of the line, at 58. April has the biggest jump (41 to 55, up 14), but a jump is not a peak.',
  After: correct: 'Yes. May is the top of the line, at 58. April has the biggest jump (41 to 55, up 14), but a jump is not a peak.',

- Before: A: 'January is the lowest point, 40. Highest means the top of the line.',
  After: A: 'January is an easy one to grab. It is the lowest point, 40. Highest means the top of the line.',

- Before: B: 'April is where the line climbed fastest, 41 to 55. It kept going up to 58 in May, so April is not the peak.',
  After: B: 'April catches the eye because the line climbs fastest there, 41 to 55. It kept going up to 58 in May, so April is not the peak. A happy little accident, and a common one.',

- Before: D: 'June is the last point, 56. The last point is not always the highest. May is 58.',
  After: D: 'June is the last point, 56, and the last point is not always the highest. May is 58.',

- Before: story: 'Mira: Both shops say they are growing. Same invented archive. Which one grew more, compared with where it started?',
  After: story: 'Mira: Both shops say they are growing. Same invented archive. Let\'s see which one grew more, compared with where it started.',

- Before: correct: 'Percent compares a change with its own start. Bakery: 4 on 8 is 50%. Cafe: 16 on 40 is 40%.',
  After: correct: 'Yes. Percent compares a change with its own start. Bakery: 4 on 8 is 50%. Cafe: 16 on 40 is 40%.',

- Before: A: 'The cafe gained 16 credits and the bakery 4. But 16 on a start of 40 is 40%, and 4 on a start of 8 is 50%. Credits are units, not percent.',
  After: A: 'The cafe did gain more credits, 16 against 4. But 16 on a start of 40 is 40%, and 4 on a start of 8 is 50%. Credits are units, not percent.',

- Before: C: 'Percent exists to compare shops of different sizes. Change divided by start gives 40% for the cafe and 50% for the bakery.',
  After: C: 'Different sizes are exactly why percent exists. Change divided by start gives 40% for the cafe and 50% for the bakery.',

- Before: D: 'Both went up, but not by the same share: 40% and 50%.',
  After: D: 'Both went up, and that is true. They did not go up by the same share: 40% and 50%.',

- Before: story: 'Mira: The bakery\'s April looks great. Invented data again. Is it a change or a blip?',
  After: story: 'Mira: The bakery\'s April looks great. Invented data again. Is it a real change, or a blip?',

- Before: correct: 'April is 20, 2.5 times March\'s 8. In May sales are back at 9, near March. One month does not make a trend. Find out what happened in April before using it.',
  After: correct: 'Yes. April is 20, 2.5 times March\'s 8. In May sales are back at 9, near March. One month does not make a trend, so find out what happened in April before using it.',

- Before: A: 'A new level stays up. April was 20, May was 9. One point does not make a new normal.',
  After: A: 'A new level stays up. April was 20 and May was 9. One point does not make a new normal.',

- Before: C: 'Unusual is not the same as wrong. Check the source before deleting. Here the line falls back, which fits a real one off event.',
  After: C: 'Unusual is not the same as wrong. Check the source before deleting anything. Here the line falls back, which fits a real one off event.',

- Before: correct: 'The axis starts at 280, so the bars show only what is above 280: 4 and 12. The real change is 292 minus 284 = 8, and 8 / 284 = 2.8%, about 3%. Always check where an axis starts.',
  After: correct: 'The axis starts at 280, so the bars show only what is above 280: 4 and 12. The real change is 292 minus 284 = 8, and 8 / 284 = 2.8%, about 3%. Checking where an axis starts is a good habit.',

- Before: A: 'Three times as tall is only the picture (12 to 4). A rise of 200% would make 284 into 852. The label says 292.',
  After: A: 'Three times as tall is only the picture (12 to 4). A rise of 200% would turn 284 into 852, and the label says 292.',

- Before: B: '8 is the gap in credits, not a percent. 8 / 284 = 2.8%.',
  After: B: 'Close. 8 is the gap in credits, not a percent. 8 / 284 = 2.8%.',

- Before: D: 'Three times as tall is a ratio, not a percent change. Even if the bars were true, that is a rise of 200%, not 300%. And the labels say 284 to 292.',
  After: D: 'Three times as tall is a ratio, not a percent change. Even if the bars were true, that would be a rise of 200%, not 300%. The labels say 284 to 292.',

- Before: A: 'Three times as tall is the picture. A rise of 200% would make 62 into 186. The label says 66.',
  After: A: 'Three times as tall is the picture. A rise of 200% would turn 62 into 186, and the label says 66.',

- Before: B: '4 is the gap in credits, not a percent. 4 / 62 = 6.5%.',
  After: B: 'Close. 4 is the gap in credits, not a percent. 4 / 62 = 6.5%.',

- Before: A: '15 to 5 is the picture, a drop of 67%. A real drop of 67% would take 175 down to 58. The label says 165.',
  After: A: '15 to 5 is the picture, a drop of 67%. A real drop of 67% would take 175 down to 58, and the label says 165.',

- Before: B: '10 is the gap in credits, not a percent. 10 / 175 = 5.7%.',
  After: B: 'Close. 10 is the gap in credits, not a percent. 10 / 175 = 5.7%.',

- Before: D: 'One third is the ratio of the bars (5 to 15), not the drop. And the bars are drawn from 160, not from 0.',
  After: D: 'One third is the ratio of the bars (5 to 15), not the drop. The bars are drawn from 160, not from 0.',

- Before: story: `Mira: Time to decide. Invented archive. ${LOAN_NOTE}`,
  After: story: `Mira: When you are ready, choose a loan. Invented archive. ${LOAN_NOTE}`,

- Before: correct: 'The cafe moved from about 41 to about 56 and stayed there for 3 months. Its usual swing is 2, so 15 is far outside noise. A loan of 50 costs 5 a month, 12.2% of 41, so it is safe even if sales fall back. The bakery\'s jump did not last (20, then 9), so wait for more months.',
  After: correct: 'Yes. The cafe moved from about 41 to about 56 and stayed there for 3 months. Its usual swing is 2, so 15 is far outside noise. A loan of 50 costs 5 a month, 12.2% of 41, so it is safe even if sales fall back. The bakery\'s jump did not last (20, then 9), so wait for more months.',

- Before: B: 'The cafe\'s rise looks real, but 3 months is short. A loan of 100 costs 10 a month, 24.4% of the usual 41. If sales fall back, that breaks the rule. The most the rule allows is 82.',
  After: B: 'The cafe\'s rise looks real, and you spotted it. But 3 months is short. A loan of 100 costs 10 a month, 24.4% of the usual 41. If sales fall back, that breaks the rule. The most the rule allows is 82.',

- Before: D: 'The cafe\'s change is 15 credits against a usual swing of 2, and it held 3 months. That is a signal. A loan of 50 stays safe even in the worst case (12.2%). Doing nothing throws the evidence away.',
  After: D: 'The cafe\'s change is 15 credits against a usual swing of 2, and it held 3 months. That is a signal worth using. A loan of 50 stays safe even in the worst case (12.2%). Doing nothing throws the evidence away.',

- Before: correct: 'The florist moved from about 21 to about 34 and stayed for 3 months, with a usual swing of 2. A loan of 35 costs 3.5 a month, 16.7% of 21. That is safe even if sales fall back. Books jumped to 83 in May, then went back to 50.',
  After: correct: 'Yes. The florist moved from about 21 to about 34 and stayed for 3 months, with a usual swing of 2. A loan of 35 costs 3.5 a month, 16.7% of 21. That is safe even if sales fall back. Books jumped to 83 in May, then went back to 50.',

- Before: B: 'The rise looks real, but 3 months is short. A loan of 60 costs 6 a month, 28.6% of 21. The most the rule allows is 42.',
  After: B: 'The rise looks real, and you saw it. But 3 months is short. A loan of 60 costs 6 a month, 28.6% of 21. The most the rule allows is 42.',

- Before: D: 'The florist\'s change is 13 credits against a usual swing of 2, and it held 3 months. A loan of 35 stays safe in the worst case. Doing nothing throws the evidence away.',
  After: D: 'The florist\'s change is 13 credits against a usual swing of 2, and it held 3 months, which is a signal worth using. A loan of 35 stays safe in the worst case. Doing nothing throws the evidence away.',

- Before: correct: 'Before the display, sales ran between 94 and 105. After it, 104, 102 and 103 sit inside that range. The average rose 3.3% (99.7 to 103), less than the normal month to month swings. Wait for more months.',
  After: correct: 'Yes. Before the display, sales ran between 94 and 105. After it, 104, 102 and 103 sit inside that range. The average rose 3.3% (99.7 to 103), less than the normal month to month swings. Wait for more months.',

- Before: export const MIRA_INTRO = 'I am Mira, a loan officer. Two small shops want a loan and I must pick. Everything here is invented. Help me read the data.';
  After: export const MIRA_INTRO = 'I\'m Mira, a loan officer. Two small shops want a loan. Everything here is invented. Will you help me read the data, step by step?';

- Before: fragile: 'You found the peak. Check the top of the line each time.',
  After: fragile: 'You found the peak. Glancing at the top of the line each time will make it sure.',

- Before: missed: 'Look for the top of the line. The steepest part is not the peak.',
  After: missed: 'Look for the top of the line. The steepest part is not the peak, and it is an easy one to mix up.',

- Before: fragile: 'Right answer. Divide the gain by the start to be sure.',
  After: fragile: 'Right answer. Dividing the gain by the start will make it sure.',

- Before: missed: 'Credits are not percent. Divide the gain by the starting value.',
  After: missed: 'Credits are not percent. Divide the gain by the starting value, and it comes together.',

- Before: fragile: 'You saw the spike. Check the months after it.',
  After: fragile: 'You saw the spike. One more look at the months after it will settle it.',

- Before: fragile: 'Safe choice. Compare the change with the usual swings.',
  After: fragile: 'Safe choice. Comparing the change with the usual swings will make it sure.',


## content/genai.ts

- Before: leading: 'You told the assistant the answer. It built a case and left the other shop out.',
  After: leading: 'You told the assistant the answer, so it built a case and left the other shop out. Easy to do, and easy to fix.',

- Before: dana: 'This is the bank\'s assistant. It only knows what you send.',
  After: dana: 'Meet the bank\'s assistant. It only knows what you send, so let\'s give it something good.',

- Before: story: 'Mira: The bank gave me an assistant. It sees only what I send. I have the sales table. Help me build the prompt. Invented data, simulated assistant.',
  After: story: 'Mira: The bank gave me an assistant. It sees only what I send. I have the sales table. Will you help me build the prompt? Invented data, simulated assistant.',

- Before: correct: 'You sent a goal, the data, limits, a format and a request to flag doubt. The answer has the peak and growth for each shop and says what it cannot know. It is still your job to check it. That is next.',
  After: correct: 'That is a strong prompt. You sent a goal, the data, limits, a format and a request to flag doubt. The answer has the peak and growth for each shop and says what it cannot know. It is still your job to check it. That is next.',

- Before: const G2_STORY = 'Dana: The assistant sounds sure. One claim in its answer is wrong. Check each claim against the table (thousand credits, invented).';
  After: const G2_STORY = 'Dana: The assistant sounds sure, and one claim in its answer is wrong. Let\'s check each claim against the table, one at a time (thousand credits, invented).';

- Before: correct: 'The cafe gained 16 credits, and 16 / 40 = 40%, not 16%. Check: 40 x 1.40 = 56. Your prompt was strong and the answer is still wrong in one place. The Check line made Chispa flag what it could not know. It did not flag its wrong number, because it does not know which of its numbers are wrong.',
  After: correct: 'You found it. The cafe gained 16 credits, and 16 / 40 = 40%, not 16%. Check: 40 x 1.40 = 56. Your prompt was strong and the answer is still wrong in one place. The Check line made Chispa flag what it could not know. It did not flag its wrong number, because it does not know which of its numbers are wrong.',

- Before: A: 'True. April has the biggest jump (41 to 55, up 14), but May is the peak: 58 against 55 and 56.',
  After: A: 'That claim holds up. April has the biggest jump (41 to 55, up 14), but May is the peak: 58 against 55 and 56.',

- Before: B: 'True. April is 20, the top bakery month (sorted 20, 12, 9, 9, 8, 8). It is a one off, but a one off is still a real value.',
  After: B: 'That claim holds up. April is 20, the top bakery month (sorted 20, 12, 9, 9, 8, 8). It is a one off, but a one off is still a real value.',

- Before: C: 'True. 4 / 8 = 50%. Check: 8 x 1.5 = 12. A percent is a share of the start, so it can differ from the gap of 4.',
  After: C: 'That claim holds up. 4 / 8 = 50%. Check: 8 x 1.5 = 12. A percent is a share of the start, so it can differ from the gap of 4.',

- Before: correct: 'April is 20 and March is 8. 20 / 8 = 2.5, not 3. Check: 8 x 3 = 24, not 20. Chispa had your table and still rounded a ratio up. A loose paragraph hides claims, so you must check each one.',
  After: correct: 'You found it. April is 20 and March is 8. 20 / 8 = 2.5, not 3. Check: 8 x 3 = 24, not 20. Chispa had your table and still rounded a ratio up. A loose paragraph hides claims, so you must check each one.',

- Before: A: 'True. The table shows 40 in January and 56 in June. 56 minus 40 = 16 and 40 + 16 = 56.',
  After: A: 'That claim holds up. The table shows 40 in January and 56 in June. 56 minus 40 = 16 and 40 + 16 = 56.',

- Before: B: 'True. April is the top bakery month, 20 (sorted 20, 12, 9, 9, 8, 8).',
  After: B: 'That claim holds up. April is the top bakery month, 20 (sorted 20, 12, 9, 9, 8, 8).',

- Before: D: 'True. 40 + 42 + 41 + 55 + 58 + 56 = 292. Pairs check: 96 + 100 + 96 = 292.',
  After: D: 'That claim holds up. 40 + 42 + 41 + 55 + 58 + 56 = 292. Pairs check: 96 + 100 + 96 = 292.',

- Before: correct: '8 + 9 + 8 + 20 + 9 + 12 = 66, not 80. Pairs check: 20 + 18 + 28 = 66. Chispa never saw your table, so it guessed. Three of its guesses match the table. You cannot tell a guess from a fact without checking.',
  After: correct: 'You found it. 8 + 9 + 8 + 20 + 9 + 12 = 66, not 80. Pairs check: 20 + 18 + 28 = 66. Chispa never saw your table, so it guessed. Three of its guesses match the table. You cannot tell a guess from a fact without checking.',

- Before: A: 'True, but by luck. The cafe\'s lowest month (40) is above the bakery\'s highest (20). Checking all six months is the only way to know.',
  After: A: 'That claim is true, but by luck. The cafe\'s lowest month (40) is above the bakery\'s highest (20). Checking all six months is the only way to know.',

- Before: B: 'True, but by luck. May is 58, above 40, 42, 41, 55 and 56.',
  After: B: 'That claim is true, but by luck. May is 58, above 40, 42, 41, 55 and 56.',

- Before: C: 'True, but by luck. April is 20, above 8, 9, 8, 9 and 12.',
  After: C: 'That claim is true, but by luck. April is 20, above 8, 9, 8, 9 and 12.',

- Before: correct: 'The cafe grew 40% (16 / 40). The bakery grew 50% (4 / 8). 1.5 is more than 1.4. You asked Chispa to prove the cafe wins. It built that case and left the bakery out. A leading prompt gets a one sided answer, and one claim in it was wrong.',
  After: correct: 'You found it. The cafe grew 40% (16 / 40). The bakery grew 50% (4 / 8). 1.5 is more than 1.4. You asked Chispa to prove the cafe wins. It built that case and left the bakery out. A leading prompt gets a one sided answer, and one claim in it was wrong.',

- Before: A: 'True. 16 / 40 = 40%. Check: 40 x 1.4 = 56.',
  After: A: 'That claim holds up. 16 / 40 = 40%. Check: 40 x 1.4 = 56.',

- Before: C: 'True. May is 58, above 55 and 56 (sorted 58, 56, 55, 42, 41, 40).',
  After: C: 'That claim holds up. May is 58, above 55 and 56 (sorted 58, 56, 55, 42, 41, 40).',

- Before: D: 'True. 40 + 42 + 41 + 55 + 58 + 56 = 292. Pairs check: 96 + 100 + 96 = 292.',
  After: D: 'That claim holds up. 40 + 42 + 41 + 55 + 58 + 56 = 292. Pairs check: 96 + 100 + 96 = 292.',

- Before: story: 'Mira: My manager wants a small dashboard to compare loan requests. Chispa can help build it. This is my note. How do I start?',
  After: story: 'Mira: My manager wants a small dashboard to compare loan requests. Chispa can help build it. Here is my note. Where should I begin?',

- Before: correct: 'D gives the goal, the users and the limits, and asks for questions and assumptions before a plan. Privacy: check your bank\'s AI policy before pasting real customer data into any AI tool. Here the data is invented.',
  After: correct: 'Yes. D gives the goal, the users and the limits, and asks for questions and assumptions before a plan. Privacy: check your bank\'s AI policy before pasting real customer data into any AI tool. Here the data is invented.',

- Before: A: 'Everything at once gives a big result nobody asked for: login, 14 charts, alerts. You must review all of it, and it can still miss the goal. Start small, check, then add.',
  After: A: 'Everything at once feels thorough, but it gives a big result nobody asked for: login, 14 charts, alerts. You must review all of it, and it can still miss the goal. Start small, check, then add.',

- Before: missed: 'Do not ask for everything at once, or for nothing in particular. Give goal, users and limits, and ask for questions first.',
  After: missed: 'Asking for everything at once, or for nothing in particular, both go astray. Give goal, users and limits, and ask for questions first.',
