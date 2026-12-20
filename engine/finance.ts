// Finance stage logic. Pure functions, no network. Spec: docs/learning/01-financial-district.md
// Erasable TypeScript only, so the self-check runs on plain Node.
import type { Confidence } from '../content/types.ts';

export const PAYMENTS = 10; // loans repaid in 10 equal monthly payments
export const RULE = 0.2; // payment must stay under 20% of usual sales

export interface LoanConsequence {
  payment: number;
  shareUsual: number; // payment / usual sales, 0..1
  shareLatest: number; // payment / latest month's sales
  limitPayment: number; // 20% of usual sales
  maxLoan: number;
  verdict: 'within' | 'limit' | 'over';
}

export const loanConsequence = (amount: number, usual: number, latest: number): LoanConsequence => {
  const payment = amount / PAYMENTS;
  const shareUsual = payment / usual;
  const limitPayment = RULE * usual;
  // "at the limit" tolerates rounding: 8.2 against 8.2
  const verdict = Math.abs(payment - limitPayment) < 0.05 ? 'limit' : payment < limitPayment ? 'within' : 'over';
  return { payment, shareUsual, shareLatest: payment / latest, limitPayment, maxLoan: limitPayment * PAYMENTS, verdict };
};

/** Which question comes next. Wrong axis or loan answers serve a variant, once more if wrong again. A right loan answer serves q5d. */
export const nextQuestionId = (id: string, correct: boolean): string | null => {
  switch (id) {
    case 'fin_q1': return 'fin_q2';
    case 'fin_q2': return 'fin_q3';
    case 'fin_q3': return 'fin_q4';
    case 'fin_q4': return correct ? 'fin_q5' : 'fin_q4b';
    case 'fin_q4b': return correct ? 'fin_q5' : 'fin_q4c';
    case 'fin_q4c': return 'fin_q5';
    // A right answer on q5 or q5b leads to q5d, where the full request is right, so cutting the amount is not the habit that sticks.
    case 'fin_q5': return correct ? 'fin_q5d' : 'fin_q5b';
    case 'fin_q5b': return correct ? 'fin_q5d' : 'fin_q5c';
    default: return null;
  }
};

export interface FinanceRecord {
  questionId: string;
  skill: string;
  correct: boolean;
  confidence: Confidence;
  hintsUsed: 0 | 1 | 2;
  misconception?: string; // set when the wrong option had one
  variant: boolean;
  decision?: { shop: string; amount: number }; // loan questions
}

export type SkillState = 'strong' | 'fragile' | 'missed' | 'none';
export interface SkillResult {
  skill: string;
  state: SkillState;
  watch?: string; // misconception id, when the player was sure and wrong
}

/**
 * Per skill. Strong: right first try, no hint, not a guess. Fragile: right but guess or hint, or right only on a variant.
 * Missed: never right. Watch: sure and wrong at least once, shown as an extra mark.
 */
export const skillStates = (records: FinanceRecord[], skills: string[]): SkillResult[] =>
  skills.map(skill => {
    const rs = records.filter(r => r.skill === skill);
    if (rs.length === 0) return { skill, state: 'none' as const };
    const watch = rs.find(r => !r.correct && r.confidence === 'sure')?.misconception ?? (rs.some(r => !r.correct && r.confidence === 'sure') ? 'unknown' : undefined);
    const right = rs.find(r => r.correct);
    let state: SkillState;
    if (!right) state = 'missed';
    else if (right === rs[0] && right.hintsUsed === 0 && right.confidence !== 'guess') state = 'strong';
    else state = 'fragile';
    return { skill, state, watch };
  });

/** One skill to train next: Watch first, then Missed, then Fragile, each in question order. */
export const trainNext = (results: SkillResult[]): string | null =>
  results.find(r => r.watch)?.skill ??
  results.find(r => r.state === 'missed')?.skill ??
  results.find(r => r.state === 'fragile')?.skill ??
  null;

/** Pass rule: axis skill strong or fragile, and at least 4 of 5 skills strong or fragile. Never blocks. */
export const passed = (results: SkillResult[]): boolean => {
  const ok = (r: SkillResult) => r.state === 'strong' || r.state === 'fragile';
  const axis = results.find(r => r.skill === 'truncated_axis');
  return !!axis && ok(axis) && results.filter(ok).length >= 4;
};

export const sureWrongCount = (records: FinanceRecord[]): number =>
  records.filter(r => !r.correct && r.confidence === 'sure').length;
