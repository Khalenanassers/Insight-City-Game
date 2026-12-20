import React from 'react';
import { FEEDBACK_URL } from '../data/links';
import { FINANCE_BY_ID, FINANCE_SKILLS, MISCONCEPTION_TEXT, SKILL_TEXT } from '../content/finance';
import { AI_SKILLS, AI_SKILL_TEXT, ALL_STRONG_AI, GM_TEXT, VERIFY_EXTRA } from '../content/genai';
import { loanConsequence, passed, skillStates, sureWrongCount, trainNext } from '../engine/finance';
import type { FinanceRecord, SkillResult, SkillState } from '../engine/finance';

interface FinanceResultProps {
  records: FinanceRecord[];
  onDone: () => void;
  onPractice?: () => void; // the risks variant of the prompt task
}

// Word and mark together, so state is never colour alone.
const BADGE: Record<SkillState, { mark: string; text: string; cls: string }> = {
  strong: { mark: '✓', text: 'Strong', cls: 'text-success' },
  fragile: { mark: '~', text: 'Fragile', cls: 'text-warn' },
  missed: { mark: '✗', text: 'Missed', cls: 'text-error-text' },
  none: { mark: '○', text: 'Not tried', cls: 'text-ink/70' },
};

interface RowProps {
  r: SkillResult;
  text: { strong: string; fragile: string; missed: string };
  label: string;
  watchText: (id: string) => string;
  extra?: string;
}

const Row: React.FC<RowProps> = ({ r, text, label, watchText, extra }) => {
  const b = BADGE[r.state];
  const line = r.state === 'none' ? null : text[r.state];
  return (
    <li>
      <div className="flex items-center justify-between gap-3">
        <span className="font-semibold">{label}</span>
        <span className={`font-semibold whitespace-nowrap ${b.cls}`}><span aria-hidden="true">{b.mark} </span>{b.text}</span>
      </div>
      {line && <p className="text-base text-ink/85">{line}</p>}
      {r.watch && <p className="text-sm text-warn font-semibold">! Watch: you were sure {watchText(r.watch)}. That is the one to look at twice, and that is all right.</p>}
      {extra && <p className="text-base text-ink/85">{extra}</p>}
    </li>
  );
};

const FinanceResult: React.FC<FinanceResultProps> = ({ records, onDone, onPractice }) => {
  const results = skillStates(records, FINANCE_SKILLS.map(s => s.skill));
  const aiResults = skillStates(records, AI_SKILLS.map(s => s.skill));
  const next = trainNext([...results, ...aiResults]); // one Train next for the whole card
  const label = (skill: string) => [...FINANCE_SKILLS, ...AI_SKILLS].find(s => s.skill === skill)?.label ?? skill;
  const allStrong = results.every(r => r.state === 'strong');
  const canPractice = !!onPractice && aiResults.find(r => r.skill === 'prompt_well')?.state !== 'strong' && !records.some(r => r.questionId === 'g1b');
  const aiAllStrong = aiResults.every(r => r.state === 'strong');
  // Finance beliefs are noun phrases ("sure about ..."), AI beliefs are clauses ("sure that ...").
  const watchText = (id: string) => MISCONCEPTION_TEXT[id] ? `about ${MISCONCEPTION_TEXT[id]}` : GM_TEXT[id] ? `that ${GM_TEXT[id]}` : 'about a wrong idea';
  const sureWrong = sureWrongCount(records);

  // The last loan decision the player confirmed, with what it costs.
  const loanRec = [...records].reverse().find(r => r.decision);
  let loanLine: string | null = null;
  if (loanRec?.decision) {
    const q = FINANCE_BY_ID[loanRec.questionId];
    const { shop, amount } = loanRec.decision;
    if (shop === 'none') loanLine = 'Your call: back neither shop.';
    else if (q.loan?.[shop]) {
      const s = q.loan[shop];
      const c = loanConsequence(amount, s.usual, s.latest);
      const verdict = c.verdict === 'over' ? 'Over the rule.' : c.verdict === 'limit' ? 'At the limit.' : 'Within the rule.';
      loanLine = `Your loan: ${s.name}, ${amount}. Payment ${Number.isInteger(c.payment) ? c.payment : c.payment.toFixed(1)} a month, ${(c.shareUsual * 100).toFixed(1)}% of usual sales. ${verdict}`;
    }
  }

  return (
    <section aria-label="Financial District result" className="bg-surface/95 border border-violet/30 p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-2xl mx-auto animate-fade-in text-ink text-left">
      <h2 className="font-display text-2xl font-bold text-lavender mb-1">Financial District result</h2>
      <p className="text-ink/80 mb-4">{passed(results) ? 'Mira has what she needs.' : 'Mira could use a little more practice with you here. You can still move on.'}</p>

      {loanLine && <p className="mb-4 p-3 rounded-lg bg-deep/60 border border-cyan/40 font-semibold">{loanLine}</p>}

      <ul className="space-y-3 mb-4">
        {results.map(r => <Row key={r.skill} r={r} text={SKILL_TEXT[r.skill]} label={label(r.skill)} watchText={watchText} />)}
      </ul>

      {aiResults.some(r => r.state !== 'none') && (
        <>
          <h3 className="font-display text-lg font-bold text-lavender mb-2">AI skill</h3>
          <ul className="space-y-3 mb-4">
            {aiResults.map(r => <Row key={r.skill} r={r} text={AI_SKILL_TEXT[r.skill]} label={label(r.skill)} watchText={watchText} extra={r.skill === 'verify_output' && (r.watch || r.state === 'missed') ? VERIFY_EXTRA : undefined} />)}
          </ul>
          {aiAllStrong && <p className="mb-3 font-semibold text-success">{ALL_STRONG_AI}</p>}
        </>
      )}

      {sureWrong >= 2 && <p className="mb-3 text-sm">You often felt sure and were wrong, which happens to everyone. Pausing to check the numbers will help.</p>}
      {allStrong && <p className="mb-3 font-semibold text-success">Mira would back your call.</p>}
      {next && <p className="mb-4 font-semibold text-cyan">Train next: {label(next)}</p>}

      {canPractice && (
        <button
          type="button"
          onClick={onPractice}
          className="w-full min-h-11 mb-3 border-2 border-cyan text-cyan font-bold py-3 px-6 rounded-lg text-lg hover:bg-cyan/10 focus:outline-none focus:ring-4 focus:ring-cyan/50"
        >
          Practice prompting with Chispa
        </button>
      )}

      <button
        type="button"
        autoFocus
        onClick={onDone}
        className="w-full min-h-11 bg-cyan text-deep font-bold py-3 px-6 rounded-lg text-lg hover:bg-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 transition-colors"
      >
        Back to the city
      </button>
      <a
        href={FEEDBACK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center mt-3 min-h-11 py-2 text-cyan underline underline-offset-4 hover:text-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 rounded"
      >
        Tell us what you think (opens GitHub, new tab)
      </a>
    </section>
  );
};

export default FinanceResult;
