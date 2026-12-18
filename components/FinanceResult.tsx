import React from 'react';
import { FINANCE_BY_ID, FINANCE_SKILLS, MISCONCEPTION_TEXT, SKILL_TEXT } from '../content/finance';
import { loanConsequence, passed, skillStates, sureWrongCount, trainNext } from '../engine/finance';
import type { FinanceRecord, SkillState } from '../engine/finance';

interface FinanceResultProps {
  records: FinanceRecord[];
  onDone: () => void;
}

// Word and mark together, so state is never colour alone.
const BADGE: Record<SkillState, { mark: string; text: string; cls: string }> = {
  strong: { mark: '✓', text: 'Strong', cls: 'text-success' },
  fragile: { mark: '~', text: 'Fragile', cls: 'text-warn' },
  missed: { mark: '✗', text: 'Missed', cls: 'text-error-text' },
  none: { mark: '○', text: 'Not tried', cls: 'text-ink/70' },
};

const FinanceResult: React.FC<FinanceResultProps> = ({ records, onDone }) => {
  const results = skillStates(records, FINANCE_SKILLS.map(s => s.skill));
  const next = trainNext(results);
  const label = (skill: string) => FINANCE_SKILLS.find(s => s.skill === skill)?.label ?? skill;
  const allStrong = results.every(r => r.state === 'strong');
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
      <p className="text-ink/80 mb-4">{passed(results) ? 'Mira has what she needs.' : 'Mira needs more practice with you here. You can still move on.'}</p>

      {loanLine && <p className="mb-4 p-3 rounded-lg bg-deep/60 border border-cyan/40 font-semibold">{loanLine}</p>}

      <ul className="space-y-3 mb-4">
        {results.map(r => {
          const b = BADGE[r.state];
          const text = r.state === 'none' ? null : SKILL_TEXT[r.skill][r.state === 'strong' ? 'strong' : r.state === 'fragile' ? 'fragile' : 'missed'];
          return (
            <li key={r.skill}>
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold">{label(r.skill)}</span>
                <span className={`font-semibold whitespace-nowrap ${b.cls}`}><span aria-hidden="true">{b.mark} </span>{b.text}</span>
              </div>
              {text && <p className="text-sm text-ink/80">{text}</p>}
              {r.watch && (
                <p className="text-sm text-warn font-semibold">
                  ! Watch: you were sure about {MISCONCEPTION_TEXT[r.watch] ?? 'a wrong idea'}. That is the one to double check.
                </p>
              )}
            </li>
          );
        })}
      </ul>

      {sureWrong >= 2 && <p className="mb-3 text-sm">You often felt sure and were wrong. Pause and check the numbers before you answer.</p>}
      {allStrong && <p className="mb-3 font-semibold text-success">Mira would back your call.</p>}
      {next && <p className="mb-4 font-semibold text-cyan">Train next: {label(next)}</p>}

      <button
        type="button"
        autoFocus
        onClick={onDone}
        className="w-full min-h-11 bg-cyan text-deep font-bold py-3 px-6 rounded-lg text-lg hover:bg-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 transition-colors"
      >
        Back to the city
      </button>
    </section>
  );
};

export default FinanceResult;
