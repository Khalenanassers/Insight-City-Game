
export enum GameScene {
  LANDING = 'LANDING',
  CHARACTER_CREATION = 'CHARACTER_CREATION',
  ARRIVAL = 'ARRIVAL',
  DISTRICT_SELECTION = 'DISTRICT_SELECTION',
  FINANCIAL_DISTRICT = 'FINANCIAL_DISTRICT',
}

import type { PlayerModel, Profile } from './engine/dana';
import type { FinanceRecord } from './engine/finance';

export interface GameState {
  playerName: string | null;
  score: number;
  answeredQuestions: Record<string, boolean>; // e.g., { tutorial_q1: true }
  currentScene: GameScene;
  danaModel?: PlayerModel; // what Dana knows about the player, set after the tutorial
  profile?: Profile;
  finance?: FinanceRecord[]; // answers in the Financial District, set when it is finished
}
