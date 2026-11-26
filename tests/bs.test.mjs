import test from 'node:test';
import assert from 'node:assert/strict';
import { adToBs, bsToAd, bsDaysInMonth, bsYearDays, isValidBs, BS_MIN, BS_MAX } from '../lib/bs.js';

test('known conversions', () => {
  assert.deepEqual(bsToAd(2082, 1, 1), { year: 2025, month: 4, day: 14 });   // Nepali New Year 2082
  assert.deepEqual(bsToAd(2081, 1, 1), { year: 2024, month: 4, day: 13 });
  assert.deepEqual(bsToAd(2054, 9, 16), { year: 1997, month: 12, day: 31 });
  assert.deepEqual(adToBs(1997, 12, 31), { year: 2054, month: 9, day: 16 });
  assert.deepEqual(adToBs(1943, 4, 14), { year: 2000, month: 1, day: 1 });
});
test('every BS day round-trips through AD (1976-2084)', () => {
  for (let y = BS_MIN; y <= BS_MAX; y++) for (let m = 1; m <= 12; m++) for (let d = 1; d <= bsDaysInMonth(y, m); d++) {
    const a = bsToAd(y, m, d); const b = adToBs(a.year, a.month, a.day);
    assert.deepEqual(b, { year: y, month: m, day: d });
  }
});
test('1 Baisakh always falls on 13-15 April and year lengths are sane', () => {
  for (let y = BS_MIN; y <= BS_MAX; y++) {
    const a = bsToAd(y, 1, 1); assert.equal(a.month, 4); assert.ok(a.day >= 13 && a.day <= 15, `${y}`);
    assert.ok([365, 366].includes(bsYearDays(y)) || (bsYearDays(y) >= 364 && bsYearDays(y) <= 367), `${y} length`);
  }
});
test('consecutive AD days map to consecutive BS days', () => {
  let prev = adToBs(1990, 1, 1);
  for (let t = Date.UTC(1990, 0, 2); t < Date.UTC(2020, 0, 1); t += 86400000) {
    const d = new Date(t); const cur = adToBs(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
    const nextDay = prev.day < bsDaysInMonth(prev.year, prev.month) ? { ...prev, day: prev.day + 1 }
      : prev.month < 12 ? { year: prev.year, month: prev.month + 1, day: 1 } : { year: prev.year + 1, month: 1, day: 1 };
    assert.deepEqual(cur, nextDay); prev = cur;
  }
});
test('invalid or out-of-range input is rejected', () => {
  assert.equal(isValidBs(2054, 9, 33), false);
  assert.equal(isValidBs(2054, 13, 1), false);
  assert.equal(bsToAd(1975, 1, 1), null);
  assert.equal(bsToAd(2085, 1, 1), null);
  assert.equal(adToBs(1900, 1, 1), null);
  assert.equal(adToBs(2030, 1, 1), null);
});
