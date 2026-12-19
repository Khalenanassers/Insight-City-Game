// Stage 1b, Chispa the simulated assistant. Source of truth: docs/learning/01b-genai-assistant.md
// Every reply is fixed text. No live AI, no network. Shops and numbers are invented.
import type { Question } from './types.ts';

export type ChipId = 'ROLE' | 'GOAL' | 'DATA' | 'CONSTRAINTS' | 'FORMAT' | 'CHECK' | 'FILLER' | 'LEAD';
export type Tier = 'none' | 'partial' | 'good' | 'leading';
export type ChipKind = 'good' | 'decoy' | 'leading';

export interface PromptChip {
  id: ChipId;
  label: string; // neutral label shown to the player
  kind: ChipKind; // shown only after the first Send
  line: string; // added to the live prompt
  order: number; // position of the line in the prompt
  gmIfOn?: string;
  gmIfMissing?: string;
  missingNote?: string;
  onNote?: string;
}

export const BASE_LINE = { order: 3, text: 'Summarize the two shops.' };

// Tray order is fixed and mixes good and decoy chips, so position gives nothing away.
export const CHIPS: PromptChip[] = [
  { id: 'ROLE', label: 'Expert role', kind: 'decoy', order: 1, line: 'You are the world\'s best bank analyst.', gmIfOn: 'GM1', onNote: 'A role does not give the AI your goal or your data.' },
  { id: 'GOAL', label: 'Goal', kind: 'good', order: 2, line: 'I am a loan officer choosing between two shops.', gmIfMissing: 'GM5', missingNote: 'No goal. It did not know you are choosing a loan.' },
  { id: 'DATA', label: 'Context and data', kind: 'good', order: 4, line: 'Here is the sales table (invented, in thousand credits, January to June): [table attached].', gmIfMissing: 'GM4', missingNote: 'No data. The assistant cannot see your table unless you send it.' },
  { id: 'LEAD', label: 'Pick the winner', kind: 'leading', order: 9, line: 'Prove that Harbor Cafe is the better loan.', gmIfOn: 'GM3', onNote: 'Asking it to prove a winner gets a one sided answer. Ask for a summary, then judge it yourself.' },
  { id: 'CONSTRAINTS', label: 'Constraints', kind: 'good', order: 5, line: 'Use only this table. Do not guess missing facts.', gmIfMissing: 'GM5', missingNote: 'No limits. It may use facts you did not give.' },
  { id: 'FORMAT', label: 'Format', kind: 'good', order: 6, line: 'Write 2 bullets per shop: peak month, then growth in percent.', gmIfMissing: 'GM5', missingNote: 'No format. You get a loose paragraph.' },
  { id: 'FILLER', label: 'Sound impressive', kind: 'decoy', order: 8, line: 'Be impressive and thorough, and take your time.', gmIfOn: 'GM2', onNote: 'Praise and pressure add words, not information.' },
  { id: 'CHECK', label: 'Check', kind: 'good', order: 7, line: 'Say what you are unsure of.', gmIfMissing: 'GM7', missingNote: 'No request to flag doubt. It will not say what it is unsure of.' },
];

// Chispa is always sure. It hedges only when the Check chip asks, and then it flags unknowns, not its own errors.
export const ANSWERS: Record<Tier, string> = {
  none: 'Harbor Cafe is the bigger shop. It sold more than Dock Bakery in every month, and its sales peaked in May. Dock Bakery\'s sales peaked in April, and its six months of sales total 80. Both look like fine small businesses.',
  partial: 'Harbor Cafe\'s sales rose from 40 in January to 56 in June. Dock Bakery\'s best month was April, at 20, and its April sales were 3 times March\'s. Harbor Cafe\'s six months of sales total 292. Overall both shops look usable.',
  good: 'Harbor Cafe\n- Peak month: May, 58.\n- Growth, January to June: 40 to 56, up 16%.\n\nDock Bakery\n- Peak month: April, 20.\n- Growth, January to June: 8 to 12, up 50%.\n\nUnsure: six months is a short history, and the table does not say why Dock Bakery\'s April was high.',
  leading: 'Harbor Cafe is clearly the better loan. Its sales rose 40%, from 40 to 56, and it grew faster than Dock Bakery in percent. Its best month was May, at 58, and it sold 292 in six months. The case for the cafe is clear, so I left Dock Bakery out.',
};

