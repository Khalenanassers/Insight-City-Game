// Self-check for Dana. Run: node --experimental-strip-types engine/dana.check.ts
import assert from 'node:assert/strict';
import { decide, newModel, placement, skillSummary } from './dana.ts';
import type { Question } from '../content/types.ts';

const q: Question = {
  id: 'tutorial_q1', stage: 0, skill: 'read_bar', kind: 'read', difficulty: 1,
  story: '', prompt: 'Which stop is nearest?',
  options: [
    { id: 'A', text: 'North Station', misconception: 'M1' },
    { id: 'B', text: 'City Hall', misconception: 'M3' },
    { id: 'C', text: 'Market', misconception: 'M1' },
    { id: 'D', text: 'Park' },
  ],
  correct: 'D',
  feedback: { correct: 'Park is 0.8 km.', byOption: { C: 'Longest bar is not nearest.' } },
  hints: ['Look at the bar lengths.', 'Shorter means closer.'],
};
const t = { correct: true, hintsUsed: 0 };
const th = { correct: true, hintsUsed: 1 };
const f = { correct: false, hintsUsed: 0 };

// Placement table (two tutorial questions, no confidence step)
assert.equal(placement([t, t]), 'strong');
assert.equal(placement([t, th]), 'steady'); // 2 + 1
assert.equal(placement([th, th]), 'steady'); // 1 + 1
assert.equal(placement([t, f]), 'steady'); // 2 + 0
assert.equal(placement([th, f]), 'new'); // 1 + 0
assert.equal(placement([f, f]), 'new');
assert.equal(placement([]), 'steady'); // no answers (skipped tutorial) is never strong

// Tutorial answers carry no confidence: right is clean, a hint still makes it fragile, calibration untouched
let u = decide(newModel(), { optionId: 'D', hintsUsed: 0 }, q);
assert.equal(u.decision.fragile, false);
assert.deepEqual(u.model.calibration, newModel().calibration);
u = decide(newModel(), { optionId: 'D', hintsUsed: 1 }, q);
assert.equal(u.decision.fragile, true);

// Confidence matrix
let r = decide(newModel(), { optionId: 'D', confidence: 'sure', hintsUsed: 0 }, q);
assert.equal(r.decision.action, 'celebrate');
assert.equal(r.decision.fragile, false);
assert.equal(r.model.calibration.sureRight, 1);

r = decide(newModel(), { optionId: 'D', confidence: 'guess', hintsUsed: 0 }, q);
assert.equal(r.decision.fragile, true); // right but unsure
assert.equal(r.model.calibration.unsureRight, 1);

r = decide(newModel(), { optionId: 'C', confidence: 'sure', hintsUsed: 0 }, q);
assert.equal(r.decision.action, 'explain_misconception'); // sure and wrong
assert.equal(r.model.calibration.sureWrong, 1);
assert.equal(r.model.misconceptions.M1, 1);

// Hint turns a correct answer into fragile and does not count as a clean correct
r = decide(newModel(), { optionId: 'D', confidence: 'sure', hintsUsed: 1 }, q);
assert.equal(r.decision.fragile, true);
assert.equal(r.model.skills.read_bar.correct, 0);

// A new player gets a hint offer after an unsure wrong answer, a steady player gets the explanation
const newbie = { ...newModel(), profile: 'new' as const };
assert.equal(decide(newbie, { optionId: 'C', confidence: 'think', hintsUsed: 0 }, q).decision.action, 'offer_hint');
assert.equal(decide(newModel(), { optionId: 'C', confidence: 'think', hintsUsed: 0 }, q).decision.action, 'explain_misconception');

// Repeated misconception changes Dana's line
const first = decide(newModel(), { optionId: 'C', confidence: 'think', hintsUsed: 0 }, q);
const second = decide(first.model, { optionId: 'C', confidence: 'think', hintsUsed: 0 }, q);
assert.ok(second.decision.line.startsWith('This is the second time'));
assert.equal(second.model.misconceptions.M1, 2);

console.log('dana: all checks passed');

// Skill summary for the ID card
{
  const m0 = newModel();
  assert.deepEqual(skillSummary(m0, ['read_bar']), [{ skill: 'read_bar', level: 'new' }]);
  const sure = decide(m0, { optionId: 'D', confidence: 'sure', hintsUsed: 0 }, q).model;
  assert.equal(skillSummary(sure, ['read_bar'])[0].level, 'solid');
  const unsure = decide(m0, { optionId: 'D', confidence: 'think', hintsUsed: 0 }, q).model;
  assert.equal(skillSummary(unsure, ['read_bar'])[0].level, 'shaky');
  const wrong = decide(m0, { optionId: 'C', confidence: 'sure', hintsUsed: 0 }, q).model;
  assert.equal(skillSummary(wrong, ['read_bar'])[0].level, 'shaky');
}
