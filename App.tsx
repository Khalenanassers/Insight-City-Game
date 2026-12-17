
import React, { useState, useEffect, useCallback } from 'react';
import { GameScene } from './types';
import type { GameState } from './types';
import LandingPage from './components/LandingPage';
import CharacterCreation from './components/CharacterCreation';
import ArrivalScene from './components/ArrivalScene';
import DistrictSelection from './components/DistrictSelection';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    playerName: null,
    score: 0,
    answeredQuestions: {},
    currentScene: GameScene.LANDING,
  });

  useEffect(() => {
    try {
      const savedState = localStorage.getItem('insightCityGameState');
      if (savedState) {
        const parsedState: GameState = JSON.parse(savedState);
        // Start fresh for this demo, but this is how you'd load saved state
        // setGameState(parsedState);
      }
    } catch (error) {
      console.error("Failed to load game state from localStorage", error);
    }
  }, []);

  const updateGameState = useCallback((newState: Partial<GameState>) => {
    setGameState(prev => {
      const updatedState = { ...prev, ...newState };
      try {
        localStorage.setItem('insightCityGameState', JSON.stringify(updatedState));
      } catch (error) {
        console.error("Failed to save game state to localStorage", error);
      }
      return updatedState;
    });
  }, []);

  const handleBeginJourney = () => {
    updateGameState({ currentScene: GameScene.CHARACTER_CREATION });
  };

  const handleNameSubmit = (name: string) => {
    updateGameState({ playerName: name, currentScene: GameScene.ARRIVAL });
  };
  
  const handleTutorialComplete = () => {
    updateGameState({ currentScene: GameScene.DISTRICT_SELECTION });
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
        return <ArrivalScene playerName={gameState.playerName || 'Traveler'} onComplete={handleTutorialComplete} updateGameState={updateGameState} />;
      case GameScene.DISTRICT_SELECTION:
        return <DistrictSelection onSelect={handleDistrictSelect} />;
      default:
        return <LandingPage onBegin={handleBeginJourney} />;
    }
  };

  return <div className="min-h-screen bg-light">{renderScene()}</div>;
};

export default App;
