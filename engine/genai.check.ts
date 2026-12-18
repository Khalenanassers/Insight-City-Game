// Self-check for the prompt builder and Chispa's content. Run: node --experimental-strip-types engine/genai.check.ts
import assert from 'node:assert/strict';
import { ANSWERS, CHIPS, G1B, G2_QUESTIONS, G3_QUESTION } from '../content/genai.ts';
import type { ChipId, Tier } from '../content/genai.ts';
import { assemblePrompt, beliefOf, g2IdFor, promptRecords, scoreTier, whatChanged } from './genai.ts';
import { skillStates } from './finance.ts';

// The twelve rows of the spec's test table.
const FIVE: ChipId[] = ['DATA', 'GOAL', 'CONSTRAINTS', 'FORMAT', 'CHECK'];
const rows: [ChipId[], Tier][] = [
  [[], 'none'], [['ROLE'], 'none'], [['FILLER', 'ROLE'], 'none'], [['GOAL', 'FORMAT', 'CHECK'], 'none'],
  [['DATA'], 'partial'], [['DATA', 'GOAL'], 'partial'], [['DATA', 'GOAL', 'CONSTRAINTS', 'FORMAT'], 'partial'],
  [FIVE, 'good'], [[...FIVE, 'ROLE', 'FILLER'], 'good'],
  [['LEAD'], 'leading'], [[...FIVE, 'LEAD'], 'leading'], [['DATA', 'LEAD'], 'leading'],
];
for (const [on, tier] of rows) assert.equal(scoreTier(on), tier, `scoreTier(${on.join(',') || 'none'})`);

// Prompt text: base line sits between the goal and the data, in spec order.
const prompt = assemblePrompt(CHIPS, ['DATA', 'GOAL', 'ROLE']);
assert.equal(prompt[0], 'You are the world\'s best bank analyst.');
assert.equal(prompt[1], 'I am a loan officer choosing between two shops.');
assert.equal(prompt[2], 'Summarize the two shops.');
assert.ok(prompt[3].startsWith('Here is the sales table'));
assert.deepEqual(assemblePrompt(CHIPS, []), ['Summarize the two shops.']);

// What changed: missing chips only when not good or leading, decoys whenever on.
assert.equal(whatChanged(CHIPS, FIVE, 'good').length, 1);
assert.equal(whatChanged(CHIPS, [...FIVE, 'ROLE'], 'good').length, 2);
assert.equal(whatChanged(CHIPS, ['DATA'], 'partial').length, 1 + 4);
assert.ok(whatChanged(CHIPS, ['LEAD'], 'leading').some(l => l.includes('one sided')));

// Every chip has the notes its role needs, and the tray hides nothing twice.
assert.equal(new Set(CHIPS.map(c => c.id)).size, CHIPS.length);
for (const c of CHIPS) {
  if (c.kind === 'good') assert.ok(c.missingNote && c.gmIfMissing, `${c.id}: good chip needs a missing note`);
  else assert.ok(c.onNote && c.gmIfOn, `${c.id}: decoy needs an on note`);
}

// Skill states through the shared rules.
const st = (sends: { on: ChipId[]; tier: Tier }[], conf: 'guess' | 'think' | 'sure', hints: 0 | 1 | 2 = 0) =>
  skillStates(promptRecords(CHIPS, sends, conf, hints), ['prompt_well'])[0];
const good = { on: FIVE, tier: 'good' as Tier };
const lead = { on: ['DATA', 'LEAD'] as ChipId[], tier: 'leading' as Tier };
const none = { on: ['ROLE'] as ChipId[], tier: 'none' as Tier };
assert.equal(st([good], 'think').state, 'strong');
assert.equal(st([good], 'guess').state, 'fragile');
assert.equal(st([good], 'sure', 1).state, 'fragile');
assert.equal(st([none, good], 'think').state, 'fragile'); // good only on the second Send
assert.equal(st([lead, none], 'think').state, 'missed');
assert.equal(st([none], 'sure').watch, 'GM4'); // sure, no data
assert.equal(st([lead], 'sure').watch, 'GM3'); // sure, leading
assert.equal(st([good], 'sure').watch, undefined);
assert.equal(beliefOf(CHIPS, ['DATA', 'GOAL']), 'GM5');
assert.equal(beliefOf(CHIPS, ['DATA', 'GOAL', 'CONSTRAINTS', 'FORMAT']), 'GM7');

