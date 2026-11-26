// Run: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { birthNumbers, nameNumbers, reduce, personalCycles, loShu, planetRelation } from '../lib/numerology.js';
import { analyzeName } from '../lib/naamakshar.js';
import { transliterate, splitAksharas } from '../lib/translit.js';
import { NAKSHATRAS } from '../lib/data.js';
import { buildReading, buildCompatibility, validateInput, defaultOffset } from '../lib/reading.js';
import { buildInsights } from '../lib/insights.js';
import { nakshatraOf, dashaTimeline } from '../lib/astro.js';

test('reduce and birth numbers', () => {
  assert.equal(reduce(32).value, 5);
  assert.equal(reduce(29, { keepMaster: false }).value, 2);
  const b = birthNumbers(1994, 3, 24); // 24 -> 6 ; 2+4+3+1+9+9+4 = 32 -> 5
  assert.equal(b.moolank, 6);
  assert.equal(b.bhagyank, 5);
  assert.equal(b.moolankPlanet, 'venus');
  assert.equal(b.bhagyankPlanet, 'mercury');
  assert.equal(birthNumbers(1998, 11, 5).moolank, 5);
  assert.equal(birthNumbers(1998, 11, 5).bhagyank, 7); // 5+1+1+1+9+9+8 = 34 -> 7
});

test('karmic and master detection', () => {
  assert.equal(birthNumbers(1990, 5, 13).karmicDay, 13);
  assert.equal(birthNumbers(1990, 5, 13).moolank, 4);
  assert.equal(reduce(29, { keepMaster: true }).value, 11);
});

test('name numbers (Chaldean / Pythagorean)', () => {
  // Chaldean: R2 A1 M4 = 7 ; Pythagorean: R9 A1 M4 = 14 -> 5
  const n = nameNumbers('Ram');
  assert.equal(n.chaldean.number, 7);
  assert.equal(n.pythagorean.number, 5);
  assert.equal(nameNumbers('   '), null);
});

test('Lo Shu grid', () => {
  const g = loShu(1990, 5, 13, 4, 1);
  assert.equal(g.counts[1] >= 3, true);
  assert.deepEqual(g.layout, [[4, 9, 2], [3, 5, 7], [8, 1, 6]]);
  assert.ok(g.missing.includes(2));
});

test('personal cycles are 1-9', () => {
  const c = personalCycles(3, 24, new Date('2026-11-26T00:00:00Z'));
  for (const v of [c.year, c.month, c.day]) assert.ok(v >= 1 && v <= 9);
  // 24 + 3 + (2+0+2+6=10) = 37 -> 1
  assert.equal(c.year, 1);
});

test('planet relations are symmetric-ish and sensible', () => {
  assert.equal(planetRelation('sun', 'moon'), 'friend');
  assert.equal(planetRelation('sun', 'saturn'), 'enemy');
  assert.equal(planetRelation('moon', 'moon'), 'same');
});

test('nakshatra table is complete: 27 x 4 syllables, lords cycle', () => {
  assert.equal(NAKSHATRAS.length, 27);
  NAKSHATRAS.forEach((n) => assert.equal(n.syl.length, 4));
  assert.equal(NAKSHATRAS[0].lord, 'ketu');
  assert.equal(NAKSHATRAS[26].lord, 'mercury');
});

test('nakshatra from longitude', () => {
  assert.equal(nakshatraOf(0.1).nakshatra.en, 'Ashwini');
  assert.equal(nakshatraOf(13.4).nakshatra.en, 'Bharani');
  assert.equal(nakshatraOf(359.9).nakshatra.en, 'Revati');
  assert.equal(nakshatraOf(359.9).pada, 4);
});

