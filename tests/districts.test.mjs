import test from 'node:test';
import assert from 'node:assert/strict';
import { DISTRICTS, PROVINCES, districtLabel, findDistrictByLabel } from '../lib/districts.js';

test('77 districts with expected province counts', () => {
  assert.equal(DISTRICTS.length, 77);
  const per = {}; for (const d of DISTRICTS) per[d.prov] = (per[d.prov] || 0) + 1;
  assert.deepEqual(per, { 1: 14, 2: 8, 3: 13, 4: 11, 5: 12, 6: 10, 7: 9 });
  assert.equal(new Set(DISTRICTS.map((d) => d.en)).size, 77);
  assert.equal(Object.keys(PROVINCES).length, 7);
});
test('all coordinates are inside Nepal and names have Devanagari', () => {
  for (const d of DISTRICTS) {
    assert.ok(d.lat > 26.3 && d.lat < 30.5 && d.lon > 80.0 && d.lon < 88.3, d.en);
    assert.match(d.ne, /[ऀ-ॿ]/);
  }
});
test('lookup by label in both languages and by plain name', () => {
  const k = DISTRICTS.find((d) => d.en === 'Kaski');
  assert.equal(findDistrictByLabel(districtLabel(k, 'en')), k);
  assert.equal(findDistrictByLabel(districtLabel(k, 'ne')), k);
  assert.equal(findDistrictByLabel('kaski'), k);
  assert.equal(findDistrictByLabel('Nowhere'), null);
});
test('known headquarters are close to where they really are', () => {
  const near = (en, lat, lon) => { const d = DISTRICTS.find((x) => x.en === en); assert.ok(Math.hypot(d.lat - lat, d.lon - lon) < 0.08, en); };
  near('Kaski', 28.21, 83.99); near('Kathmandu', 27.72, 85.32); near('Jhapa', 26.54, 88.1); near('Humla', 29.97, 81.83);
});
