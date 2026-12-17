
export enum GameScene {
  LANDING = 'LANDING',
  CHARACTER_CREATION = 'CHARACTER_CREATION',
  ARRIVAL = 'ARRIVAL',
  DISTRICT_SELECTION = 'DISTRICT_SELECTION',
}

import type { PlayerModel, Profile } from './engine/dana';

export interface GameState {
  playerName: string | null;
  score: number;
  answeredQuestions: Record<string, boolean>; // e.g., { tutorial_q1: true }
  currentScene: GameScene;
  danaModel?: PlayerModel; // what Dana knows about the player, set after the tutorial
  profile?: Profile;
}
