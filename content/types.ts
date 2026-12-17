// Question format. Mirrors docs/learning/question-schema.md.
export type OptionId = 'A' | 'B' | 'C' | 'D';
export type Confidence = 'guess' | 'think' | 'sure';
export type Kind = 'read' | 'compare' | 'interpret' | 'critique' | 'apply';

export interface QuestionOption {
  id: OptionId;
  text: string;
  misconception?: string; // id of the wrong belief this distractor catches, e.g. "M2"
}

export interface BarChartData {
  type: 'bar';
  unit: string; // e.g. "km"
  data: { name: string; value: number }[];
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
  chart?: BarChartData; // more chart types are added as stages need them
}
