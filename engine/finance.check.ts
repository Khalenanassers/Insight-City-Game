// Run: node --experimental-strip-types engine/finance.check.ts
import assert from 'node:assert/strict';
import { loanConsequence, nextQuestionId, passed, skillStates, sureWrongCount, trainNext } from './finance.ts';
import type { FinanceRecord } from './finance.ts';
import { FINANCE_QUESTIONS, FINANCE_SKILLS } from '../content/finance.ts';

const near = (a: number, b: number, eps = 0.0005) => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);

// Reference table from the doc ("Needs code")
const cafe = (amt: number) => loanConsequence(amt, 41, 56);
near(cafe(25).shareUsual, 0.061); assert.equal(cafe(25).verdict, 'within');
near(cafe(50).shareUsual, 0.122); assert.equal(cafe(50).verdict, 'within');
near(cafe(75).shareUsual, 0.1829); assert.equal(cafe(75).verdict, 'within');
near(cafe(82).shareUsual, 0.2); assert.equal(cafe(82).verdict, 'limit');
near(cafe(100).shareUsual, 0.2439); assert.equal(cafe(100).verdict, 'over');
near(cafe(82).maxLoan, 82, 0.001);
near(cafe(100).shareLatest, 10 / 56);
const bakery = (amt: number) => loanConsequence(amt, 25 / 3, 12);
near(bakery(10).shareUsual, 0.12); assert.equal(bakery(10).verdict, 'within');
near(bakery(20).shareUsual, 0.24); assert.equal(bakery(20).verdict, 'over');
// q5b numbers
near(loanConsequence(35, 21, 34).shareUsual, 0.1667); assert.equal(loanConsequence(35, 21, 34).verdict, 'within');
near(loanConsequence(60, 21, 34).shareUsual, 0.2857); near(loanConsequence(60, 21, 34).maxLoan, 42, 0.001);
near(loanConsequence(150, 51, 50).shareUsual, 0.2941);

// The loan options match the rule: only the keyed answer is a safe, real-change loan, and every loan option fits its table
for (const q of FINANCE_QUESTIONS.filter(x => x.loan)) {
  for (const o of q.options) {
    assert.ok(o.meta, `${q.id}/${o.id}: loan option needs meta`);
    if (o.meta!.shop === 'none') continue;
    const shop = q.loan![o.meta!.shop];
    assert.ok(shop, `${q.id}/${o.id}: unknown shop`);
    assert.ok(o.meta!.amount <= shop.asked, `${q.id}/${o.id}: amount above the loan asked`);
    if (o.id === q.correct) assert.equal(loanConsequence(o.meta!.amount, shop.usual, shop.latest).verdict, 'within');
  }
}
// q5d: the full request is the right answer, and cutting it or backing the spike shop is not
near(loanConsequence(100, 61, 81).shareUsual, 0.1639); assert.equal(loanConsequence(100, 61, 81).verdict, 'within');
near(loanConsequence(100, 61, 81).maxLoan, 122, 0.001);
near(loanConsequence(50, 61, 81).shareUsual, 0.082); assert.equal(loanConsequence(50, 61, 81).verdict, 'within');
near(loanConsequence(90, 30, 30).shareUsual, 0.3); assert.equal(loanConsequence(90, 30, 30).verdict, 'over');
near(loanConsequence(90, 30, 30).maxLoan, 60, 0.001);
{
  const q = FINANCE_QUESTIONS.find(x => x.id === 'fin_q5d')!;
  assert.equal(q.options.find(o => o.id === q.correct)!.meta!.amount, q.loan!.reed.asked, 'q5d: the right answer is the full request');
  const usual = (v: number[]) => (v[0] + v[1] + v[2]) / 3;
  assert.equal(usual([60, 62, 61]), 61); assert.equal(usual([30, 31, 29]), 30); // two ways: 60 + 62 = 2 x 61, 29 + 31 = 2 x 30
}
// Full-amount wrong options really break the rule
near(loanConsequence(100, 41, 56).shareUsual, 0.2439);
assert.equal(loanConsequence(20, 25 / 3, 12).verdict, 'over');
assert.equal(loanConsequence(150, 51, 50).verdict, 'over');
assert.equal(loanConsequence(60, 21, 34).verdict, 'over');

