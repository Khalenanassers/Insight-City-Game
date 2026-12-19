// Dana, the in-game adaptive tutor. Spec: docs/learning/dana-adaptive-tutor.md
// Pure functions, no network, no side effects. Erasable TypeScript only, so the self-check runs on plain Node.
import type { Confidence, OptionId, Question } from '../content/types.ts';

export type Profile = 'new' | 'steady' | 'strong';
export type Action = 'celebrate' | 'explain_misconception' | 'offer_hint';

export interface SkillState {
  attempts: number;
  correct: number; // right without any hint
  lastCorrect: boolean;
  fragile: boolean; // right but unsure, or right only after a hint
}

export interface PlayerModel {
  skills: Record<string, SkillState>;
  misconceptions: Record<string, number>;
  profile: Profile;
  hintsUsed: number;
  calibration: { sureRight: number; unsureRight: number; unsureWrong: number; sureWrong: number };
}

export interface AnswerEvent {
  optionId: OptionId;
  confidence?: Confidence; // unset when the question does not ask "How sure are you?" (the tutorial)
  hintsUsed: 0 | 1 | 2;
}

export interface Decision {
  action: Action;
  line: string; // what Dana says
  correct: boolean;
  fragile: boolean;
}

export const newModel = (): PlayerModel => ({
  skills: {},
  misconceptions: {},
  profile: 'steady',
  hintsUsed: 0,
  calibration: { sureRight: 0, unsureRight: 0, unsureWrong: 0, sureWrong: 0 },
});

/** Tutorial placement from the two answers. Per answer: 2 right with no hint, 1 right after a hint, 0 wrong. Total 4 strong, 2 to 3 steady, 0 to 1 new. Table in the spec. */
export const placement = (answers: { correct: boolean; hintsUsed: number }[]): Profile => {
  if (answers.length === 0) return 'steady';
  const points = answers.reduce((sum, a) => sum + (a.correct ? (a.hintsUsed === 0 ? 2 : 1) : 0), 0);
  if (points === answers.length * 2) return 'strong';
  if (points >= answers.length) return 'steady';
  return 'new';
};

export const decide = (model: PlayerModel, event: AnswerEvent, q: Question): { model: PlayerModel; decision: Decision } => {
  const correct = event.optionId === q.correct;
  const asked = event.confidence !== undefined;
  const sure = event.confidence === 'sure';
  const fragile = correct && ((asked && !sure) || event.hintsUsed > 0);

  const prevSkill = model.skills[q.skill] ?? { attempts: 0, correct: 0, lastCorrect: false, fragile: false };
  const skills = {
    ...model.skills,
    [q.skill]: {
      attempts: prevSkill.attempts + 1,
      correct: prevSkill.correct + (correct && event.hintsUsed === 0 ? 1 : 0),
      lastCorrect: correct,
      fragile,
    },
  };

  const misconceptionId = correct ? undefined : q.options.find(o => o.id === event.optionId)?.misconception;
  const repeats = misconceptionId ? (model.misconceptions[misconceptionId] ?? 0) : 0;
  const misconceptions = misconceptionId ? { ...model.misconceptions, [misconceptionId]: repeats + 1 } : model.misconceptions;

  const cell = correct ? (sure ? 'sureRight' : 'unsureRight') : sure ? 'sureWrong' : 'unsureWrong';
  const calibration = asked ? { ...model.calibration, [cell]: model.calibration[cell] + 1 } : model.calibration;

  let action: Action;
  let line: string;
  if (correct) {
    action = 'celebrate';
    line = q.feedback.correct;
  } else {
    const why = q.feedback.byOption[event.optionId] ?? q.feedback.correct;
    // Sure and wrong is a misconception: always explain. Otherwise a new player gets a hint first.
    const hintFirst = !sure && model.profile === 'new' && event.hintsUsed < 2;
    action = hintFirst ? 'offer_hint' : 'explain_misconception';
    line = repeats > 0 ? `This is the second time this idea slipped by. ${why}` : why;
  }

  return {
    model: { ...model, skills, misconceptions, calibration, hintsUsed: model.hintsUsed + event.hintsUsed },
    decision: { action, line, correct, fragile },
  };
};

export type SkillLevel = 'solid' | 'shaky' | 'new';

/** One row of the citizen ID card. Solid = right with no hint and sure. Shaky = wrong, or right but unsure or after a hint. */
export const skillSummary = (model: PlayerModel, skills: string[]): { skill: string; level: SkillLevel }[] =>
  skills.map(skill => {
    const s = model.skills[skill];
    if (!s) return { skill, level: 'new' as const };
    return { skill, level: s.lastCorrect && !s.fragile ? ('solid' as const) : ('shaky' as const) };
  });
