// Question room state. Pure functions, no network, erasable TypeScript only so the self-check runs on plain Node.
import type { OptionId, Question } from '../content/types.ts';

export type PadState = 'idle' | 'selected' | 'right' | 'wrong' | 'dim';
export type Station = 'wall' | 'desk' | 'pads';

export interface PadContext {
  answered: boolean;
  picked: OptionId | null; // the graded answer
  selected: OptionId | null; // previewed, not yet graded (loan questions)
  correct: OptionId;
}

/** How one answer pad looks. After answering, the right pad lights even when the player picked another. */
export const padState = (id: OptionId, s: PadContext): PadState => {
  if (!s.answered) return id === s.selected ? 'selected' : 'idle';
  if (id === s.correct) return 'right';
  if (id === s.picked) return 'wrong';
  return 'dim';
};

/** Which stations the room needs. The wall shows a chart, table or quote, the desk a loan, the pads the options. */
export const stationsFor = (q: Question): Station[] => {
  const stations: Station[] = [];
  if (q.chart || q.table || q.quote) stations.push('wall');
  if (q.loan) stations.push('desk');
  stations.push('pads');
  return stations;
};