test('Devanagari first akshara mapping', () => {
  const rev = analyzeName('चन्द्र').first.candidates[0]; // च + inherent a = cha -> Revati pada 3
  assert.equal(NAKSHATRAS[rev.nakshatraIndex].en, 'Revati');
  assert.equal(rev.pada, 3);
  const sh = analyzeName('सन्जय').first.candidates[0]; // sa -> Shatabhisha pada 2
  assert.equal(NAKSHATRAS[sh.nakshatraIndex].en, 'Shatabhisha');
  assert.equal(sh.pada, 2);
  const ka = analyzeName('कमल').first.candidates[0]; // ka -> Mrigashira pada 3
  assert.equal(NAKSHATRAS[ka.nakshatraIndex].en, 'Mrigashira');
  assert.equal(ka.pada, 3);
});

test('Latin naamakshar and ambiguity flag', () => {
  const s = analyzeName('Sanjay').first;
  assert.equal(NAKSHATRAS[s.candidates[0].nakshatraIndex].en, 'Shatabhisha');
  assert.equal(s.ambiguous, false);
  const t = analyzeName('Tara').first; // ta -> Purva Phalguni (retroflex) or Swati (dental)
  assert.equal(t.ambiguous, true);
  const k = analyzeName('Camal').first; // c before a -> k -> ka
  assert.equal(NAKSHATRAS[k.candidates[0].nakshatraIndex].en, 'Mrigashira');
  const c = analyzeName('Chandra').first; // cha -> Revati
  assert.equal(NAKSHATRAS[c.candidates[0].nakshatraIndex].en, 'Revati');
  const p = analyzeName('Priya').first; // pr + i -> pi -> Uttara Phalguni
  assert.equal(NAKSHATRAS[p.candidates[0].nakshatraIndex].en, 'Uttara Phalguni');
  assert.equal(analyzeName('Bimal').first.matched, false); // 'bi' is not in the table
});

test('transliteration', () => {
  assert.equal(transliterate('कमल'), 'kamal');
  assert.equal(transliterate('राम'), 'raam');
  assert.ok(splitAksharas('प्रिया').length === 2);
});

test('dasha timeline sums to 120 years and is contiguous', () => {
  const tl = dashaTimeline(100, Date.UTC(1990, 0, 1), 9);
  const total = tl.reduce((s, d) => s + d.years, 0);
  assert.equal(total, 120);
  for (let i = 1; i < tl.length; i++) assert.equal(tl[i].startMs, tl[i - 1].endMs);
  const ad = tl[0].antardashas;
  assert.ok(Math.abs(ad[ad.length - 1].endMs - tl[0].endMs) < 1000);
});

