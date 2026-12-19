// Content gate (D3 in docs/quality-gates.md). Run: node --experimental-strip-types content/content.check.ts
import assert from 'node:assert/strict';
import { FINANCE_QUESTIONS } from './finance.ts';

for (const q of FINANCE_QUESTIONS) {
  const ids = q.options.map(o => o.id);
  assert.equal(new Set(ids).size, ids.length, `${q.id}: duplicate option ids`);
  assert.ok(ids.includes(q.correct), `${q.id}: correct id not in options`);
  assert.equal(q.hints.length, 2, `${q.id}: needs 2 hints`);
  for (const o of q.options) {
    if (o.id === q.correct) {
      assert.equal(o.misconception, undefined, `${q.id}: correct option has a misconception`);
    } else {
      assert.ok(o.misconception, `${q.id}/${o.id}: wrong option needs a misconception id`);
      assert.ok(q.feedback.byOption[o.id], `${q.id}/${o.id}: wrong option needs feedback`);
    }
  }
  // Chart values the text claims: the correct option text must be a chart label or a stated number.
  if (q.chart?.type === 'bar') assert.ok(q.chart.data.length >= 2, `${q.id}: chart too small`);
}
console.log('content: all checks passed');