// g2: the version served matches the tier, and each has one false claim that is false by arithmetic.
for (const tier of ['good', 'partial', 'none', 'leading'] as Tier[]) {
  const q = G2_QUESTIONS[tier];
  assert.equal(q.id, g2IdFor(tier));
  assert.equal(q.quote?.text, ANSWERS[tier], `${q.id}: pinned answer must be the tier's answer`);
  assert.equal(q.options.length, 4);
  assert.equal(q.options.filter(o => !o.misconception).length, 1, `${q.id}: exactly one option without a misconception`);
  assert.equal(q.options.find(o => o.id === q.correct)?.misconception, undefined);
  for (const o of q.options) if (o.id !== q.correct) assert.ok(q.feedback.byOption[o.id], `${q.id}/${o.id}: feedback`);
}
const cafe = [40, 42, 41, 55, 58, 56];
const bakery = [8, 9, 8, 20, 9, 12];
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
assert.notEqual(sum(bakery), 80); // none: false claim, the total is 66
assert.equal(sum(bakery), 66);
assert.equal(sum(cafe), 292);
assert.notEqual(bakery[3] / bakery[2], 3); // partial: April is 2.5 times March
assert.equal(bakery[3] / bakery[2], 2.5);
assert.equal((cafe[5] - cafe[0]) / cafe[0], 0.4); // good: 16 is really 40%
assert.equal((bakery[5] - bakery[0]) / bakery[0], 0.5);
assert.ok(0.4 < 0.5); // leading: the cafe did not grow faster
assert.equal(Math.max(...cafe), cafe[4]); // May is the cafe peak
assert.equal(Math.max(...bakery), bakery[3]); // April is the bakery peak

// g3: one right option, replies for all four.
assert.equal(G3_QUESTION.options.filter(o => !o.misconception).length, 1);
for (const o of G3_QUESTION.options) assert.ok(G3_QUESTION.replies?.[o.id], `g3 reply ${o.id}`);

// g1b: same scoring and chips, its own lines and answers; records are tagged g1b and count as a variant.
assert.equal(G1B.chips.length, CHIPS.length);
const b = assemblePrompt(G1B.chips, ['GOAL', 'DATA'], G1B.base);
assert.equal(b[0], 'I must size a loan for each shop and want to check the risks.');
assert.equal(b[1], 'List the risks of lending to each shop.');
for (const t of ['none', 'partial', 'good', 'leading'] as Tier[]) assert.ok(G1B.answers[t].length > 20, `g1b answer ${t}`);
const gb = promptRecords(G1B.chips, [good], 'think', 0, 'g1b');
assert.equal(gb[0].questionId, 'g1b');
assert.equal(gb[0].variant, true);
// g1 missed, then g1b good: Fragile (a variant right answer never counts as Strong)
const both = [...promptRecords(CHIPS, [none], 'think', 0), ...gb];
assert.equal(skillStates(both, ['prompt_well'])[0].state, 'fragile');
// numbers in the g1b good answer
assert.equal((40 + 42 + 41) / 3, 41);
assert.equal(Math.round(((55 + 58 + 56) / 3) * 10) / 10, 56.3);
assert.equal(Math.round(56.3 - 41), 15);
assert.equal(Math.round(((8 + 9 + 8) / 3) * 10) / 10, 8.3);
assert.equal((12 - 8) / 8, 0.5);

console.log('genai: all checks passed');
