// Stage 1, Financial District. Source of truth: docs/learning/01-financial-district.md
// All shops and numbers are invented. Misconception ids are prefixed "f" so they never collide with the tutorial's M1 to M4.
import type { LineChartData, Question } from './types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const UNIT = 'thousand credits';

const CAFE = { name: 'Harbor Cafe', values: [40, 42, 41, 55, 58, 56] };
const BAKERY = { name: 'Dock Bakery', values: [8, 9, 8, 20, 9, 12] };
const FLORIST = { name: 'Pier Florist', values: [20, 22, 21, 33, 35, 34] };
const BOOKS = { name: 'Mill Books', values: [50, 52, 51, 52, 83, 50] };
const REED = { name: 'Reed Tea', values: [60, 62, 61, 80, 82, 81] };
const OAK = { name: 'Oak Cycles', values: [30, 31, 29, 31, 52, 30] };

const line = (series: LineChartData['series'], extra: Partial<LineChartData> = {}): LineChartData => ({
  type: 'line', unit: UNIT, labels: MONTHS, series, ...extra,
});

const LOAN_NOTE = 'Loans are repaid in 10 equal monthly payments, no interest. Bank rule: the payment must stay under 20% of the shop\'s usual monthly sales, so the loan is safe even if sales fall back.';

