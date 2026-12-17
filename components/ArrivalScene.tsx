
import React, { useState, useEffect } from 'react';
import DialogueBox from './DialogueBox';
import DataBits from './DataBits';
import QuestionCard from './QuestionCard';
import type { QuestionResult } from './QuestionCard';
import { NpcIcon, PlayerIcon } from './Icons';
import { TUTORIAL_QUESTIONS } from '../content/tutorial';
import { newModel, placement } from '../engine/dana';
import type { PlayerModel, Profile } from '../engine/dana';
import type { Confidence } from '../content/types';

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
  const [qIndex, setQIndex] = useState(0);
  const [model, setModel] = useState<PlayerModel>(newModel);
  const [results, setResults] = useState<{ correct: boolean; confidence: Confidence }[]>([]);
  const [profile, setProfile] = useState<Profile>('steady');

  const danaDialogue = [
    `Welcome to Insight City, ${playerName}! I'm Dana. You look a bit lost.`,
    "Don't worry - everyone feels that way at first.",
    "Here, everything communicates through data. Let me show you the basics.",
    "Your first challenge: find your way around. This sign board should help.",
  ];
  
  const profileLine: Record<Profile, string> = {
    new: "You took your time, and that is the right way to start. I will go step by step with you.",
    steady: "Good work. You read the board well.",
    strong: "Sharp. You read that board like a local.",
  };
  const postQuestionDialogue = [
    `${profileLine[profile]} The city has six districts, each with its own challenges. Complete them all to earn your citizenship level.`,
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

  // Runs the three placement questions in order. Dana's model carries over between them.
  const handleQuestionDone = (r: QuestionResult) => {
    onAnswer(r.questionId, r.decision.correct);
    setModel(r.model);
    const next = [...results, { correct: r.decision.correct, confidence: r.event.confidence }];
    setResults(next);
    if (qIndex < TUTORIAL_QUESTIONS.length - 1) {
      setQIndex(qIndex + 1);
    } else {
      setProfile(placement(next));
      setStage(TutorialStage.POST_QUESTION);
    }
  };

  const renderContent = () => {
    if (stage === TutorialStage.QUESTION) {
        return <QuestionCard key={TUTORIAL_QUESTIONS[qIndex].id} question={TUTORIAL_QUESTIONS[qIndex]} model={model} onDone={handleQuestionDone} />;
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
            {stage === TutorialStage.QUESTION && (
              // Own scroll layer: the card with hints and feedback is taller than a phone screen.
              <div className="absolute inset-0 overflow-y-auto px-4 py-4 flex">
                <div className="m-auto w-full">{renderContent()}</div>
              </div>
            )}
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
