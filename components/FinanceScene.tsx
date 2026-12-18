import React, { useState } from 'react';
import DialogueBox from './DialogueBox';
import DataBits from './DataBits';
import QuestionCard from './QuestionCard';
import type { QuestionResult } from './QuestionCard';
import FinanceResult from './FinanceResult';
import { NpcIcon } from './Icons';
import { FINANCE_BY_ID, MIRA_INTRO } from '../content/finance';
import { nextQuestionId } from '../engine/finance';
import type { FinanceRecord } from '../engine/finance';
import type { PlayerModel } from '../engine/dana';

interface FinanceSceneProps {
  model: PlayerModel;
  onAnswer: (questionId: string, correct: boolean) => void;
  onComplete: (records: FinanceRecord[], model: PlayerModel) => void;
}

// Mira's story: intro, five skills with variants after a miss, then the result card.
const FinanceScene: React.FC<FinanceSceneProps> = ({ model: startModel, onAnswer, onComplete }) => {
  const [intro, setIntro] = useState(true);
  const [questionId, setQuestionId] = useState<string | null>('fin_q1');
  const [model, setModel] = useState(startModel);
  const [records, setRecords] = useState<FinanceRecord[]>([]);

  const handleDone = (r: QuestionResult) => {
    const q = FINANCE_BY_ID[r.questionId];
    const option = q.options.find(o => o.id === r.event.optionId);
    const record: FinanceRecord = {
      questionId: q.id,
      skill: q.skill,
      correct: r.decision.correct,
      confidence: r.event.confidence,
      hintsUsed: r.event.hintsUsed,
      misconception: r.decision.correct ? undefined : option?.misconception,
      variant: !!q.variantOf,
      decision: option?.meta,
    };
    onAnswer(q.id, r.decision.correct);
    setModel(r.model);
    setRecords(prev => [...prev, record]);
    setQuestionId(nextQuestionId(q.id, r.decision.correct));
  };

  const question = questionId ? FINANCE_BY_ID[questionId] : null;

  return (
    <div className="bg-city relative w-full h-screen overflow-hidden animate-fade-in">
      <h1 className="sr-only">Financial District</h1>
      {intro && <DataBits dim />}
      {intro && (
        <div className="relative z-10 flex flex-col h-full max-w-4xl mx-auto p-4">
          <div className="flex-grow flex items-center justify-center">
            <div className="text-center">
              <NpcIcon className="w-24 h-24 md:w-32 md:h-32 text-cyan mx-auto" />
              <p className="font-display text-ink font-bold mt-2">Mira</p>
            </div>
          </div>
          <div className="mb-4">
            <DialogueBox speaker="Mira" text={MIRA_INTRO} onNext={() => setIntro(false)} />
          </div>
        </div>
      )}
      {!intro && (
        // Own scroll layer: charts, tables and the loan panel are taller than a phone screen.
        <div className="absolute inset-0 z-10 overflow-y-auto px-4 py-4 flex">
          <div className="m-auto w-full">
            {question ? (
              <QuestionCard key={question.id} question={question} model={model} onDone={handleDone} />
            ) : (
              <FinanceResult records={records} onDone={() => onComplete(records, model)} />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FinanceScene;
