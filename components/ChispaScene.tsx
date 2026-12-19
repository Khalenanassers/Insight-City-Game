import React, { useState } from 'react';
import DialogueBox from './DialogueBox';
import FinanceBackdrop from './FinanceBackdrop';
import PromptBuilder from './PromptBuilder';
import type { BuilderResult } from './PromptBuilder';
import QuestionCard from './QuestionCard';
import type { QuestionResult } from './QuestionCard';
import { CHIPS, CHISPA_INTRO, G1, G2_QUESTIONS, G3_QUESTION } from '../content/genai';
import type { Question } from '../content/types';
import { g2IdFor, promptRecords } from '../engine/genai';
import type { FinanceRecord } from '../engine/finance';
import type { PlayerModel } from '../engine/dana';

interface ChispaSceneProps {
  model: PlayerModel;
  onAnswer: (questionId: string, correct: boolean) => void;
  onFinish: (records: FinanceRecord[], model: PlayerModel) => void;
}

type Phase = 'dana' | 'chispa' | 'g1' | 'g2' | 'g3';

const toRecord = (q: Question, r: QuestionResult): FinanceRecord => ({
  questionId: q.id,
  skill: q.skill,
  correct: r.decision.correct,
  confidence: r.event.confidence ?? 'think',
  hintsUsed: r.event.hintsUsed,
  misconception: r.decision.correct ? undefined : q.options.find(o => o.id === r.event.optionId)?.misconception,
  variant: !!q.variantOf,
});

// Mira's assistant: Dana introduces Chispa, then build the prompt (g1), check the answer you earned (g2), start a project (g3).
const ChispaScene: React.FC<ChispaSceneProps> = ({ model: startModel, onAnswer, onFinish }) => {
  const [phase, setPhase] = useState<Phase>('dana');
  const [model, setModel] = useState(startModel);
  const [records, setRecords] = useState<FinanceRecord[]>([]);
  const [g2, setG2] = useState<Question>(G2_QUESTIONS.good);

  const handleG1 = (r: BuilderResult) => {
    const recs = promptRecords(CHIPS, r.sends, r.confidence, r.hintsUsed);
    const lastTier = r.sends[r.sends.length - 1].tier;
    onAnswer('g1', lastTier === 'good');
    setRecords(prev => [...prev, ...recs]);
    setG2(G2_QUESTIONS[lastTier]);
    setPhase('g2');
  };

  const handleQuestion = (q: Question, next: Phase | null) => (r: QuestionResult) => {
    onAnswer(q.id, r.decision.correct);
    setModel(r.model);
    const all = [...records, toRecord(q, r)];
    setRecords(all);
    if (next) setPhase(next);
    else onFinish(all, r.model);
  };

  const talking = phase === 'dana' || phase === 'chispa';

  return (
    <div className="bg-city relative w-full h-screen overflow-hidden animate-fade-in">
      <h1 className="sr-only">Mira's assistant, Chispa</h1>
      {talking ? <FinanceBackdrop chispa /> : null /* question rooms draw their own walls and floor */}
      {talking ? (
        <div className="relative z-10 flex flex-col h-full max-w-4xl mx-auto p-4">
          <div className="flex-grow" />
          <div className="mb-4">
            {phase === 'dana'
              ? <DialogueBox key="dana" speaker="Dana" text={CHISPA_INTRO.dana} onNext={() => setPhase('chispa')} />
              : <DialogueBox key="chispa" speaker="Chispa" text={CHISPA_INTRO.chispa} onNext={() => setPhase('g1')} />}
          </div>
        </div>
      ) : (
        <div data-scroll-layer className="absolute inset-0 z-10 overflow-y-auto overflow-x-hidden px-4 pt-16 pb-4 flex">
          <div className="m-auto w-full min-w-0">
            {phase === 'g1' && <PromptBuilder config={G1} onDone={handleG1} />}
            {phase === 'g2' && <QuestionCard key={g2.id} question={g2} model={model} onDone={handleQuestion(g2, 'g3')} />}
            {phase === 'g3' && <QuestionCard key="g3" question={G3_QUESTION} model={model} onDone={handleQuestion(G3_QUESTION, null)} />}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChispaScene;