export const FINANCE_QUESTIONS: Question[] = [
  {
    id: 'fin_q1', stage: 1, skill: 'read_line', kind: 'read', difficulty: 1,
    story: 'Mira: Harbor Cafe would like a loan. This is invented data from the bank\'s training archive. Let\'s see how it has sold, month by month.',
    prompt: 'In which month were Harbor Cafe\'s sales highest?',
    chart: line([CAFE]),
    options: [
      { id: 'A', text: 'Jan', misconception: 'fM7' },
      { id: 'B', text: 'Apr', misconception: 'fM1' },
      { id: 'C', text: 'May' },
      { id: 'D', text: 'Jun', misconception: 'fM6' },
    ],
    correct: 'C',
    feedback: {
      correct: 'Yes. May is the top of the line, at 58. April has the biggest jump (41 to 55, up 14), but a jump is not a peak.',
      byOption: {
        A: 'January is an easy one to grab. It is the lowest point, 40. Highest means the top of the line.',
        B: 'April catches the eye because the line climbs fastest there, 41 to 55. It kept going up to 58 in May, so April is not the peak. A happy little accident, and a common one.',
        D: 'June is the last point, 56, and the last point is not always the highest. May is 58.',
      },
    },
    hints: ['Look for the top of the line, not the steepest part.', 'Jan, Feb and Mar are all under 45. Compare the months above 50.'],
  },
  {
    id: 'fin_q2', stage: 1, skill: 'percent_change', kind: 'compare', difficulty: 2,
    story: 'Mira: Both shops say they are growing. Same invented archive. Let\'s see which one grew more, compared with where it started.',
    prompt: 'From January to June, which shop grew more in percent?',
    chart: { type: 'groupedBar', unit: UNIT, keys: ['Jan', 'Jun'], data: [{ name: CAFE.name, values: [40, 56] }, { name: BAKERY.name, values: [8, 12] }] },
    options: [
      { id: 'A', text: 'Harbor Cafe, it gained more credits', misconception: 'fM2' },
      { id: 'B', text: 'Dock Bakery, a bigger share of its start' },
      { id: 'C', text: 'Cannot say, the shops are different sizes', misconception: 'fM10' },
      { id: 'D', text: 'Both the same, both rose from January', misconception: 'fM11' },
    ],
    correct: 'B',
    feedback: {
      correct: 'Yes. Percent compares a change with its own start. Bakery: 4 on 8 is 50%. Cafe: 16 on 40 is 40%.',
      byOption: {
        A: 'The cafe did gain more credits, 16 against 4. But 16 on a start of 40 is 40%, and 4 on a start of 8 is 50%. Credits are units, not percent.',
        C: 'Different sizes are exactly why percent exists. Change divided by start gives 40% for the cafe and 50% for the bakery.',
        D: 'Both went up, and that is true. They did not go up by the same share: 40% and 50%.',
      },
    },
    hints: ['Compare each change with the shop\'s own January value.', 'Divide the gain by the January value for each shop. Which result is bigger?'],
  },
  {
    id: 'fin_q3', stage: 1, skill: 'trend_vs_spike', kind: 'interpret', difficulty: 2,
    story: 'Mira: The bakery\'s April looks great. Invented data again. Is it a real change, or a blip?',
    prompt: 'What best describes the jump in April?',
    chart: line([BAKERY]),
    options: [
      { id: 'A', text: 'A new, higher normal level for the bakery', misconception: 'fM3' },
      { id: 'B', text: 'A one off spike, May was back near March' },
      { id: 'C', text: 'A data error, so the point can be deleted', misconception: 'fM8' },
      { id: 'D', text: 'The usual level, the other months are dips', misconception: 'fM9' },
    ],
    correct: 'B',
    feedback: {
      correct: 'Yes. April is 20, 2.5 times March\'s 8. In May sales are back at 9, near March. One month does not make a trend, so find out what happened in April before using it.',
      byOption: {
        A: 'A new level stays up. April was 20 and May was 9. One point does not make a new normal.',
        C: 'Unusual is not the same as wrong. Check the source before deleting anything. Here the line falls back, which fits a real one off event.',
        D: 'Five of six months sit between 8 and 12. Only April is 20. The usual level is where most months sit.',
      },
    },
    hints: ['Look at the months before and after April.', 'Did sales stay high after April? Compare May with March.'],
  },
  {
    id: 'fin_q4', stage: 1, skill: 'truncated_axis', kind: 'critique', difficulty: 3,
    story: 'Mira: The cafe\'s brochure shows its half year sales. Invented numbers. The second bar looks huge.',
    prompt: 'This year\'s bar looks three times as tall. What is the real change in percent?',
    chart: { type: 'bar', unit: UNIT, valueLabel: 'Sales', yStart: 280, printValues: true, data: [{ name: 'First half last year', value: 284 }, { name: 'First half this year', value: 292 }] },
    options: [
      { id: 'A', text: 'About 200%', misconception: 'fM4' },
      { id: 'B', text: 'About 8%', misconception: 'fM2' },
      { id: 'C', text: 'About 3%' },
      { id: 'D', text: 'About 300%', misconception: 'fM12' },
    ],
    correct: 'C',
    feedback: {
      correct: 'The axis starts at 280, so the bars show only what is above 280: 4 and 12. The real change is 292 minus 284 = 8, and 8 / 284 = 2.8%, about 3%. Checking where an axis starts is a good habit.',
      byOption: {
        A: 'Three times as tall is only the picture (12 to 4). A rise of 200% would turn 284 into 852, and the label says 292.',
        B: 'Close. 8 is the gap in credits, not a percent. 8 / 284 = 2.8%.',
        D: 'Three times as tall is a ratio, not a percent change. Even if the bars were true, that would be a rise of 200%, not 300%. The labels say 284 to 292.',
      },
    },
    hints: ['Check where the vertical axis starts.', 'Ignore the bar heights. Use the printed values, 284 and 292.'],
  },
  {
    id: 'fin_q4b', stage: 1, skill: 'truncated_axis', kind: 'critique', difficulty: 3, variantOf: 'fin_q4',
    story: 'Mira: Now the bakery\'s brochure. Invented numbers.',
    prompt: 'This year\'s bar looks three times as tall. What is the real change in percent?',
    chart: { type: 'bar', unit: UNIT, valueLabel: 'Sales', yStart: 60, printValues: true, data: [{ name: 'First half last year', value: 62 }, { name: 'First half this year', value: 66 }] },
    options: [
      { id: 'A', text: 'About 200%', misconception: 'fM4' },
      { id: 'B', text: 'About 4%', misconception: 'fM2' },
      { id: 'C', text: 'About 6%' },
      { id: 'D', text: 'About 300%', misconception: 'fM12' },
    ],
    correct: 'C',
    feedback: {
      correct: 'The axis starts at 60, so the bars show 2 and 6 above it. The real change is 66 minus 62 = 4, and 4 / 62 = 6.5%, about 6%.',
      byOption: {
        A: 'Three times as tall is the picture. A rise of 200% would turn 62 into 186, and the label says 66.',
        B: 'Close. 4 is the gap in credits, not a percent. 4 / 62 = 6.5%.',
        D: 'Three times as tall is a ratio, not 300%. The labels say 62 to 66.',
      },
    },
    hints: ['Where does this axis start?', 'Use the printed values, 62 and 66, and divide the gap by 62.'],
  },
  {
    id: 'fin_q4c', stage: 1, skill: 'truncated_axis', kind: 'critique', difficulty: 3, variantOf: 'fin_q4',
    story: 'Mira: A florist shows a drop. Invented numbers. It looks like a collapse.',
    prompt: 'This year\'s bar looks one third as tall. What is the real change in percent?',
    chart: { type: 'bar', unit: UNIT, valueLabel: 'Sales', yStart: 160, printValues: true, data: [{ name: 'First half last year', value: 175 }, { name: 'First half this year', value: 165 }] },
    options: [
      { id: 'A', text: 'About 67% lower', misconception: 'fM4' },
      { id: 'B', text: 'About 10% lower', misconception: 'fM2' },
      { id: 'C', text: 'About 6% lower' },
      { id: 'D', text: 'About 33% lower', misconception: 'fM12' },
    ],
    correct: 'C',
    feedback: {
      correct: 'The axis starts at 160, so the bars show 15 and 5 above it. The real change is 165 minus 175 = minus 10, and 10 / 175 = 5.7%, about 6% lower.',
      byOption: {
        A: '15 to 5 is the picture, a drop of 67%. A real drop of 67% would take 175 down to 58, and the label says 165.',
        B: 'Close. 10 is the gap in credits, not a percent. 10 / 175 = 5.7%.',
        D: 'One third is the ratio of the bars (5 to 15), not the drop. The bars are drawn from 160, not from 0.',
      },
    },
    hints: ['Check where the vertical axis starts.', 'Use the printed values, 175 and 165, and divide the gap by 175.'],
  },
  {
    id: 'fin_q5', stage: 1, skill: 'change_vs_noise', kind: 'apply', difficulty: 3,
    story: `Mira: When you are ready, choose a loan. Invented archive. ${LOAN_NOTE}`,
    prompt: 'Which choice follows the rule and backs the shop whose change looks real?',
    chart: line([CAFE, BAKERY]),
    table: { headers: ['', CAFE.name, BAKERY.name], rows: [['Usual monthly sales (Jan to Mar average)', 41, 8.3], ['Loan asked', 100, 20], ['Payment per month (loan / 10)', 10, 2]] },
    loan: { cafe: { name: CAFE.name, asked: 100, usual: 41, latest: 56 }, bakery: { name: BAKERY.name, asked: 20, usual: 25 / 3, latest: 12 } },
    options: [
      { id: 'A', text: 'Back Dock Bakery with the full 20, it grew fastest', misconception: 'fM13', meta: { shop: 'bakery', amount: 20 } },
      { id: 'B', text: 'Back Harbor Cafe with the full 100, it will last', misconception: 'fM14', meta: { shop: 'cafe', amount: 100 } },
      { id: 'C', text: 'Back Harbor Cafe with 50, wait on Dock Bakery', meta: { shop: 'cafe', amount: 50 } },
      { id: 'D', text: 'Back neither shop, both charts are too noisy', misconception: 'fM15', meta: { shop: 'none', amount: 0 } },
    ],
    correct: 'C',
    feedback: {
      correct: 'Yes. The cafe moved from about 41 to about 56 and stayed there for 3 months. Its usual swing is 2, so 15 is far outside noise. A loan of 50 costs 5 a month, 12.2% of 41, so it is safe even if sales fall back. The bakery\'s jump did not last (20, then 9), so wait for more months.',
      byOption: {
        A: 'The bakery grew 50%, but from 8 credits (see question 2). A loan of 20 costs 2 a month, 24.0% of its usual 8.3. That is over the 20% limit. April\'s 20 was a one off.',
        B: 'The cafe\'s rise looks real, and you spotted it. But 3 months is short. A loan of 100 costs 10 a month, 24.4% of the usual 41. If sales fall back, that breaks the rule. The most the rule allows is 82.',
        D: 'The cafe\'s change is 15 credits against a usual swing of 2, and it held 3 months. That is a signal worth using. A loan of 50 stays safe even in the worst case (12.2%). Doing nothing throws the evidence away.',
      },
    },
    hints: ['Test each loan against the usual sales, not the best month.', 'The monthly limit is 20% of usual sales: about 8.2 for the cafe, 1.7 for the bakery. Compare each payment with it.'],
  },
  {
    id: 'fin_q5b', stage: 1, skill: 'change_vs_noise', kind: 'apply', difficulty: 3, variantOf: 'fin_q5',
    story: `Mira: Two more shops, same bank rule, same 10 payments. Invented archive. ${LOAN_NOTE}`,
    prompt: 'Which choice follows the rule and backs the shop whose change looks real?',
    chart: line([FLORIST, BOOKS]),
    table: { headers: ['', FLORIST.name, BOOKS.name], rows: [['Usual monthly sales (Jan to Mar average)', 21, 51], ['Loan asked', 60, 150], ['Payment per month (loan / 10)', 6, 15]] },
    loan: { florist: { name: FLORIST.name, asked: 60, usual: 21, latest: 34 }, books: { name: BOOKS.name, asked: 150, usual: 51, latest: 50 } },
    options: [
      { id: 'A', text: 'Back Mill Books with the full 150, May was strong', misconception: 'fM3', meta: { shop: 'books', amount: 150 } },
      { id: 'B', text: 'Back Pier Florist with the full 60, the rise will last', misconception: 'fM14', meta: { shop: 'florist', amount: 60 } },
      { id: 'C', text: 'Back Pier Florist with 35, wait on Mill Books', meta: { shop: 'florist', amount: 35 } },
      { id: 'D', text: 'Back neither shop, both charts are too noisy', misconception: 'fM15', meta: { shop: 'none', amount: 0 } },
    ],
    correct: 'C',
    feedback: {
      correct: 'Yes. The florist moved from about 21 to about 34 and stayed for 3 months, with a usual swing of 2. A loan of 35 costs 3.5 a month, 16.7% of 21. That is safe even if sales fall back. Books jumped to 83 in May, then went back to 50.',
      byOption: {
        A: 'May\'s 83 was followed by 50. One point is not a new level. A loan of 150 costs 15 a month, 29.4% of the usual 51, over the limit.',
        B: 'The rise looks real, and you saw it. But 3 months is short. A loan of 60 costs 6 a month, 28.6% of 21. The most the rule allows is 42.',
        D: 'The florist\'s change is 13 credits against a usual swing of 2, and it held 3 months, which is a signal worth using. A loan of 35 stays safe in the worst case. Doing nothing throws the evidence away.',
      },
    },
    hints: ['Which shop\'s high months stayed high?', 'Limit per month: about 4.2 for the florist, 10.2 for the books. Compare each payment with it.'],
  },
  {
    id: 'fin_q5c', stage: 1, skill: 'change_vs_noise', kind: 'apply', difficulty: 3, variantOf: 'fin_q5',
    story: 'Mira: Lane Print fitted a new window display at the end of June. Invented data. The bank is asked to pay for the same display in ten more shops.',
    prompt: 'What is the best answer today?',
    chart: { type: 'line', unit: UNIT, labels: [...MONTHS, 'Jul', 'Aug', 'Sep'], series: [{ name: 'Lane Print', values: [100, 94, 103, 97, 105, 99, 104, 102, 103] }], marker: { afterIndex: 5, label: 'New window display installed' } },
    options: [
      { id: 'A', text: 'Yes, sales rose right after the display went in', misconception: 'fM5' },
      { id: 'B', text: 'No, a 3% rise is too small to be a real effect', misconception: 'fM16' },
      { id: 'C', text: 'Too early, the new months fit the old range' },
      { id: 'D', text: 'Yes, a display always lifts sales in a shop', misconception: 'fM17' },
    ],
    correct: 'C',
    feedback: {
      correct: 'Yes. Before the display, sales ran between 94 and 105. After it, 104, 102 and 103 sit inside that range. The average rose 3.3% (99.7 to 103), less than the normal month to month swings. Wait for more months.',
      byOption: {
        A: 'Sales rose, but they were already moving up and down by as much as 9 between months (94 to 103) before the display. A 3.3 credit average rise is smaller than that.',
        B: 'A small rise inside the noise does not show the display failed either. It shows nothing yet. More months could show a small real effect.',
        D: 'One shop and one display do not make a rule. Another shop may react differently.',
      },
    },
    hints: ['Compare the new months with the whole range before the display, not only with June.', 'Before the display the lowest was 94 and the highest 105. Are 102 to 104 outside that?'],
  },
  {
    id: 'fin_q5d', stage: 1, skill: 'change_vs_noise', kind: 'apply', difficulty: 3, variantOf: 'fin_q5',
    story: `Mira: One more pair, same rule, same 10 payments. Invented archive. This time, lend what a shop asked for whenever the rule allows it. ${LOAN_NOTE}`,
    prompt: 'Which choice follows the rule, backs the shop whose change looks real, and lends the amount asked?',
    chart: line([REED, OAK]),
    table: { headers: ['', REED.name, OAK.name], rows: [['Usual monthly sales (Jan to Mar average)', 61, 30], ['Loan asked', 100, 90], ['Payment per month (loan / 10)', 10, 9]] },
    loan: { reed: { name: REED.name, asked: 100, usual: 61, latest: 81 }, oak: { name: OAK.name, asked: 90, usual: 30, latest: 30 } },
    options: [
      { id: 'A', text: 'Back Oak Cycles with the full 90, May was strong', misconception: 'fM3', meta: { shop: 'oak', amount: 90 } },
      { id: 'B', text: 'Back Reed Tea with 50, a smaller loan is safer', misconception: 'fM18', meta: { shop: 'reed', amount: 50 } },
      { id: 'C', text: 'Back Reed Tea with the full 100, the rule allows it', meta: { shop: 'reed', amount: 100 } },
      { id: 'D', text: 'Back neither shop, both charts are too noisy', misconception: 'fM15', meta: { shop: 'none', amount: 0 } },
    ],
    correct: 'C',
    feedback: {
      correct: 'Yes. Reed Tea moved from about 61 to about 81 and stayed for 3 months, with a usual swing of 2. A loan of 100 costs 10 a month, 16.4% of 61. The rule allows up to 12.2 a month, so the full amount is safe. Oak Cycles jumped to 52 in May, then went back to 30.',
      byOption: {
        A: 'May\'s 52 was followed by 30. One point is not a new level. A loan of 90 costs 9 a month, 30.0% of the usual 30, over the limit. The most the rule allows is 60.',
        B: 'You picked the right shop, and the rule allows more. A loan of 50 costs 5 a month, 8.2% of 61, well under the 12.2 limit. A smaller loan is safe, but it is not the best answer here. The rule allows the full 100.',
        D: 'Reed Tea\'s change is 20 credits against a usual swing of 2, and it held 3 months, which is a signal worth using. A loan of 100 stays within the rule even in the worst case (16.4%). Doing nothing throws the evidence away.',
      },
    },
    hints: ['Test each loan against the usual sales, and ask whether the full amount fits.', 'The monthly limit is 20% of usual sales: about 12.2 for Reed Tea, 6 for Oak Cycles. Compare each payment with it.'],
  },
];

