// Self-check for the question room. Run: node --experimental-strip-types engine/room.check.ts
import assert from 'node:assert/strict';
import { padState, stationsFor } from './room.ts';
import type { Question } from '../content/types.ts';

const base: Question = {
  id: 'x', stage: 0, skill: 's', kind: 'read', difficulty: 1, story: '', prompt: '',
  options: [{ id: 'A', text: 'a' }, { id: 'B', text: 'b' }, { id: 'C', text: 'c' }, { id: 'D', text: 'd' }],
  correct: 'D', feedback: { correct: '', byOption: {} }, hints: ['', ''],
};

// Before answering: idle, or selected when previewed (loan questions)
const open = { answered: false, picked: null, selected: null, correct: 'D' as const };
assert.equal(padState('A', open), 'idle');
assert.equal(padState('A', { ...open, selected: 'A' }), 'selected');
assert.equal(padState('B', { ...open, selected: 'A' }), 'idle');

// After a wrong pick: the right pad lights, the pick is wrong, the rest dim
const wrong = { answered: true, picked: 'C' as const, selected: null, correct: 'D' as const };
assert.equal(padState('D', wrong), 'right');
assert.equal(padState('C', wrong), 'wrong');
assert.equal(padState('A', wrong), 'dim');

// After a right pick: only the right pad is lit
const right = { answered: true, picked: 'D' as const, selected: null, correct: 'D' as const };
assert.equal(padState('D', right), 'right');
for (const id of ['A', 'B', 'C'] as const) assert.equal(padState(id, right), 'dim');

// A selection that was not graded never shows right or wrong while unanswered
assert.equal(padState('D', { ...open, selected: 'D' }), 'selected');

// Stations: wall for chart, table or quote; desk for loan; pads always last
const chart = { type: 'bar' as const, unit: 'km', data: [{ name: 'a', value: 1 }] };
assert.deepEqual(stationsFor({ ...base, chart }), ['wall', 'pads']);
assert.deepEqual(stationsFor({ ...base, quote: { speaker: 'Bot', text: 'hi' } }), ['wall', 'pads']);
assert.deepEqual(stationsFor({ ...base, table: { headers: ['a'], rows: [[1]] } }), ['wall', 'pads']);
assert.deepEqual(stationsFor(base), ['pads']);
assert.deepEqual(stationsFor({ ...base, chart, loan: { shop: { name: 's', asked: 1, usual: 1, latest: 1 } } }), ['wall', 'desk', 'pads']);

console.log('room: all checks passed');
