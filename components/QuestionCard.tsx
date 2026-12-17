import React, { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { Confidence, OptionId, Question } from '../content/types';
import { decide } from '../engine/dana';
import type { AnswerEvent, Decision, PlayerModel } from '../engine/dana';

export interface QuestionResult {
  questionId: string;
  event: AnswerEvent;
  decision: Decision;
  model: PlayerModel;
}

interface QuestionCardProps {
  question: Question;
  model: PlayerModel;
  onDone: (result: QuestionResult) => void;
}

// Palette from docs/art-direction.md
const BAR = '#8B5CF6';
const BAR_DIM = '#4B3F9E';
const SUCCESS = '#34D399';
const ERROR = '#FB7185';

const CONFIDENCE: { id: Confidence; label: string }[] = [
  { id: 'guess', label: 'Just guessing' },
  { id: 'think', label: 'I think so' },
  { id: 'sure', label: 'I am sure' },
];

const LETTERS: OptionId[] = ['A', 'B', 'C', 'D'];

const shuffle = <T,>(items: T[]): T[] => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const QuestionCard: React.FC<QuestionCardProps> = ({ question, model, onDone }) => {
  const [confidence, setConfidence] = useState<Confidence | null>(null);
  const [hints, setHints] = useState<0 | 1 | 2>(0);
  const [probe, setProbe] = useState<string | null>(null); // bar the player tapped to read its value
  const [picked, setPicked] = useState<OptionId | null>(null);
  const [outcome, setOutcome] = useState<{ decision: Decision; model: PlayerModel; event: AnswerEvent } | null>(null);

  // Option order is shuffled once per question. Letters follow the shown order, ids stay the data's.
  const shown = useMemo(() => shuffle(question.options), [question.id]);

  const answered = picked !== null;
  const canAnswer = confidence !== null && !answered;

  const handleAnswer = (optionId: OptionId) => {
    if (!canAnswer || !confidence) return;
    const event: AnswerEvent = { optionId, confidence, hintsUsed: hints };
    const result = decide(model, event, question);
    setPicked(optionId);
    setOutcome({ ...result, event });
  };

  const textOf = (id: OptionId) => question.options.find(o => o.id === id)?.text;
  const correctText = textOf(question.correct);
  const pickedText = picked ? textOf(picked) : undefined;

  // Bars stay one neutral colour until the player answers, so the chart does not give the answer away.
  const barColor = (name: string) => {
    if (!answered) return BAR;
    if (name === correctText) return SUCCESS;
    if (name === pickedText) return ERROR;
    return BAR_DIM;
  };

  const optionClass = (id: OptionId) => {
    if (!answered) {
      return confidence
        ? 'bg-deep/70 border-violet hover:border-cyan hover:bg-deep'
        : 'bg-deep/40 border-violet opacity-60';
    }
    if (id === question.correct) return 'bg-success/20 border-success';
    if (id === picked) return 'bg-error/20 border-error';
    return 'bg-deep/40 border-violet/20 opacity-60';
  };

  // Not colour alone: a mark is added after answering.
  const mark = (id: OptionId) => {
    if (!answered) return null;
    if (id === question.correct) return <span className="ml-2 text-success" aria-label="correct">✓</span>;
    if (id === picked) return <span className="ml-2 text-error" aria-label="your answer, not correct">✗</span>;
    return null;
  };

  const chart = question.chart;
  const chartSummary = chart
    ? `Bar chart of values in ${chart.unit}: ${chart.data.map(d => `${d.name} ${d.value}`).join(', ')}.`
    : undefined;

  const decision = outcome?.decision;
  const sureWrong = decision && !decision.correct && outcome?.event.confidence === 'sure';

  return (
    <div className="bg-surface/95 border border-violet/30 p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-2xl mx-auto animate-fade-in text-ink text-left">
      <h2 className="font-display text-xl md:text-2xl font-bold text-lavender mb-1">{question.prompt}</h2>
      <p className="text-sm text-ink/70 mb-4">{question.story}</p>

      {chart && (
        <div className="w-full h-60 mb-4" role="img" aria-label={chartSummary}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart.data} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="name"
                width={100}
                tick={{ fill: '#E8ECFF', fontSize: 14 }}
                axisLine={{ stroke: '#8B5CF6', strokeOpacity: 0.5 }}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: 'rgba(139, 92, 246, 0.15)' }}
                contentStyle={{ backgroundColor: '#0B1030', color: '#E8ECFF', border: '1px solid #8B5CF6', borderRadius: '8px' }}
                itemStyle={{ color: '#E8ECFF' }}
                labelStyle={{ color: '#C4B5FD' }}
                formatter={(value) => [`${value} ${chart.unit}`, 'Distance']}
              />
              <Bar dataKey="value" barSize={30} radius={[0, 4, 4, 0]} cursor="pointer" onClick={(d) => { const n = (d as unknown as { name?: string }).name; if (n) setProbe(n); }}>
                {chart.data.map((d, i) => (
                  <Cell key={i} fill={barColor(d.name)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {chart && (
        <p aria-live="polite" className="mb-3 text-sm text-ink/80 min-h-5">
          {probe
            ? <>You tapped <span className="font-semibold text-cyan">{probe}</span>: {chart.data.find(d => d.name === probe)?.value} {chart.unit}</>
            : 'Tap a bar to read its exact value.'}
        </p>
      )}

      {/* Hints: two steps, never after answering. Using one makes the answer count as "fragile". */}
      {hints > 0 && (
        <ul className="mb-3 space-y-1 text-sm bg-deep/60 border border-cyan/40 rounded-lg p-3" aria-label="Hints">
          {question.hints.slice(0, hints).map((h, i) => (
            <li key={i}><span className="text-cyan font-bold">Hint {i + 1}:</span> {h}</li>
          ))}
        </ul>
      )}

      {!answered && (
        <div className="mb-4">
          <p id="confidence-label" className="font-semibold mb-2">How sure are you?</p>
          <div role="group" aria-labelledby="confidence-label" className="grid grid-cols-3 gap-2">
            {CONFIDENCE.map(c => (
              <button
                key={c.id}
                type="button"
                aria-pressed={confidence === c.id}
                onClick={() => setConfidence(c.id)}
                className={`min-h-11 px-2 py-2 rounded-lg border-2 text-sm md:text-base font-semibold transition-colors focus:outline-none focus:ring-4 focus:ring-cyan/50 ${
                  confidence === c.id ? 'bg-cyan text-deep border-cyan' : 'bg-deep/70 border-violet hover:border-cyan'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          {!confidence && <p className="text-sm text-ink/70 mt-2">Pick how sure you are, then choose an answer.</p>}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3" role="group" aria-label="Answers">
        {shown.map((option, i) => (
          <button
            key={option.id}
            type="button"
            onClick={() => handleAnswer(option.id)}
            disabled={!canAnswer}
            aria-disabled={!canAnswer}
            className={`w-full min-h-11 p-4 rounded-lg border-2 text-ink font-semibold text-left transition-colors duration-300 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-cyan/50 ${optionClass(option.id)}`}
          >
            <span className="font-bold mr-2 text-cyan">{LETTERS[i]})</span> {option.text}
            {mark(option.id)}
          </button>
        ))}
      </div>

      {!answered && hints < 2 && (
        <button
          type="button"
          onClick={() => setHints(h => (h + 1) as 1 | 2)}
          className="mt-3 min-h-11 px-4 rounded-lg border border-cyan/60 text-cyan font-semibold hover:bg-cyan/10 focus:outline-none focus:ring-4 focus:ring-cyan/50"
        >
          {hints === 0 ? 'Need a hint?' : 'Another hint'}
        </button>
      )}

      {decision && (
        <div
          role="status"
          className={`mt-4 p-3 rounded-lg font-semibold border animate-fade-in ${
            decision.correct ? 'bg-success/15 border-success/60 text-success' : 'bg-error/15 border-error/60 text-error-text'
          }`}
        >
          <p>{decision.line}</p>
          {decision.fragile && <p className="mt-1 text-sm font-normal text-ink/80">Right, but not a sure one. Dana will check this skill again later.</p>}
          {sureWrong && <p className="mt-1 text-sm font-normal text-ink/80">You were sure, so this is the idea to watch.</p>}
        </div>
      )}

      {outcome && (
        <button
          type="button"
          autoFocus
          onClick={() => onDone({ questionId: question.id, event: outcome.event, decision: outcome.decision, model: outcome.model })}
          className="mt-4 w-full min-h-11 bg-cyan text-deep font-bold py-3 px-6 rounded-lg text-lg hover:bg-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 transition-colors"
        >
          Continue
        </button>
      )}
    </div>
  );
};

export default QuestionCard;