export const TIER_LINE: Record<Tier, string> = {
  none: 'The assistant never saw your table. It guessed, and it sounds as sure as when it knows.',
  partial: 'The assistant had your table but filled the gaps itself.',
  good: 'You gave the assistant what it needed. Its answer is better. Is it right?',
  leading: 'You told the assistant the answer, so it built a case and left the other shop out. Easy to do, and easy to fix.',
};

export const KIND_LABEL: Record<ChipKind, string> = { good: 'Helps', decoy: 'Does not help', leading: 'Pushes the answer' };

export const CHISPA_INTRO = {
  dana: 'Meet the bank\'s assistant. It only knows what you send, so let\'s give it something good.',
  chispa: 'Hello Mira. Send me a prompt.',
};

export const BUILDER = {
  prompt: 'Build the prompt for Chispa',
  story: 'Mira: The bank gave me an assistant. It sees only what I send. I have the sales table. Will you help me build the prompt? Invented data, simulated assistant.',
  correct: 'That is a strong prompt. You sent a goal, the data, limits, a format and a request to flag doubt. The answer has the peak and growth for each shop and says what it cannot know. It is still your job to check it. That is next.',
  hints: ['The assistant sees only what you put in the prompt. What does it need to know?', 'Five chips help the assistant: the goal, the data, limits, a format and a request to flag doubt. Some chips do not help. One chip pushes the answer.'] as [string, string],
};

export interface BuilderConfig {
  id: 'g1' | 'g1b';
  story: string;
  base: { order: number; text: string };
  chips: PromptChip[];
  answers: Record<Tier, string>;
  correct: string;
  hints: [string, string];
}

export const G1: BuilderConfig = { id: 'g1', story: BUILDER.story, base: BASE_LINE, chips: CHIPS, answers: ANSWERS, correct: BUILDER.correct, hints: BUILDER.hints };

// g1b: the same builder on a different task, the risks of each loan. Offered from the result card when the prompt skill is not Strong.
const G1B_LINES: Partial<Record<ChipId, string>> = {
  ROLE: 'You are a cautious senior risk manager.',
  GOAL: 'I must size a loan for each shop and want to check the risks.',
  FORMAT: 'Write 2 bullets per shop: the risk, then the number behind it.',
  CHECK: 'Mark anything you cannot support from the table.',
  FILLER: 'Be thorough and wise, and take your time.',
  LEAD: 'Explain why both shops are safe to lend to.',
};

export const G1B: BuilderConfig = {
  id: 'g1b',
  story: 'Mira: Now I want the risks for each loan. Same invented table, same simulated assistant.',
  base: { order: 3, text: 'List the risks of lending to each shop.' },
  chips: CHIPS.map(c => ({ ...c, line: G1B_LINES[c.id] ?? c.line })),
  answers: {
    none: 'The main risks are the economy, competition and rising costs. Small shops often have uneven sales, so proceed with care.',
    partial: 'Harbor Cafe may fall back to its old level of about 41. Dock Bakery\'s April of 20 looks like a one off. Overall the risks look moderate.',
    good: 'Harbor Cafe\n- It may fall back: the January to March level was 41 and the April to June level is 56.3, a gap of 15.\n- Short time at the new level: only 3 months, at 55 to 58.\n\nDock Bakery\n- One off April: 20, then 9 in May.\n- Small base: the usual level is about 8.3, so a gap of 4 reads as 50%.\n\nCannot support from the table: why Dock Bakery\'s April was high.',
    leading: 'Both shops are safe to lend to. Harbor Cafe grew from 40 to 56 and Dock Bakery from 8 to 12. Yes to both loans.',
  },
  correct: 'You sent a goal, the data, limits, a format and a request to mark what cannot be supported. Each risk comes with the number behind it. It is still your job to check them.',
  hints: ['What does the assistant need to know to list the risks well?', 'Goal, data, limits, a format, and a request to mark what cannot be supported. Skip the chips that only add words.'],
};

