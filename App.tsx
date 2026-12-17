
import React, { useState, useCallback } from 'react';
import { GameScene } from './types';
import type { GameState } from './types';
import LandingPage from './components/LandingPage';
import CharacterCreation from './components/CharacterCreation';
import ArrivalScene from './components/ArrivalScene';
import DistrictSelection from './components/DistrictSelection';
import type { PlayerModel, Profile } from './engine/dana';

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
    return {
      playerName: saved.playerName,
      answeredQuestions: saved.answeredQuestions,
      score: countCorrect(saved.answeredQuestions),
      danaModel: saved.danaModel,
      profile: saved.profile,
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

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(loadSavedState);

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
    // This is where you would transition to the selected district's scene.
    // For now, we'll just log it.
    console.log(`Player selected the ${districtName} district.`);
    // Example of transitioning to a new scene:
    // updateGameState({ currentScene: GameScene.FINANCIAL_DISTRICT });
  }

  const renderScene = () => {
    switch (gameState.currentScene) {
      case GameScene.LANDING:
        return <LandingPage onBegin={handleBeginJourney} />;
      case GameScene.CHARACTER_CREATION:
        return <CharacterCreation onSubmit={handleNameSubmit} />;
      case GameScene.ARRIVAL:
        return <ArrivalScene playerName={gameState.playerName || 'Traveler'} onComplete={handleTutorialComplete} onAnswer={recordAnswer} />;
      case GameScene.DISTRICT_SELECTION:
        return <DistrictSelection onSelect={handleDistrictSelect} />;
      default:
        return <LandingPage onBegin={handleBeginJourney} />;
    }
  };

  return <div className="min-h-screen bg-light">{renderScene()}</div>;
};

export default App;
