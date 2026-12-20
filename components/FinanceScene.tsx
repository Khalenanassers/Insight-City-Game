import React, { useEffect, useState } from 'react';
import DialogueBox from './DialogueBox';
import FinanceBackdrop from './FinanceBackdrop';
import AuroraBackdrop from './AuroraBackdrop';
import QuestionCard from './QuestionCard';
import type { QuestionResult } from './QuestionCard';
import FinanceResult from './FinanceResult';
import ChispaScene from './ChispaScene';
import PromptBuilder from './PromptBuilder';
import { G1B } from '../content/genai';
import { promptRecords } from '../engine/genai';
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
  const [practice, setPractice] = useState(false); // g1b, from the result card
  const [ai, setAi] = useState<'todo' | 'now' | 'done'>('todo'); // Chispa's mini challenge runs after the last Finance question

  // Warm the chart chunk while Mira introduces herself, so the first question does not wait for it.
  useEffect(() => { void import('./ChartView'); }, []);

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
    const next = nextQuestionId(q.id, r.decision.correct);
    setQuestionId(next);
    if (next === null && ai === 'todo') setAi('now');
  };

  const question = questionId ? FINANCE_BY_ID[questionId] : null;

  if (practice) {
    return (
      <div className="bg-city relative w-full h-screen overflow-hidden animate-fade-in">
        <h1 className="sr-only">Practice prompting with Chispa</h1>
        <div data-scroll-layer className="absolute inset-0 z-10 overflow-y-auto overflow-x-hidden px-4 pt-16 pb-4 flex">
          <div className="m-auto w-full min-w-0">
            <PromptBuilder
              key="g1b"
              config={G1B}
              onDone={r => {
                onAnswer('g1b', r.sends[r.sends.length - 1].tier === 'good');
                setRecords(prev => [...prev, ...promptRecords(G1B.chips, r.sends, r.confidence, r.hintsUsed, 'g1b')]);
                setPractice(false);
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (ai === 'now') {
    return (
      <ChispaScene
        model={model}
        onAnswer={onAnswer}
        onFinish={(aiRecords, m) => { setRecords(prev => [...prev, ...aiRecords]); setModel(m); setAi('done'); }}
      />
    );
  }

  return (
    <div className="bg-city relative w-full h-screen overflow-hidden animate-fade-in">
      <h1 className="sr-only">Financial District</h1>
      {intro ? <FinanceBackdrop /> : question ? null : <AuroraBackdrop />}
      {intro && (
        <div className="relative z-10 flex flex-col h-full max-w-4xl mx-auto p-4">
          <div className="flex-grow" />
          <div className="mb-4">
            <DialogueBox speaker="Mira" text={MIRA_INTRO} onNext={() => setIntro(false)} />
          </div>
        </div>
      )}
      {!intro && (
        // Own scroll layer: charts, tables and the loan panel are taller than a phone screen.
        <div data-scroll-layer className="absolute inset-0 z-10 overflow-y-auto overflow-x-hidden px-4 pt-16 pb-4 flex">
          <div className="m-auto w-full">
            {question ? (
              <QuestionCard key={question.id} question={question} model={model} onDone={handleDone} />
            ) : (
              <FinanceResult records={records} onDone={() => onComplete(records, model)} onPractice={() => setPractice(true)} />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FinanceScene;
