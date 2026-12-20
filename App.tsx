
import React, { useState, useCallback, useEffect } from 'react';
import { GameScene } from './types';
import type { GameState } from './types';
import LandingPage from './components/LandingPage';
import CharacterCreation from './components/CharacterCreation';
import ArrivalScene from './components/ArrivalScene';
import DistrictSelection from './components/DistrictSelection';
import FinanceScene from './components/FinanceScene';
import type { PlayerModel, Profile } from './engine/dana';
import { newModel } from './engine/dana';
import type { FinanceRecord } from './engine/finance';

const STORAGE_KEY = 'insightCityGameState';

const INITIAL_STATE: GameState = {
  playerName: null,
  score: 0,
  answeredQuestions: {},
  currentScene: GameScene.LANDING,
};

const countCorrect = (answered: Record<string, boolean>) =>
  Object.values(answered).filter(Boolean).length;

// Only resume a game that got past the tutorial. Mid-tutorial saves start fresh,
// because the tutorial dialogue is not saved.
const loadSavedState = (): GameState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const saved = JSON.parse(raw);
    const valid =
      saved &&
      typeof saved.playerName === 'string' &&
      saved.currentScene === GameScene.DISTRICT_SELECTION &&
      saved.answeredQuestions &&
      typeof saved.answeredQuestions === 'object';
    if (!valid) return INITIAL_STATE;
    // Saves from before the introduction carry tutorial answers. Drop them so the score only counts real questions.
    const answeredQuestions = Object.fromEntries(Object.entries(saved.answeredQuestions).filter(([id]) => !id.startsWith('tutorial_'))) as Record<string, boolean>;
    return {
      playerName: saved.playerName,
      answeredQuestions,
      score: countCorrect(answeredQuestions),
      danaModel: saved.danaModel,
      profile: saved.profile,
      finance: Array.isArray(saved.finance) ? saved.finance : undefined,
      currentScene: GameScene.DISTRICT_SELECTION,
    };
  } catch (error) {
    console.error("Failed to load game state from localStorage", error);
    return INITIAL_STATE;
  }
};

const saveState = (state: GameState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Failed to save game state to localStorage", error);
  }
};

// Where the Back button leads from each scene. The landing page has none.
const BACK: Partial<Record<GameScene, { to: GameScene; label: string; confirm?: string }>> = {
  [GameScene.CHARACTER_CREATION]: { to: GameScene.LANDING, label: 'Back' },
  [GameScene.ARRIVAL]: { to: GameScene.CHARACTER_CREATION, label: 'Back' },
  [GameScene.DISTRICT_SELECTION]: { to: GameScene.LANDING, label: 'Exit' },
  [GameScene.FINANCIAL_DISTRICT]: {
    to: GameScene.DISTRICT_SELECTION,
    label: 'Back to the city',
    confirm: 'Leave the Financial District? You will start this district again from the first question.',
  },
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(loadSavedState);
  const [still, setStill] = useState(false); // Pause motion

  const updateGameState = useCallback((newState: Partial<GameState>) => {
    setGameState(prev => {
      const updatedState = { ...prev, ...newState };
      saveState(updatedState);
      return updatedState;
    });
  }, []);

  // Merges into answeredQuestions and derives score, so answers never overwrite each other
  // and re-answering a question cannot double count.
  const recordAnswer = useCallback((questionId: string, correct: boolean) => {
    setGameState(prev => {
      const answeredQuestions = { ...prev.answeredQuestions, [questionId]: correct };
      const updatedState = { ...prev, answeredQuestions, score: countCorrect(answeredQuestions) };
      saveState(updatedState);
      return updatedState;
    });
  }, []);

  // Forget the saved game and go back to a clean landing page.
  const handleReset = () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch (error) { console.error('Failed to clear the saved game', error); }
    setGameState(INITIAL_STATE);
  };

  const handleBeginJourney = () => {
    updateGameState({ currentScene: GameScene.CHARACTER_CREATION });
  };

  const handleNameSubmit = (name: string) => {
    updateGameState({ playerName: name, currentScene: GameScene.ARRIVAL });
  };
  
  const handleTutorialComplete = (danaModel: PlayerModel, profile: Profile) => {
    updateGameState({ currentScene: GameScene.DISTRICT_SELECTION, danaModel: { ...danaModel, profile }, profile });
  };

  const handleDistrictSelect = (districtName: string) => {
    // Only the Financial District exists in the demo. The others wait for player feedback.
    if (districtName === 'Financial District') updateGameState({ currentScene: GameScene.FINANCIAL_DISTRICT });
    else console.log(`Player selected the ${districtName} district. Not built yet.`);
  };

  const handleFinanceComplete = (finance: FinanceRecord[], danaModel: PlayerModel) => {
    updateGameState({ currentScene: GameScene.DISTRICT_SELECTION, finance, danaModel });
  };

  const back = BACK[gameState.currentScene];
  const goBack = useCallback(() => {
    if (!back) return;
    if (back.confirm && !window.confirm(back.confirm)) return;
    updateGameState({ currentScene: back.to });
  }, [back, updateGameState]);

  // Escape does the same as the Back button.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') goBack(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goBack]);

  const renderScene = () => {
    switch (gameState.currentScene) {
      case GameScene.LANDING:
        return <LandingPage onBegin={handleBeginJourney} returningName={gameState.danaModel ? gameState.playerName : null} onContinue={() => updateGameState({ currentScene: GameScene.DISTRICT_SELECTION })} onReset={handleReset} />;
      case GameScene.CHARACTER_CREATION:
        return <CharacterCreation onSubmit={handleNameSubmit} />;
      case GameScene.ARRIVAL:
        return <ArrivalScene playerName={gameState.playerName || 'Traveler'} onComplete={handleTutorialComplete} />;
      case GameScene.DISTRICT_SELECTION:
        return <DistrictSelection onSelect={handleDistrictSelect} completed={gameState.finance ? ['Financial District'] : []} />;
      case GameScene.FINANCIAL_DISTRICT:
        return <FinanceScene model={gameState.danaModel ?? newModel()} onAnswer={recordAnswer} onComplete={handleFinanceComplete} />;
      default:
        return <LandingPage onBegin={handleBeginJourney} />;
    }
  };

  return (
    <div className="min-h-screen bg-light" data-still={still ? '' : undefined}>
      {renderScene()}
      <button
        type="button"
        onClick={() => setStill(v => !v)}
        aria-pressed={still}
        className="fixed top-3 right-3 z-50 min-h-11 px-4 rounded-lg bg-deep/80 backdrop-blur border border-cyan/60 text-cyan font-semibold hover:bg-cyan/10 focus:outline-none focus:ring-4 focus:ring-cyan/50"
      >
        {still ? 'Play motion' : 'Pause motion'}
      </button>
      {back && (
        <button
          type="button"
          onClick={goBack}
          className="fixed top-3 left-3 z-50 min-h-11 px-4 rounded-lg bg-deep/80 backdrop-blur border border-cyan/60 text-cyan font-semibold hover:bg-cyan/10 focus:outline-none focus:ring-4 focus:ring-cyan/50"
        >
          <span aria-hidden="true">&larr; </span>{back.label}
        </button>
      )}
    </div>
  );
};

export default App;
