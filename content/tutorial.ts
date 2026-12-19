// Stage 0 questions. Source: docs/learning/00-tutorial.md
// Misconceptions: M1 longest bar is always the answer, M2 ignore the unit or misuse the numbers (retired q2),
// M3 label order is a ranking, M4 judge by eye without the numbers, M5 an LLM looks answers up in a database,
// M6 an LLM understands and checks that its answer is true, M7 a calm, sure tone means the answer is correct.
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
    skill: 'llm_predicts_text',
    kind: 'interpret',
    difficulty: 2,
    story: 'The ticket screen has a chat assistant. It is an LLM, a large language model. Dana says the Lantern Museum moved last year, so this answer is out of date. All of this is invented.',
    prompt: 'How did the assistant most likely write that answer?',
    quote: { speaker: 'Ticket assistant', text: 'The Lantern Museum is two minutes past Park Stop. You cannot miss it.' },
    options: [
      { id: 'A', text: 'It searched a city database and copied the matching entry.', misconception: 'M5' },
      { id: 'B', text: 'It understands the city and checked the answer before writing.', misconception: 'M6' },
      { id: 'C', text: 'Its calm, sure tone shows that the answer is correct.', misconception: 'M7' },
      { id: 'D', text: 'It wrote the words that most often come next, based on its training text.' },
    ],
    correct: 'D',
    feedback: {
      correct: 'An LLM predicts likely next words from patterns in the text it learned from. It sounds sure even when the facts are wrong, so check what matters.',
      byOption: {
        A: 'An LLM does not look facts up in a database. It writes words that fit the patterns it learned, so an old or wrong fact can come out.',
        B: 'An LLM does not check that a sentence is true. It only continues text in a likely way. This answer is out of date, and it did not notice.',
        C: 'Tone says nothing about truth. The assistant sounds just as sure when it is wrong. Here the museum moved, and the answer did not change.',
      },
    },
    hints: [
      'Think about what an LLM is built to do. It writes one word, then the next word, again and again.',
      'It does not open a database or run a fact check. It continues text the way its training text usually continues.',
    ],
  },
];

// Names shown on the citizen ID card.
export const TUTORIAL_SKILLS: { skill: string; label: string }[] = [
  { skill: 'read_bar', label: 'Read a chart' },
  { skill: 'llm_predicts_text', label: 'Know how an LLM works' },
];