export const FINANCE_BY_ID: Record<string, Question> = Object.fromEntries(FINANCE_QUESTIONS.map(q => [q.id, q]));

export const MIRA_INTRO = 'I\'m Mira, a loan officer. Two small shops want a loan. Everything here is invented. Will you help me read the data, step by step?';

// Skills in question order, with the names shown on the result card.
export const FINANCE_SKILLS: { skill: string; label: string }[] = [
  { skill: 'read_line', label: 'Read a line chart' },
  { skill: 'percent_change', label: 'Compare change in percent' },
  { skill: 'trend_vs_spike', label: 'Tell a spike from a trend' },
  { skill: 'truncated_axis', label: 'Spot a cut axis' },
  { skill: 'change_vs_noise', label: 'Size a decision to the noise' },
];

export const SKILL_TEXT: Record<string, { strong: string; fragile: string; missed: string }> = {
  read_line: {
    strong: 'You read the peak, not the jump.',
    fragile: 'You found the peak. Glancing at the top of the line each time will make it sure.',
    missed: 'Look for the top of the line. The steepest part is not the peak, and it is an easy one to mix up.',
  },
  percent_change: {
    strong: 'You compared change with the start.',
    fragile: 'Right answer. Dividing the gain by the start will make it sure.',
    missed: 'Credits are not percent. Divide the gain by the starting value, and it comes together.',
  },
  trend_vs_spike: {
    strong: 'You spotted a one off spike.',
    fragile: 'You saw the spike. One more look at the months after it will settle it.',
    missed: 'One point does not make a trend. Look at what comes next.',
  },
  truncated_axis: {
    strong: 'You checked the axis and used the labels.',
    fragile: 'Right answer. Check where the axis starts first.',
    missed: 'A short axis exaggerates. Use the printed values, not the bar heights.',
  },
  change_vs_noise: {
    strong: 'You sized the loan to the worst case.',
    fragile: 'Safe choice. Comparing the change with the usual swings will make it sure.',
    missed: 'Test the worst case. A change smaller than the usual swings may be noise.',
  },
};

// Plain wording of each wrong belief, for "You were sure about ...".
export const MISCONCEPTION_TEXT: Record<string, string> = {
  fM1: 'the biggest jump being the highest point',
  fM2: 'a gap in credits being the percent',
  fM3: 'one odd point being the new normal',
  fM4: 'bar height showing the true ratio',
  fM5: 'a rise after an event being caused by it',
  fM6: 'the last point being the highest',
  fM7: 'highest meaning the lowest point',
  fM8: 'an unusual point being an error to delete',
  fM9: 'the highest point being the usual level',
  fM10: 'shops of different sizes not being comparable',
  fM11: 'both rising meaning both grew the same',
  fM12: 'a ratio being the percent change',
  fM13: 'the highest percent growth being the best bet',
  fM14: 'three good months proving it will last',
  fM15: 'any noise meaning there is nothing to use',
  fM16: 'a small rise proving there is no effect',
  fM17: 'one case proving a rule',
  fM18: 'a smaller loan always being the better choice',
};
