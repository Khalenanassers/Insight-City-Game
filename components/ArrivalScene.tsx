import React, { useState } from 'react';
import DialogueBox from './DialogueBox';
import ArrivalBackdrop from './ArrivalBackdrop';
import CitizenCard from './CitizenCard';
import { newModel } from '../engine/dana';
import type { PlayerModel, Profile } from '../engine/dana';

interface ArrivalSceneProps {
  playerName: string;
  onComplete: (model: PlayerModel, profile: Profile) => void;
}

enum TutorialStage {
  ARRIVAL,
  DANA_INTRO,
  TRANSITION,
}

const ArrivalScene: React.FC<ArrivalSceneProps> = ({ playerName, onComplete }) => {
  const [stage, setStage] = useState(TutorialStage.ARRIVAL);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  // A short introduction to data and AI literacy, one line per click. "Skip intro" goes straight to the card.
  const danaDialogue = [
    `Welcome, ${playerName}. Take a breath. Everything here runs on data, and that's all right. We'll go one gentle step at a time.`,
    "Data literacy is small habits that amount to great things. Read the chart. Ask questions and challenge. Understand the math (horrible... I know, sorry).",
    "AI literacy is for the present and the future. A chatbot writes the words that fit best. It can sound sure and still be wrong. It's an incredible tool in the right hands.",
    "Six districts wait for you. If you slip, that's a happy little accident. We'll fix it together.",
  ];

  const skipIntro = () => setStage(TutorialStage.TRANSITION);

  const handleNext = () => {
    if (stage === TutorialStage.ARRIVAL) {
      setStage(TutorialStage.DANA_INTRO);
    } else if (stage === TutorialStage.DANA_INTRO) {
      if (dialogueIndex < danaDialogue.length - 1) setDialogueIndex(prev => prev + 1);
      else setStage(TutorialStage.TRANSITION);
    }
  };

  return (
    <div className="bg-city relative w-full h-screen flex flex-col items-center justify-center overflow-hidden animate-fade-in p-4">
      <h1 className="sr-only">Arrival in Insight City</h1>
      {/* Scene visuals: night sky, floating data, and a violet station platform with a glowing edge */}
      <ArrivalBackdrop
        playerName={playerName}
        showDana={stage >= TutorialStage.DANA_INTRO}
        lit={stage === TutorialStage.TRANSITION}
      />
      <div className="z-10 text-center flex flex-col h-full w-full max-w-4xl mx-auto">
        <div className="flex-grow" />

        {stage === TutorialStage.TRANSITION && (
          <div className="px-4 mb-4">
            <CitizenCard name={playerName} profile="steady" skills={[]} />
          </div>
        )}
        {stage !== TutorialStage.TRANSITION && (
          <button
            type="button"
            onClick={skipIntro}
            className="self-end mb-2 min-h-11 px-4 rounded-lg border border-cyan/60 text-cyan font-semibold hover:bg-cyan/10 focus:outline-none focus:ring-4 focus:ring-cyan/50"
          >
            Skip intro
          </button>
        )}
        <div className={`w-full flex-shrink-0 mb-4 ${stage === TutorialStage.ARRIVAL ? 'arrival-dialogue' : 'animate-slide-in-up'}`}>
          {stage === TutorialStage.ARRIVAL && (
            <DialogueBox
              text="You step off the train and look around. Everything is... numbers. Charts. Dashboards. A friendly local notices your confusion and approaches."
              onNext={handleNext}
            />
          )}
          {stage === TutorialStage.DANA_INTRO && (
            <DialogueBox speaker="Dana" text={danaDialogue[dialogueIndex]} onNext={handleNext} />
          )}
          {stage === TutorialStage.TRANSITION && (
            <button
              onClick={() => onComplete(newModel(), 'steady')}
              className="w-full max-w-md mx-auto bg-cyan text-deep font-bold py-4 px-8 rounded-lg text-xl shadow-lg hover:bg-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 transform hover:scale-105 transition-all duration-300 ease-in-out"
            >
              Enter Insight City
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ArrivalScene;
