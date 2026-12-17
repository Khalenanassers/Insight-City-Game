
import React, { useState, useEffect } from 'react';
import DialogueBox from './DialogueBox';
import DataBits from './DataBits';
import TutorialQuestion from './TutorialQuestion';
import { NpcIcon, PlayerIcon } from './Icons';

interface ArrivalSceneProps {
  playerName: string;
  onComplete: () => void;
  onAnswer: (questionId: string, correct: boolean) => void;
}

enum TutorialStage {
  ARRIVAL,
  DANA_INTRO,
  QUESTION,
  POST_QUESTION,
  TRANSITION,
}

const ArrivalScene: React.FC<ArrivalSceneProps> = ({ playerName, onComplete, onAnswer }) => {
  const [stage, setStage] = useState(TutorialStage.ARRIVAL);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const danaDialogue = [
    `Welcome to Insight City, ${playerName}! I'm Dana. You look a bit lost.`,
    "Don't worry - everyone feels that way at first.",
    "Here, everything communicates through data. Let me show you the basics.",
    "Your first challenge: Get to City Hall for your citizenship assessment. This sign should help.",
  ];
  
  const postQuestionDialogue = [
    "Great! You're ready to explore. The city has six districts, each with its own challenges. Complete them all to earn your citizenship level.",
  ];

  const handleNext = () => {
    switch (stage) {
      case TutorialStage.ARRIVAL:
        setStage(TutorialStage.DANA_INTRO);
        break;
      case TutorialStage.DANA_INTRO:
        if (dialogueIndex < danaDialogue.length - 1) {
          setDialogueIndex(prev => prev + 1);
        } else {
          setStage(TutorialStage.QUESTION);
        }
        break;
      case TutorialStage.POST_QUESTION:
        setStage(TutorialStage.TRANSITION);
        break;
    }
  };

  const handleQuestionAnswered = (correct: boolean) => {
    onAnswer('tutorial_q1', correct);
    // Short delay to let user read feedback
    setTimeout(() => {
        setStage(TutorialStage.POST_QUESTION);
    }, 1500);
  }

  const renderContent = () => {
    if (stage === TutorialStage.QUESTION) {
        return <TutorialQuestion onAnswered={handleQuestionAnswered} />;
    }
    return null; // The dialogue box will handle other stages
  }

  return (
    <div className="bg-city relative w-full h-screen flex flex-col items-center justify-center overflow-hidden animate-fade-in p-4">
      <h1 className="sr-only">Arrival in Insight City</h1>
      {/* Scene Visuals: night sky, floating data, and a violet station platform with a glowing edge */}
      <DataBits dim />
      <div className="absolute w-full h-1/2 bottom-0 bg-gradient-to-b from-surface to-navy" style={{clipPath: 'polygon(0 20%, 100% 0, 100% 100%, 0% 100%)'}}></div>
      <div className="absolute w-full h-1/2 bottom-0 pointer-events-none" style={{clipPath: 'polygon(0 20%, 100% 0, 100% 100%, 0% 100%)', boxShadow: 'inset 0 3px 0 0 rgba(34, 211, 238, 0.5)'}}></div>
      <div className="z-10 text-center flex flex-col h-full w-full max-w-4xl mx-auto">
        <div className="flex-grow flex items-center justify-center">
            {stage !== TutorialStage.QUESTION && 
            <div className="flex items-end space-x-8 md:space-x-20">
                <div className="animate-slide-in-up" style={{animationDelay: '0.2s'}}>
                    <PlayerIcon className="w-24 h-24 md:w-32 md:h-32 text-lavender" />
                    <p className="font-display text-ink font-bold mt-2">{playerName}</p>
                </div>
                {stage >= TutorialStage.DANA_INTRO &&
                <div className="animate-slide-in-up" style={{animationDelay: '0.4s'}}>
                    <NpcIcon className="w-24 h-24 md:w-32 md:h-32 text-cyan" />
                    <p className="font-display text-ink font-bold mt-2">Dana</p>
                </div>}
            </div>
            }
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-4">
               {renderContent()}
            </div>
        </div>
        
        <div className="w-full flex-shrink-0 mb-4 animate-slide-in-up">
        {stage === TutorialStage.ARRIVAL &&
            <DialogueBox
                text="You step off the train and look around. Everything is... numbers. Charts. Dashboards. A friendly local notices your confusion and approaches."
                onNext={handleNext}
            />
        }
        {stage === TutorialStage.DANA_INTRO &&
             <DialogueBox
                speaker="Dana"
                text={danaDialogue[dialogueIndex]}
                onNext={handleNext}
            />
        }
        {stage === TutorialStage.POST_QUESTION &&
             <DialogueBox
                speaker="Dana"
                text={postQuestionDialogue[0]}
                onNext={handleNext}
            />
        }
        {stage === TutorialStage.TRANSITION &&
             <button
                onClick={onComplete}
                className="w-full max-w-md mx-auto bg-cyan text-deep font-bold py-4 px-8 rounded-lg text-xl shadow-lg hover:bg-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 transform hover:scale-105 transition-all duration-300 ease-in-out"
            >
                Enter Insight City
            </button>
        }
        </div>
      </div>
    </div>
  );
};

export default ArrivalScene;