// Question content
for (const q of FINANCE_QUESTIONS) {
  const ids = q.options.map(o => o.id);
  assert.ok(ids.includes(q.correct), `${q.id}: correct id`);
  for (const o of q.options) {
    if (o.id === q.correct) assert.equal(o.misconception, undefined, `${q.id}: correct option has a misconception`);
    else { assert.ok(o.misconception, `${q.id}/${o.id}: misconception`); assert.ok(q.feedback.byOption[o.id], `${q.id}/${o.id}: feedback`); }
  }
  assert.ok(FINANCE_SKILLS.some(s => s.skill === q.skill), `${q.id}: skill not on the card`);
}
// Truncated axis: the printed values give the doc's percent
const pct = (a: number, b: number) => Math.round(((b - a) / a) * 1000) / 10;
assert.equal(pct(284, 292), 2.8); assert.equal(pct(62, 66), 6.5); assert.equal(pct(175, 165), -5.7);
// Percent facts behind q2 and q3
assert.equal(pct(40, 56), 40); assert.equal(pct(8, 12), 50);

// Routing
assert.equal(nextQuestionId('fin_q4', true), 'fin_q5');
assert.equal(nextQuestionId('fin_q4', false), 'fin_q4b');
assert.equal(nextQuestionId('fin_q4b', false), 'fin_q4c');
assert.equal(nextQuestionId('fin_q4c', false), 'fin_q5');
assert.equal(nextQuestionId('fin_q5', true), 'fin_q5d');
assert.equal(nextQuestionId('fin_q5', false), 'fin_q5b');
assert.equal(nextQuestionId('fin_q5b', true), 'fin_q5d');
assert.equal(nextQuestionId('fin_q5b', false), 'fin_q5c');
assert.equal(nextQuestionId('fin_q5d', true), null);
assert.equal(nextQuestionId('fin_q5d', false), null);
assert.equal(nextQuestionId('fin_q5c', false), null);
// every routed id exists
for (const id of ['fin_q1', 'fin_q2', 'fin_q3', 'fin_q4', 'fin_q4b', 'fin_q4c', 'fin_q5', 'fin_q5b', 'fin_q5c', 'fin_q5d']) {
  for (const c of [true, false]) { const n = nextQuestionId(id, c); assert.ok(n === null || FINANCE_QUESTIONS.some(q => q.id === n), `${id} -> ${n}`); }
}

// Skill states and train next
const rec = (questionId: string, skill: string, correct: boolean, confidence: FinanceRecord['confidence'], hintsUsed: 0 | 1 | 2 = 0, misconception?: string, variant = false): FinanceRecord =>
  ({ questionId, skill, correct, confidence, hintsUsed, misconception, variant });
const skills = FINANCE_SKILLS.map(s => s.skill);
{
  const all = [rec('fin_q1', 'read_line', true, 'sure'), rec('fin_q2', 'percent_change', true, 'think'), rec('fin_q3', 'trend_vs_spike', true, 'sure'), rec('fin_q4', 'truncated_axis', true, 'sure'), rec('fin_q5', 'change_vs_noise', true, 'think')];
  const r = skillStates(all, skills);
  assert.ok(r.every(x => x.state === 'strong')); assert.equal(trainNext(r), null); assert.ok(passed(r));
}
{
  // q4 wrong and sure, right on the variant: fragile, with a Watch mark that wins train next
  const rs = [rec('fin_q1', 'read_line', true, 'guess'), rec('fin_q2', 'percent_change', false, 'think', 0, 'fM2'), rec('fin_q3', 'trend_vs_spike', true, 'sure'),
    rec('fin_q4', 'truncated_axis', false, 'sure', 0, 'fM4'), rec('fin_q4b', 'truncated_axis', true, 'sure', 0, undefined, true), rec('fin_q5', 'change_vs_noise', true, 'sure', 1)];
  const r = skillStates(rs, skills);
  assert.equal(r[0].state, 'fragile');            // guess
  assert.equal(r[1].state, 'missed');             // never right
  assert.equal(r[3].state, 'fragile'); assert.equal(r[3].watch, 'fM4'); // variant only, sure and wrong
  assert.equal(r[4].state, 'fragile');            // hint used
  assert.equal(trainNext(r), 'truncated_axis');   // watch beats missed
  assert.equal(sureWrongCount(rs), 1);
  assert.equal(passed(r), true); // 4 of 5 ok and the axis skill is ok
  assert.equal(passed(skillStates([...rs, rec('fin_q5c', 'change_vs_noise', false, 'think', 0, 'fM16')].filter(x => x.skill !== 'truncated_axis'), skills)), false); // axis never answered

}
{
  const rs = [rec('fin_q2', 'percent_change', false, 'think', 0, 'fM2')];
  assert.equal(trainNext(skillStates(rs, skills)), 'percent_change');
  assert.equal(skillStates(rs, skills)[1].state, 'missed');
  assert.equal(skillStates(rs, skills)[0].state, 'none');
}
console.log('finance: all checks passed');
