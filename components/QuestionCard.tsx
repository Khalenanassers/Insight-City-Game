import React, { useMemo, useState } from 'react';
import ChartView, { BAR, BAR_DIM, ERROR, SUCCESS, chartSummary } from './ChartView';
import LoanPanel from './LoanPanel';
import ChispaIcon from './ChispaIcon';
import RoomStage from './RoomStage';
import AnswerPad from './AnswerPad';
import DanaBeacon from './DanaBeacon';
import { padState, stationsFor } from '../engine/room';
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
  askConfidence?: boolean; // default true. The tutorial turns "How sure are you?" off.
  layout?: 'card' | 'room'; // default card. Room draws the question as a small room (components/RoomStage.tsx).
  onDone: (result: QuestionResult) => void;
}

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

const QuestionCard: React.FC<QuestionCardProps> = ({ question, model, askConfidence = true, layout = 'card', onDone }) => {
  const [confidence, setConfidence] = useState<Confidence | null>(null);
  const [hints, setHints] = useState<0 | 1 | 2>(0);
  const [probe, setProbe] = useState<string | null>(null); // bar the player tapped to read its value
  const [picked, setPicked] = useState<OptionId | null>(null);
  const [selected, setSelected] = useState<OptionId | null>(null); // loan questions: chosen, not yet confirmed
  const [fullAxis, setFullAxis] = useState(false); // truncated-axis charts: redraw from 0 after answering
  const [outcome, setOutcome] = useState<{ decision: Decision; model: PlayerModel; event: AnswerEvent } | null>(null);

  // Option order is shuffled once per question. Letters follow the shown order, ids stay the data's.
  const shown = useMemo(() => shuffle(question.options), [question.id]);

  const answered = picked !== null;
  const ready = !askConfidence || confidence !== null;
  const canAnswer = ready && !answered;

  const isLoan = !!question.loan;

  // Loan questions: clicking an option previews it, "Confirm decision" grades it. Others grade on click.
  const handlePick = (optionId: OptionId) => {
    if (!canAnswer) return;
    if (isLoan) setSelected(optionId);
    else handleAnswer(optionId);
  };

  const handleAnswer = (optionId: OptionId) => {
    if (!canAnswer) return;
    const event: AnswerEvent = { optionId, confidence: confidence ?? undefined, hintsUsed: hints };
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
    if (!correctText) return BAR;
    if (name === correctText) return SUCCESS;
    if (name === pickedText) return ERROR;
    return BAR_DIM;
  };

  const optionClass = (id: OptionId) => {
    if (!answered) {
      if (id === selected) return 'bg-deep border-cyan';
      return ready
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
  const canProbe = chart?.type === 'bar' && chart.yStart === undefined;
  const selectedMeta = selected ? question.options.find(o => o.id === selected)?.meta : undefined;

  const decision = outcome?.decision;
  const sureWrong = decision && !decision.correct && outcome?.event.confidence === 'sure';

  // Pieces shared by both layouts. Grading stays in handleAnswer.
  const titleEl = (
    <>
      <h2 className="font-display text-xl md:text-2xl font-bold text-lavender mb-1">{question.prompt}</h2>
      <p className="text-base text-ink/85 mb-4 max-w-prose">{question.story}</p>
    </>
  );

  const quoteEl = question.quote && (
    <div className="mb-4 p-3 rounded-lg bg-deep/70 border border-cyan/50">
      <p className="flex items-center gap-2 mb-2 font-display text-cyan"><ChispaIcon size={28} /> {question.quote.speaker} <span className="text-xs font-sans text-ink/70">Simulated assistant</span></p>
      <p className="whitespace-pre-line">{question.quote.text}</p>
    </div>
  );

  const chartEl = chart && (
    <div className="w-full h-60 mb-3" role="img" aria-label={chartSummary(chart, fullAxis)}>
      <ChartView chart={chart} fullAxis={fullAxis} barColor={barColor} onBarClick={canProbe ? setProbe : undefined} />
    </div>
  );

  const axisBtnEl = answered && chart?.type === 'bar' && chart.yStart !== undefined && (
    <button
      type="button"
      aria-pressed={fullAxis}
      onClick={() => setFullAxis(v => !v)}
      className="mb-3 min-h-11 px-4 rounded-lg border border-cyan/60 text-cyan font-semibold hover:bg-cyan/10 focus:outline-none focus:ring-4 focus:ring-cyan/50"
    >
      {fullAxis ? `Show the axis as printed (starts at ${chart.yStart})` : 'Show full axis (starts at 0)'}
    </button>
  );

  const tableEl = question.table && (
    <div className="mb-3 overflow-x-auto">
    <table className={`w-full text-sm border-collapse ${question.table.headers.length > 3 ? 'table-fixed' : ''}`}>
      <thead>
        <tr>{question.table.headers.map((h, i) => <th key={i} scope="col" className={`text-left font-semibold text-lavender border-b border-violet/50 py-1 pr-1 ${i === 0 && question.table!.headers.length > 3 ? 'w-[30%]' : ''}`}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {question.table.rows.map((r, i) => (
          <tr key={i}>{r.map((c, j) => j === 0
            ? <th key={j} scope="row" className="text-left font-normal py-1 pr-2 border-b border-violet/20">{c}</th>
            : <td key={j} className="py-1 pr-2 border-b border-violet/20">{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
    </div>
  );

  const probeEl = canProbe && chart && (
    <p aria-live="polite" className="mb-3 text-sm text-ink/80 min-h-5">
      {probe
        ? <>You tapped <span className="font-semibold text-cyan">{probe}</span>: {chart.type === 'bar' ? chart.data.find(d => d.name === probe)?.value : ''} {chart.unit}</>
        : 'Tap a bar to read its exact value.'}
    </p>
  );

  // Hints: two steps, never after answering. Using one makes the answer count as "fragile".
  const hintsEl = hints > 0 && (
    <ul className="mb-3 space-y-1 text-base bg-deep/60 border border-cyan/40 rounded-lg p-3" aria-label="Hints">
      {question.hints.slice(0, hints).map((h, i) => (
        <li key={i}><span className="text-cyan font-bold">Hint {i + 1}:</span> {h}</li>
      ))}
    </ul>
  );

  const confidenceEl = !answered && askConfidence && (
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
  );

  const optionsEl = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3" role="group" aria-label="Answers">
      {shown.map((option, i) => (
        <button
          key={option.id}
          type="button"
          onClick={() => handlePick(option.id)}
          disabled={!canAnswer}
          aria-disabled={!canAnswer}
          className={`w-full min-h-11 p-4 rounded-lg border-2 text-ink font-semibold text-left transition-colors duration-300 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-cyan/50 ${optionClass(option.id)}`}
        >
          <span className="font-bold mr-2 text-cyan">{LETTERS[i]})</span> {option.text}
          {mark(option.id)}
        </button>
      ))}
    </div>
  );

  const padsEl = (
    <div className="room-pads-grid" role="group" aria-label="Answers" style={{ display: 'contents' }}>
      {shown.map((option, i) => (
        <AnswerPad
          key={option.id}
          letter={LETTERS[i]}
          text={option.text}
          state={padState(option.id, { answered, picked, selected, correct: question.correct })}
          disabled={!canAnswer}
          onPick={() => handlePick(option.id)}
        />
      ))}
    </div>
  );

  const loanEl = isLoan && !answered && selectedMeta && (
    <div className="mt-4">
      <LoanPanel key={selected} shop={selectedMeta.shop === 'none' ? null : question.loan![selectedMeta.shop]} amount={selectedMeta.amount} />
      <button
        type="button"
        disabled={!ready}
        onClick={() => selected && handleAnswer(selected)}
        className="w-full min-h-11 bg-cyan text-deep font-bold py-3 px-6 rounded-lg text-lg hover:bg-lavender disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-cyan/50"
      >
        Confirm decision
      </button>
    </div>
  );

  const hintBtnEl = !answered && hints < 2 && (
    <button
      type="button"
      onClick={() => setHints(h => (h + 1) as 1 | 2)}
      className="mt-3 min-h-11 px-4 rounded-lg border border-cyan/60 text-cyan font-semibold hover:bg-cyan/10 focus:outline-none focus:ring-4 focus:ring-cyan/50"
    >
      {hints === 0 ? 'Need a hint?' : 'Another hint'}
    </button>
  );

  const decisionEl = decision && (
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
  );

  const repliesEl = picked && question.replies?.[picked] && (
    <div className="mt-3 p-3 rounded-lg bg-deep/70 border border-cyan/50 animate-fade-in">
      <p className="flex items-center gap-2 mb-2 font-display text-cyan"><ChispaIcon size={28} /> Chispa replies <span className="text-xs font-sans text-ink/70">Simulated assistant</span></p>
      <p>{question.replies[picked]}</p>
    </div>
  );

  const continueEl = outcome && (
    <button
      type="button"
      autoFocus
      onClick={() => onDone({ questionId: question.id, event: outcome.event, decision: outcome.decision, model: outcome.model })}
      className="mt-4 w-full min-h-11 bg-cyan text-deep font-bold py-3 px-6 rounded-lg text-lg hover:bg-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 transition-colors"
    >
      Continue
    </button>
  );

  if (layout === 'room') {
    // Dana speaks from the floor: hints before answering, the explanation after.
    const danaSays = (!answered && hintsEl) || decisionEl;
    return (
      <RoomStage
        stations={stationsFor(question)}
        enlargeable={!!chart}
        sign={titleEl}
        wall={<>{quoteEl}{chartEl}{axisBtnEl}{tableEl}{probeEl}</>}
        desk={loanEl || <p className="text-ink/80">Pick an option to preview what it would cost.</p>}
        pads={<>{!answered && askConfidence && <div className="md:col-span-2">{confidenceEl}</div>}{padsEl}</>}
        guide={<>
          {danaSays && (
            <div className="flex items-start gap-3">
              <DanaBeacon speaking />
              <div className="flex-1 min-w-0">{danaSays}</div>
            </div>
          )}
          {repliesEl}
        </>}
      >
        {hintBtnEl}
        {continueEl}
      </RoomStage>
    );
  }

  return (
    <div className="bg-surface/95 border border-violet/30 p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-2xl mx-auto animate-fade-in text-ink text-left">
      {titleEl}
      {quoteEl}
      {chartEl}
      {axisBtnEl}
      {tableEl}
      {probeEl}
      {hintsEl}
      {confidenceEl}
      {optionsEl}
      {loanEl}
      {hintBtnEl}
      {decisionEl}
      {repliesEl}
      {continueEl}
    </div>
  );
};

export default QuestionCard;
