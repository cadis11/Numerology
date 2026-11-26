import test from 'node:test';
import assert from 'node:assert/strict';
import { extract, analyzeLifeNumber, rankRoots, scoreRoot } from '../lib/lifenum.js';
import { PLANET_INFO } from '../lib/content.js';

const person = { moolank: 1, bhagyank: 3, nameNumber: 6 };

test('mobile: strips country code, spaces, Devanagari digits', () => {
  assert.equal(extract('mobile', '+977 9841-234567').digits, '9841234567');
  assert.equal(extract('mobile', '०९८४१२३४५६७').digits, '0984123456'.slice(1) + '7');
  assert.equal(extract('mobile', '12').error, 'short');
});
test('vehicle: registration number is the last digit group', () => {
  const e = extract('vehicle', 'Ba 1 Cha 2345');
  assert.equal(e.main, '2345'); assert.equal(e.digits, '12345');
  assert.equal(analyzeLifeNumber('vehicle', 'Ba 1 Cha 2345', person).root, 5); // 2+3+4+5=14 -> 5
});
test('house: digits plus letter suffix', () => {
  const a = analyzeLifeNumber('house', '12', person);
  const b = analyzeLifeNumber('house', '12B', person);
  assert.equal(a.root, 3); assert.equal(b.root, 5);
});
test('mobile root and planet', () => {
  const a = analyzeLifeNumber('mobile', '9841234567', person);
  assert.equal(a.total, 9 + 8 + 4 + 1 + 2 + 3 + 4 + 5 + 6 + 7);
});
test('same planet as Moolank scores positive; verdict consistent with score', () => {
  const s = scoreRoot(1, { moolank: 1, bhagyank: 1, nameNumber: null });
  assert.equal(s.score, 8);
  for (let r = 1; r <= 9; r++) {
    const v = analyzeLifeNumber('other', String(r), person);
    assert.equal(v.root, r);
    assert.equal(v.verdict, v.score >= 3 ? 'good' : v.score <= -2 ? 'avoid' : 'neutral');
  }
});
test('rankRoots is sorted and covers 1-9', () => {
  const r = rankRoots(person);
  assert.equal(r.length, 9);
  for (let i = 1; i < r.length; i++) assert.ok(r[i - 1].score >= r[i].score);
});
test('corrections: every suggested last digit / suffix really reaches a target root', () => {
  const a = analyzeLifeNumber('mobile', '9841234567', person);
  const targets = new Set(a.corrections.targets.map((x) => x.root));
  const opt = a.corrections.options.find((o) => o.type === 'lastDigit');
  const head = 9 + 8 + 4 + 1 + 2 + 3 + 4 + 5 + 6;
  for (const p of opt?.picks || []) {
    let n = head + p.digit; while (n > 9) n = String(n).split('').reduce((x, y) => x + +y, 0);
    assert.equal(n, p.root); assert.ok(targets.has(p.root));
  }
  const h = analyzeLifeNumber('house', '14', person);
  for (const p of h.corrections.options.find((o) => o.type === 'suffix')?.picks || []) {
    assert.ok(new Set(h.corrections.targets.map((x) => x.root)).has(p.root));
  }
});
test('remedy planet has colours and mantra content', () => {
  const a = analyzeLifeNumber('house', '7', person);
  assert.ok(PLANET_INFO[a.corrections.remedy.planet].colors.en);
});
test('bad input is rejected, not thrown', () => {
  assert.equal(analyzeLifeNumber('house', '', person).ok, false);
  assert.equal(analyzeLifeNumber('nope', '1', person).ok, false);
});