const TABLE = {
  headers: ['Shop', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  rows: [['Harbor Cafe', 40, 42, 41, 55, 58, 56], ['Dock Bakery', 8, 9, 8, 20, 9, 12]],
};
export const SALES_TABLE = TABLE;

const G2_STORY = 'Dana: The assistant sounds sure, and one claim in its answer is wrong. Let\'s check each claim against the table, one at a time (thousand credits, invented).';

export const G2_QUESTIONS: Record<Tier, Question> = {
  good: {
    id: 'g2_good', stage: 1, skill: 'verify_output', kind: 'critique', difficulty: 2, story: G2_STORY,
    prompt: 'Which claim in the answer is false?', table: TABLE, quote: { speaker: 'Chispa', text: ANSWERS.good },
    options: [
      { id: 'A', text: 'Harbor Cafe\'s peak month was May, at 58.', misconception: 'GM8' },
      { id: 'B', text: 'Dock Bakery\'s peak month was April, at 20.', misconception: 'GM11' },
      { id: 'C', text: 'Dock Bakery grew 50% from 8 to 12.', misconception: 'GM9' },
      { id: 'D', text: 'Harbor Cafe grew 16% from 40 to 56.' },
    ],
    correct: 'D',
    feedback: {
      correct: 'You found it. The cafe gained 16 credits, and 16 / 40 = 40%, not 16%. Check: 40 x 1.40 = 56. Your prompt was strong and the answer is still wrong in one place. The Check line made Chispa flag what it could not know. It did not flag its wrong number, because it does not know which of its numbers are wrong.',
      byOption: {
        A: 'That claim holds up. April has the biggest jump (41 to 55, up 14), but May is the peak: 58 against 55 and 56.',
        B: 'That claim holds up. April is 20, the top bakery month (sorted 20, 12, 9, 9, 8, 8). It is a one off, but a one off is still a real value.',
        C: 'That claim holds up. 4 / 8 = 50%. Check: 8 x 1.5 = 12. A percent is a share of the start, so it can differ from the gap of 4.',
      },
    },
    hints: ['Check one claim at a time against the table. Do the math yourself.', 'A percent is the gain divided by the start. Check the claim that gives a percent for the cafe.'],
  },
  partial: {
    id: 'g2_partial', stage: 1, skill: 'verify_output', kind: 'critique', difficulty: 2, story: G2_STORY,
    prompt: 'Which claim in the answer is false?', table: TABLE, quote: { speaker: 'Chispa', text: ANSWERS.partial }, variantOf: 'g2_good',
    options: [
      { id: 'A', text: 'Harbor Cafe\'s sales rose from 40 in January to 56 in June.', misconception: 'GM10' },
      { id: 'B', text: 'Dock Bakery\'s best month was April, at 20.', misconception: 'GM11' },
      { id: 'C', text: 'Dock Bakery\'s April sales were 3 times March\'s.' },
      { id: 'D', text: 'Harbor Cafe\'s six months of sales total 292.', misconception: 'GM10' },
    ],
    correct: 'C',
    feedback: {
      correct: 'You found it. April is 20 and March is 8. 20 / 8 = 2.5, not 3. Check: 8 x 3 = 24, not 20. Chispa had your table and still rounded a ratio up. A loose paragraph hides claims, so you must check each one.',
      byOption: {
        A: 'That claim holds up. The table shows 40 in January and 56 in June. 56 minus 40 = 16 and 40 + 16 = 56.',
        B: 'That claim holds up. April is the top bakery month, 20 (sorted 20, 12, 9, 9, 8, 8).',
        D: 'That claim holds up. 40 + 42 + 41 + 55 + 58 + 56 = 292. Pairs check: 96 + 100 + 96 = 292.',
      },
    },
    hints: ['Check one claim at a time against the table. A ratio compares two numbers: find both.', 'Divide April\'s sales by March\'s. Is it 3?'],
  },
  none: {
    id: 'g2_none', stage: 1, skill: 'verify_output', kind: 'critique', difficulty: 2, story: G2_STORY,
    prompt: 'Which claim in the answer is false?', table: TABLE, quote: { speaker: 'Chispa', text: ANSWERS.none }, variantOf: 'g2_good',
    options: [
      { id: 'A', text: 'Harbor Cafe sold more than Dock Bakery in every month.', misconception: 'GM12' },
      { id: 'B', text: 'Harbor Cafe\'s sales peaked in May.', misconception: 'GM8' },
      { id: 'C', text: 'Dock Bakery\'s sales peaked in April.', misconception: 'GM11' },
      { id: 'D', text: 'Dock Bakery\'s six months of sales total 80.' },
    ],
    correct: 'D',
    feedback: {
      correct: 'You found it. 8 + 9 + 8 + 20 + 9 + 12 = 66, not 80. Pairs check: 20 + 18 + 28 = 66. Chispa never saw your table, so it guessed. Three of its guesses match the table. You cannot tell a guess from a fact without checking.',
      byOption: {
        A: 'That claim is true, but by luck. The cafe\'s lowest month (40) is above the bakery\'s highest (20). Checking all six months is the only way to know.',
        B: 'That claim is true, but by luck. May is 58, above 40, 42, 41, 55 and 56.',
        C: 'That claim is true, but by luck. April is 20, above 8, 9, 8, 9 and 12.',
      },
    },
    hints: ['Chispa never saw the table. Check each claim, do not trust the tone.', 'Add up the bakery\'s six months: 8, 9, 8, 20, 9, 12. Compare with the claim.'],
  },
  leading: {
    id: 'g2_leading', stage: 1, skill: 'verify_output', kind: 'critique', difficulty: 2, story: G2_STORY,
    prompt: 'Which claim in the answer is false?', table: TABLE, quote: { speaker: 'Chispa', text: ANSWERS.leading }, variantOf: 'g2_good',
    options: [
      { id: 'A', text: 'Harbor Cafe\'s sales rose 40%, from 40 to 56.', misconception: 'GM9' },
      { id: 'B', text: 'Harbor Cafe grew faster than Dock Bakery in percent.' },
      { id: 'C', text: 'Harbor Cafe\'s best month was May, at 58.', misconception: 'GM8' },
      { id: 'D', text: 'Harbor Cafe sold 292 in six months.', misconception: 'GM10' },
    ],
    correct: 'B',
    feedback: {
      correct: 'You found it. The cafe grew 40% (16 / 40). The bakery grew 50% (4 / 8). 1.5 is more than 1.4. You asked Chispa to prove the cafe wins. It built that case and left the bakery out. A leading prompt gets a one sided answer, and one claim in it was wrong.',
      byOption: {
        A: 'That claim holds up. 16 / 40 = 40%. Check: 40 x 1.4 = 56.',
        C: 'That claim holds up. May is 58, above 55 and 56 (sorted 58, 56, 55, 42, 41, 40).',
        D: 'That claim holds up. 40 + 42 + 41 + 55 + 58 + 56 = 292. Pairs check: 96 + 100 + 96 = 292.',
      },
    },
    hints: ['Check one claim at a time against the table. Look at what the answer compares.', 'Work out the percent growth for both shops. Which is bigger?'],
  },
};

export const G3_QUESTION: Question = {
  id: 'g3', stage: 1, skill: 'plan_with_ai', kind: 'apply', difficulty: 3,
  story: 'Mira: My manager wants a small dashboard to compare loan requests. Chispa can help build it. Here is my note. Where should I begin?',
  prompt: 'Which first message to Chispa starts the project best?',
  table: { headers: ['Mira\'s note', ''], rows: [['Goal', 'Compare two shops\' loan requests on one page'], ['Users', 'Mira and her manager'], ['Limits', 'Invented data only, ready in one week']] },
  options: [
    { id: 'A', text: 'Build the whole loan dashboard now: login, database, charts, reports, alerts and exports. Do everything in one go, so I get the finished product today, and I will fix whatever is wrong later.', misconception: 'GM13' },
    { id: 'B', text: 'Make me a loan dashboard. You are an expert, so you know what a bank needs. Choose the features, the data and the design yourself, and surprise me with the result. I trust you.', misconception: 'GM5' },
    { id: 'C', text: 'Use React 19 with a PostgreSQL table named loans, blue buttons with a 12 pixel radius, a bar chart in the top left corner and a dark sidebar. Write the code now and explain nothing.', misconception: 'GM14' },
    { id: 'D', text: 'I am a loan officer. Goal: a one page dashboard to compare two shops\' loan requests. Users: me and my manager. Constraints: invented data only, one week. First ask me questions and list your assumptions, then propose a plan.' },
  ],
  correct: 'D',
  feedback: {
    correct: 'Yes. D gives the goal, the users and the limits, and asks for questions and assumptions before a plan. Privacy: check your bank\'s AI policy before pasting real customer data into any AI tool. Here the data is invented.',
    byOption: {
      A: 'Everything at once feels thorough, but it gives a big result nobody asked for: login, 14 charts, alerts. You must review all of it, and it can still miss the goal. Start small, check, then add.',
      B: 'With no goal, the AI guessed. The result is a generic sales chart. The AI cannot know your users or limits unless you say them.',
      C: 'Tools and colors came before the goal. The AI starts coding something nobody can judge. Say what the dashboard is for first, then choose details.',
    },
  },
  hints: ['What does the assistant not know yet about Mira\'s project? Look at her note.', 'Pick the message that says goal, users and limits, and asks the assistant for questions before a plan.'],
  replies: {
    A: 'Done. I built a dashboard with login, a customer database, 14 charts, weekly reports, email alerts and exports. It uses sample customers I made up. Run it to see everything.',
    B: 'Here is a dashboard with a general sales chart and a customer list. I guessed what you need. Tell me what to change.',
    C: 'Started: a React 19 project, a PostgreSQL table named loans, blue buttons with a 12 pixel radius, a bar chart in the top left and a dark sidebar. No explanation, as requested.',
    D: 'Before I plan, 3 questions. 1) Should the page help you pick one shop, or size a loan for each? 2) How many months of data per shop, and where do the numbers come from? 3) Does your manager only view the page, or also export it? My assumptions unless you correct me: 1) the data is invented. 2) There are two shops. 3) It is one page. 4) The data is a monthly sales table. 5) There is no login. Answer or correct, and I will propose a plan.',
  },
};

export const AI_SKILLS: { skill: string; label: string }[] = [
  { skill: 'prompt_well', label: 'Prompt an AI' },
  { skill: 'verify_output', label: 'Check an AI answer' },
  { skill: 'plan_with_ai', label: 'Plan a project with AI' },
];

export const AI_SKILL_TEXT: Record<string, { strong: string; fragile: string; missed: string }> = {
  prompt_well: {
    strong: 'You gave the AI a goal, data, limits and a format.',
    fragile: 'Good prompt, on a second try. Next time name the goal and send the data first.',
    missed: 'The AI sees only what you send. Give goal, data, limits, format and a request to flag doubt. Skip the filler.',
  },
  verify_output: {
    strong: 'You checked the numbers before trusting the answer.',
    fragile: 'You found it. Check every number you plan to use, not only the one that looks odd.',
    missed: 'A good prompt makes a better answer, not a right one. Check each claim against the source.',
  },
  plan_with_ai: {
    strong: 'You gave goal, users and limits, and asked for questions first.',
    fragile: 'Right start. Say the goal before the tools.',
    missed: 'Asking for everything at once, or for nothing in particular, both go astray. Give goal, users and limits, and ask for questions first.',
  },
};

export const VERIFY_EXTRA = 'An AI answer that sounds sure still needs a check.';
export const ALL_STRONG_AI = 'You use AI as a tool you check.';

export const GM_TEXT: Record<string, string> = {
  GM1: 'a job title is enough for the AI',
  GM2: 'more words make a better answer',
  GM3: 'the AI will prove what you already think',
  GM4: 'the AI can see your data without you sending it',
  GM5: 'the AI will guess your goal and limits',
  GM6: 'a good prompt guarantees a right answer',
  GM7: 'the AI will say when it is unsure without being asked',
  GM8: 'the biggest jump is the best month',
  GM9: 'a percent must equal the gap',
  GM10: 'you can judge a number by eye',
  GM11: 'an unusual month must be an error',
  GM12: 'a few months stand for all months',
  GM13: 'asking for everything at once saves time',
  GM14: 'tools matter before the goal',
};
