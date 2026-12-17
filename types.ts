
export enum GameScene {
  LANDING = 'LANDING',
  CHARACTER_CREATION = 'CHARACTER_CREATION',
  ARRIVAL = 'ARRIVAL',
  DISTRICT_SELECTION = 'DISTRICT_SELECTION',
}

export interface GameState {
  playerName: string | null;
  score: number;
  answeredQuestions: Record<string, boolean>; // e.g., { tutorial_q1: true }
  currentScene: GameScene;
}