test('full reading pipeline (generic sample, no personal data)', () => {
  const input = { name: 'Sample Person', year: 1990, month: 6, day: 15, hour: 8, minute: 30, timeKnown: true, offsetHours: 5.75, lat: 27.7172, lon: 85.324 };
  assert.deepEqual(validateInput(input), []);
  const r = buildReading(input, new Date('2026-11-26T00:00:00Z'));
  assert.equal(r.timeMap.length, 12);
  assert.ok(r.chart.ascendant);
  assert.ok(r.current.mahadasha);
  assert.ok(r.tally.length > 0);
  JSON.parse(JSON.stringify(r)); // serialisable (future API route)
  for (const lang of ['en', 'ne']) {
    const ins = buildInsights(r, lang);
    assert.ok(ins.length >= 4);
    ins.forEach((i) => { assert.ok(i.title && i.text); assert.ok(!/undefined|NaN|\[object/.test(i.text + i.title)); });
  }
});

test('unknown birth time skips ascendant and flags uncertainty', () => {
  const r = buildReading({ name: 'A', year: 1990, month: 6, day: 15, timeKnown: false, offsetHours: 5.75, lat: 27.7, lon: 85.3 }, new Date('2026-11-26T00:00:00Z'));
  assert.equal(r.chart.ascendant, null);
  assert.ok(buildInsights(r, 'en').some((i) => i.id === 'time-note'));
});

test('validation and Nepal offset history', () => {
  assert.ok(validateInput({ year: 1990, month: 2, day: 31, hour: 1, minute: 1, offsetHours: 5, lat: 1, lon: 1 }).includes('date'));
  assert.equal(defaultOffset('NP', 1985), 5.5);
  assert.equal(defaultOffset('NP', 1986), 5.75);
  assert.equal(defaultOffset('IN', 1990), null);
});

test('compatibility returns a 0-100 score', () => {
  const a = { year: 1990, month: 6, day: 15, hour: 8, minute: 30, offsetHours: 5.75 };
  const b = { year: 1992, month: 1, day: 3, timeKnown: false, offsetHours: 5.75 };
  const c = buildCompatibility(a, b);
  assert.ok(c.score >= 0 && c.score <= 100);
  assert.equal(c.moon.uncertain, true);
});

import { buildReading as _br } from '../lib/reading.js';
test('name fields: English only, Nepali only, both, none', () => {
  const base = { year: 1990, month: 5, day: 15, timeKnown: true, hour: 10, minute: 30, offsetHours: 5.75, lat: 28.2, lon: 83.98 };
  const en = _br({ ...base, name: 'Ram Sharma' });
  const ne = _br({ ...base, name: '', nameNe: 'राम शर्मा' });
  const both = _br({ ...base, name: 'Ram Sharma', nameNe: 'राम शर्मा' });
  const old = _br({ ...base, name: 'राम शर्मा' });   // Devanagari in the English box
  const none = _br({ ...base, name: '' });
  assert.ok(en.numbers.name && en.name.script === 'latin');
  assert.ok(ne.numbers.name && ne.name.script === 'devanagari');
  assert.equal(both.name.script, 'devanagari');          // Nepali preferred for name sound
  assert.equal(both.latinName, 'Ram Sharma');            // English preferred for letter numbers
  assert.equal(old.input.nameNe, 'राम शर्मा');
  assert.equal(none.numbers.name, null);
});

import { buildForecast as _bf } from '../lib/forecast.js';
test('forecast: every month has all life-area text in EN and NE', () => {
  const r = _br({ year: 1990, month: 5, day: 15, timeKnown: true, hour: 10, minute: 30, offsetHours: 5.75, lat: 28.2, lon: 83.98, name: '' }, new Date('2026-11-26'));
  for (const lang of ['en', 'ne']) {
    const f = _bf(r, lang);
    assert.equal(f.months.length, 12);
    for (const m of f.months) for (const k of ['headline', 'feel', 'career', 'money', 'love', 'good', 'avoid']) assert.ok(m[k] && m[k].length > 5, `${lang} ${k}`);
    assert.ok(f.yearTheme);
  }
});

test('chart has all nine planets, houses 1-12, and house-based forecast works with and without birth time', () => {
  for (const known of [true, false]) {
    const r = _br({ year: 1997, month: 12, day: 31, timeKnown: known, hour: 4, minute: 0, offsetHours: 5.75, lat: 28.21, lon: 83.99, name: '' }, new Date('2026-11-26'));
    assert.deepEqual(Object.keys(r.chart.planets).sort(), ['jupiter', 'ketu', 'mars', 'mercury', 'moon', 'rahu', 'saturn', 'sun', 'venus']);
    for (const p of Object.values(r.chart.planets)) assert.ok(p.house >= 1 && p.house <= 12);
    const diff = Math.abs(((r.chart.planets.rahu.longitude - r.chart.planets.ketu.longitude + 540) % 360) - 180);
    assert.ok(Math.abs(diff - 180) < 1e-6);                  // Rahu and Ketu exactly opposite
    assert.equal(r.chart.houseBasis, known ? 'lagna' : 'moon');
    for (const lang of ['en', 'ne']) {
      const f = _bf(r, lang);
      assert.ok(f.career.fields.length >= 1 && f.career.route);
      assert.equal(f.decisions.length, 8);
      for (const m of f.months) assert.ok(m.why && m.areaText.length >= 1);
    }
  }
});
