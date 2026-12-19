import React, { useState } from 'react';
import ChispaIcon from './ChispaIcon';
import RoomStage from './RoomStage';
import { BUILDER, KIND_LABEL, SALES_TABLE } from '../content/genai';
import type { BuilderConfig, ChipId } from '../content/genai';
import { assemblePrompt, scoreTier, whatChanged } from '../engine/genai';
import type { Send } from '../engine/genai';
import type { Confidence } from '../content/types';

export interface BuilderResult {
  sends: Send[];
  confidence: Confidence;
  hintsUsed: 0 | 1 | 2;
}

const CONFIDENCE: { id: Confidence; label: string }[] = [
  { id: 'guess', label: 'Just guessing' },
  { id: 'think', label: 'I think so' },
  { id: 'sure', label: 'I am sure' },
];

const MAX_SENDS = 2;

// g1: the player builds Chispa's prompt from chips. Max two Sends. The answer of the last Send goes on to the check question.
const PromptBuilder: React.FC<{ config: BuilderConfig; onDone: (r: BuilderResult) => void }> = ({ config, onDone }) => {
  const { chips: CHIPS, answers: ANSWERS } = config;
  const [confidence, setConfidence] = useState<Confidence | null>(null);
  const [hints, setHints] = useState<0 | 1 | 2>(0);
  const [on, setOn] = useState<ChipId[]>([]);
  const [sends, setSends] = useState<Send[]>([]);

  const last = sends[sends.length - 1];
  const finished = !!last && (last.tier === 'good' || sends.length >= MAX_SENDS);
  const canSend = confidence !== null && !finished;
  const revealed = sends.length > 0; // the kind of each chip is shown only after the first Send

  const toggle = (id: ChipId) => !finished && setOn(cur => (cur.includes(id) ? cur.filter(c => c !== id) : [...cur, id]));
  const send = () => canSend && setSends(s => [...s, { on, tier: scoreTier(on) }]);

  return (
    <RoomStage
      stations={['wall', 'pads']}
      padsLabel="Prompt builder"
      sign={<>
      <h2 className="font-display text-xl md:text-2xl font-bold text-lavender mb-1">{BUILDER.prompt}</h2>
      <p className="text-base text-ink/85 mb-4 max-w-prose">{config.story}</p>

      </>}
      wall={
      <div className="mb-4 overflow-x-auto">
      <table className="w-full table-fixed text-sm border-collapse">
        <caption className="text-left text-ink/70 pb-1">Sales, thousand credits. Chispa cannot see this unless you send it.</caption>
        <thead>
          <tr>{SALES_TABLE.headers.map((h, i) => <th key={i} scope="col" className={`text-left font-semibold text-lavender border-b border-violet/50 py-1 pr-1 ${i === 0 ? 'w-[30%]' : ''}`}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {SALES_TABLE.rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => j === 0
              ? <th key={j} scope="row" className="text-left font-normal py-1 pr-2 border-b border-violet/20">{c}</th>
              : <td key={j} className="py-1 pr-2 border-b border-violet/20">{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
      </div>
      }
      pads={<div className="md:col-span-2">
      {sends.length === 0 && (
        <div className="mb-4">
          <p id="g1-confidence" className="font-semibold mb-2">How sure are you that your prompt will work well?</p>
          <div role="group" aria-labelledby="g1-confidence" className="grid grid-cols-3 gap-2">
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
        </div>
      )}

      <p id="g1-chips" className="font-semibold mb-2">Pick what goes in the prompt</p>
      <div role="group" aria-labelledby="g1-chips" className="flex flex-wrap gap-2 mb-4">
        {CHIPS.map(c => {
          const pressed = on.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={pressed}
              disabled={finished}
              onClick={() => toggle(c.id)}
              className={`min-h-11 px-3 py-2 rounded-lg border-2 font-semibold text-left transition-colors focus:outline-none focus:ring-4 focus:ring-cyan/50 disabled:cursor-not-allowed ${
                pressed ? 'bg-cyan/20 border-cyan' : 'bg-deep/70 border-violet hover:border-cyan'
              }`}
            >
              <span aria-hidden="true">{pressed ? '✓ ' : '+ '}</span>{c.label}
              {revealed && <span className="block text-xs font-normal text-ink/80">{KIND_LABEL[c.kind]}</span>}
            </button>
          );
        })}
      </div>

      <p className="font-semibold mb-1">Your prompt</p>
      <div className="mb-4 p-3 rounded-lg bg-deep/70 border border-violet/60 font-mono text-sm whitespace-pre-line">
        {assemblePrompt(CHIPS, on, config.base).join('\n')}
      </div>

      {!finished && (
        <button
          type="button"
          disabled={!canSend}
          onClick={send}
          className="w-full min-h-11 bg-cyan text-deep font-bold py-3 px-6 rounded-lg text-lg hover:bg-lavender disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-cyan/50"
        >
          Send to Chispa{sends.length > 0 ? ' again' : ''} ({MAX_SENDS - sends.length} left)
        </button>
      )}
      {!confidence && sends.length === 0 && <p className="text-sm text-ink/70 mt-2">Pick how sure you are, then send.</p>}
      </div>}
      guide={<>
      {hints > 0 && (
        <ul className="mb-3 space-y-1 text-base bg-deep/60 border border-cyan/40 rounded-lg p-3" aria-label="Hints">
          {config.hints.slice(0, hints).map((h, i) => <li key={i}><span className="text-cyan font-bold">Hint {i + 1}:</span> {h}</li>)}
        </ul>
      )}

      {last && (
        <div role="status" className="mt-4 animate-fade-in">
          <div className="p-3 rounded-lg bg-deep/70 border border-cyan/50">
            <p className="flex items-center gap-2 mb-2 font-display text-cyan"><ChispaIcon size={28} /> Chispa <span className="text-xs font-sans text-ink/70">Simulated assistant</span></p>
            <p className="whitespace-pre-line">{ANSWERS[last.tier]}</p>
          </div>
          <div className="mt-3 p-3 rounded-lg bg-surface border border-violet/50">
            <p className="font-semibold text-lavender mb-1">What changed</p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              {whatChanged(CHIPS, last.on, last.tier).map((l, i) => <li key={i}>{l}</li>)}
            </ul>
          </div>
          {last.tier === 'good' && <p className="mt-3 p-3 rounded-lg font-semibold border bg-success/15 border-success/60 text-success">{config.correct}</p>}
          {!finished && <p className="mt-3 text-sm">Change the chips and send again. You have {MAX_SENDS - sends.length} send left.</p>}
        </div>
      )}
      </>}
    >
      {!finished && hints < 2 && (
        <button
          type="button"
          onClick={() => setHints(h => (h + 1) as 1 | 2)}
          className="mt-3 min-h-11 px-4 rounded-lg border border-cyan/60 text-cyan font-semibold hover:bg-cyan/10 focus:outline-none focus:ring-4 focus:ring-cyan/50"
        >
          {hints === 0 ? 'Need a hint?' : 'Another hint'}
        </button>
      )}

      {finished && confidence && (
        <button
          type="button"
          autoFocus
          onClick={() => onDone({ sends, confidence, hintsUsed: hints })}
          className="mt-4 w-full min-h-11 bg-cyan text-deep font-bold py-3 px-6 rounded-lg text-lg hover:bg-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 transition-colors"
        >
          Continue
        </button>
      )}
    </RoomStage>
  );
};

export default PromptBuilder;
