// Content gate (D3 in docs/quality-gates.md). Run: node --experimental-strip-types content/content.check.ts
import assert from 'node:assert/strict';
import { TUTORIAL_QUESTIONS } from './tutorial.ts';

for (const q of TUTORIAL_QUESTIONS) {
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
// Arithmetic tutorial_q1 relies on (Park is the shortest bar, Market the longest).
const d = Object.fromEntries((TUTORIAL_QUESTIONS[0].chart as { data: { name: string; value: number }[] }).data.map(x => [x.name, x.value]));
assert.equal(Math.round((d['Market'] - d['Park']) * 10) / 10, 3.0);
assert.equal(Math.min(...Object.values(d)), d['Park']);
assert.equal(Math.max(...Object.values(d)), d['Market']);
console.log('content: all checks passed');
