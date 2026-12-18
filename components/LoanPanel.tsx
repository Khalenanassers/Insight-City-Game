import React, { useState } from 'react';
import type { LoanShop } from '../content/types';
import { loanConsequence } from '../engine/finance';

interface LoanPanelProps {
  shop: LoanShop | null; // null: the "back neither" option
  amount: number; // the option's amount, where the slider starts
}

const pct = (x: number) => `${(x * 100).toFixed(1)}%`;
const n = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(1));

// Preview only. Dragging shows what a different amount would cost. The graded answer is the option the player confirms.
const LoanPanel: React.FC<LoanPanelProps> = ({ shop, amount }) => {
  const [value, setValue] = useState(amount);

  if (!shop) {
    return (
      <div className="mb-4 p-3 rounded-lg bg-deep/60 border border-cyan/40 text-sm" aria-live="polite">
        <p className="font-semibold text-cyan">No loan</p>
        <p>The bank pays out nothing and risks nothing. It also uses none of the evidence.</p>
      </div>
    );
  }

  const c = loanConsequence(value, shop.usual, shop.latest);
  const verdictText = c.verdict === 'within' ? '✓ Within the 20% rule' : c.verdict === 'limit' ? '~ At the 20% limit' : '✗ Over the 20% rule';
  const verdictClass = c.verdict === 'over' ? 'text-error-text' : c.verdict === 'limit' ? 'text-warn' : 'text-success';

  return (
    <div className="mb-4 p-3 rounded-lg bg-deep/60 border border-cyan/40 text-sm">
      <label htmlFor="loan-slider" className="block font-semibold text-cyan mb-1">
        {shop.name}: try a loan amount (preview only)
      </label>
      <div className="flex items-center gap-3">
        <input
          id="loan-slider"
          type="range"
          min={0}
          max={shop.asked}
          step={5}
          value={value}
          onChange={e => setValue(Number(e.target.value))}
          className="flex-1 min-h-11 accent-cyan"
          aria-valuetext={`${value} thousand credits`}
        />
        <output htmlFor="loan-slider" className="w-14 text-right font-bold text-lg">{value}</output>
      </div>
      <dl className="grid grid-cols-2 gap-x-3 gap-y-1 mt-1" aria-live="polite">
        <dt>Payment per month</dt><dd className="text-right font-semibold">{n(c.payment)}</dd>
        <dt>Share of usual sales ({n(Math.round(shop.usual * 10) / 10)})</dt><dd className="text-right font-semibold">{pct(c.shareUsual)}</dd>
        <dt>Share of latest month ({shop.latest})</dt><dd className="text-right font-semibold">{pct(c.shareLatest)}</dd>
        <dt>Limit (20% of usual sales)</dt><dd className="text-right font-semibold">{n(Math.round(c.limitPayment * 10) / 10)} a month</dd>
      </dl>
      <p className={`mt-2 font-bold ${verdictClass}`}>{verdictText}</p>
      <p className="mt-1 text-ink/80">Test against usual sales, the worst case, not the best month.</p>
    </div>
  );
};

export default LoanPanel;
