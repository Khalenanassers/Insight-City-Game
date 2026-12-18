// Question format. Mirrors docs/learning/question-schema.md.
export type OptionId = 'A' | 'B' | 'C' | 'D';
export type Confidence = 'guess' | 'think' | 'sure';
export type Kind = 'read' | 'compare' | 'interpret' | 'critique' | 'apply';

export interface QuestionOption {
  id: OptionId;
  text: string;
  misconception?: string; // id of the wrong belief this distractor catches, e.g. "M2"
  meta?: { shop: string; amount: number }; // loan questions: the decision this option stands for
}

export interface BarChartData {
  type: 'bar';
  unit: string; // e.g. "km"
  valueLabel?: string; // tooltip name, default "Value"
  data: { name: string; value: number }[];
  yStart?: number; // set: columns on a value axis that starts here (a truncated axis). Unset: horizontal bars from 0.
  printValues?: boolean; // print the value on each bar
}

export interface GroupedBarChartData {
  type: 'groupedBar';
  unit: string;
  keys: string[]; // one bar per key inside each group
  data: { name: string; values: number[] }[]; // values in the order of keys
}

export interface LineChartData {
  type: 'line';
  unit: string;
  labels: string[]; // x axis, e.g. months
  series: { name: string; values: number[] }[];
  marker?: { afterIndex: number; label: string }; // vertical line after this x position
}

export type ChartData = BarChartData | GroupedBarChartData | LineChartData;

export interface LoanShop {
  name: string;
  asked: number; // loan requested
  usual: number; // usual monthly sales (the worst case base)
  latest: number; // latest month's sales
}

export interface Question {
  id: string;
  stage: number;
  skill: string;
  kind: Kind;
  difficulty: 1 | 2 | 3;
  story: string;
  prompt: string;
  options: QuestionOption[];
  correct: OptionId;
  feedback: {
    correct: string;
    byOption: Partial<Record<OptionId, string>>;
  };
  hints: [string, string]; // nudge, then narrow
  variantOf?: string;
  chart?: ChartData;
  table?: { headers: string[]; rows: (string | number)[][] }; // small table next to the chart
  loan?: Record<string, LoanShop>; // loan questions: shows the slider and consequence panel
  quote?: { speaker: string; text: string }; // an AI answer pinned above the options
  replies?: Partial<Record<OptionId, string>>; // the simulated assistant's reply to each option, shown after answering
}
