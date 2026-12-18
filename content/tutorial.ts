// Stage 0 questions. Source: docs/learning/00-tutorial.md
// Misconceptions: M1 longest bar is always the answer, M2 ignore the unit or misuse the numbers,
// M3 label order is a ranking, M4 judge by eye without the numbers.
import type { BarChartData, Question } from './types';

const SIGN_BOARD: BarChartData = {
  type: 'bar',
  unit: 'km',
  valueLabel: 'Distance',
  data: [
    { name: 'North Station', value: 2.5 },
    { name: 'City Hall', value: 1.2 },
    { name: 'Market', value: 3.8 },
    { name: 'Park', value: 0.8 },
  ],
};

const STORY = 'A sample from the city sign board. The numbers are distances from the station, in km.';

export const TUTORIAL_QUESTIONS: Question[] = [
  {
    id: 'tutorial_q1',
    stage: 0,
    skill: 'read_bar',
    kind: 'read',
    difficulty: 1,
    story: STORY,
    prompt: 'Which stop is nearest to you right now?',
    chart: SIGN_BOARD,
    options: [
      { id: 'A', text: 'North Station', misconception: 'M3' },
      { id: 'B', text: 'City Hall', misconception: 'M4' },
      { id: 'C', text: 'Market', misconception: 'M1' },
      { id: 'D', text: 'Park' },
    ],
    correct: 'D',
    feedback: {
      correct: 'Park is nearest at 0.8 km. The shortest bar is the shortest distance.',
      byOption: {
        A: 'North Station is first on the board, but the order is not a ranking. It is 2.5 km away.',
        B: 'City Hall is close at 1.2 km, but the Park is closer at 0.8 km.',
        C: 'The longest bar is the farthest stop, 3.8 km. Shorter bars mean shorter distances. The Park at 0.8 km is nearest.',
      },
    },
    hints: ['Look at the length of each bar, not the order of the names.', 'The question asks for the smallest distance. Find the shortest bar.'],
  },
  {
    id: 'tutorial_q2',
    stage: 0,
    skill: 'read_value_and_unit',
    kind: 'compare',
    difficulty: 1,
    story: STORY,
    prompt: 'You have your tram pass. Now compare: how many km farther is the Market than the Park?',
    chart: SIGN_BOARD,
    options: [
      { id: 'A', text: '1.2 km', misconception: 'M2' },
      { id: 'B', text: '2.4 km', misconception: 'M4' },
      { id: 'C', text: '3.0 km' },
      { id: 'D', text: '4.6 km', misconception: 'M2' },
    ],
    correct: 'C',
    feedback: {
      correct: 'Market is 3.8 km and Park is 0.8 km. The gap is 3.8 minus 0.8 = 3.0 km.',
      byOption: {
        A: '1.2 km is the City Hall bar, not the gap. Read the Market and the Park values.',
        B: 'Judging by eye is easy to get wrong. Use the numbers: 3.8 minus 0.8 = 3.0 km.',
        D: '4.6 km adds the two values. "How much farther" is a difference: 3.8 minus 0.8 = 3.0 km.',
      },
    },
    hints: ['Hover a bar to see its exact value.', '"Farther than" means a difference. Subtract the smaller value from the larger one.'],
  },
  {
    id: 'tutorial_q3',
    stage: 0,
    skill: 'question_decides_answer',
    kind: 'interpret',
    difficulty: 2,
    story: STORY,
    prompt: 'Now the opposite. Which stop is the farthest?',
    chart: SIGN_BOARD,
    options: [
      { id: 'A', text: 'Park', misconception: 'M1' },
      { id: 'B', text: 'City Hall', misconception: 'M4' },
      { id: 'C', text: 'Market' },
      { id: 'D', text: 'North Station', misconception: 'M3' },
    ],
    correct: 'C',
    feedback: {
      correct: 'Market is farthest at 3.8 km. This time the longest bar is the answer, because the question asks for the farthest.',
      byOption: {
        A: 'The Park is the nearest stop, not the farthest. The question changed, so the bar you want changed too.',
        B: 'City Hall is 1.2 km, one of the shorter bars. The farthest stop has the longest bar.',
        D: 'North Station is 2.5 km. It is first in the list, but the list order says nothing about distance. Market is 3.8 km.',
      },
    },
    hints: ['Read the question again before you look at the bars.', 'Farthest means the biggest distance. Find the longest bar.'],
  },
];

// Names shown on the citizen ID card.
export const TUTORIAL_SKILLS: { skill: string; label: string }[] = [
  { skill: 'read_bar', label: 'Read a chart' },
  { skill: 'read_value_and_unit', label: 'Use values and units' },
  { skill: 'question_decides_answer', label: 'Let the question decide' },
];
