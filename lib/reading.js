// Assembles the full reading object from user input. JSON-serialisable and pure, so the same
// function can run in the browser today and inside a Vercel serverless function later (paid tier).

import { birthNumbers, nameNumbers, personalCycles, personalMonthFor, loShu, PLANET_BY_NUMBER, numerologyCompatibility, planetRelation } from './numerology.js';
import { computeChart, dashaAt, rashiIndex, nakshatraOf, localToUtcMs, julianDay, moonTropical, lahiriAyanamsa } from './astro.js';
import { analyzeName } from './naamakshar.js';
import { isDevanagari, transliterate } from './translit.js';
import { NAKSHATRAS } from './data.js';

/** Nepal moved from UTC+5:30 to UTC+5:45 on 1 Jan 1986. */
export function defaultOffset(country, year) {
  if (country === 'NP') return year < 1986 ? 5.5 : 5.75;
  return null;
}

export function validateInput(i) {
  const errors = [];
  const { year, month, day } = i;
  if (![year, month, day].every(Number.isInteger)) errors.push('date');
  else {
    const dt = new Date(Date.UTC(year, month - 1, day));
    if (year < 1800 || year > 2100 || dt.getUTCFullYear() !== year || dt.getUTCMonth() !== month - 1 || dt.getUTCDate() !== day) errors.push('date');
  }
  if (!Number.isFinite(i.offsetHours) || Math.abs(i.offsetHours) > 14) errors.push('offset');
  if (i.timeKnown !== false) {
    if (!Number.isInteger(i.hour) || i.hour < 0 || i.hour > 23 || !Number.isInteger(i.minute) || i.minute < 0 || i.minute > 59) errors.push('time');
  }
  if (!Number.isFinite(i.lat) || !Number.isFinite(i.lon) || Math.abs(i.lat) > 90 || Math.abs(i.lon) > 180) errors.push('place');
  return errors;
}

export function buildReading(input, now = new Date()) {
  const { year, month, day } = input;
  // Two optional name fields: English (Latin) and Nepali (Devanagari). Either, both or none.
  // A Devanagari name typed in the English box is moved to the Nepali slot.
  let nameEn = (input.name || '').trim();
  let nameNe = (input.nameNe || '').trim();
  if (isDevanagari(nameEn)) { if (!nameNe) nameNe = nameEn; nameEn = ''; }
  const latinName = nameEn || (nameNe ? transliterate(nameNe) : '');
  const analysisName = nameNe || nameEn;       // Devanagari gives the exact name-sound match
  const displayName = [nameEn, nameNe].filter(Boolean).join(' · ');

  const birth = birthNumbers(year, month, day);
  const nameNums = nameNumbers(latinName);
  const cycles = personalCycles(month, day, now);
  const grid = loShu(year, month, day, birth.moolank, birth.bhagyank);
  const nameAnalysis = analysisName ? analyzeName(analysisName) : null;

  const chart = computeChart(input);
  const { md, ad } = dashaAt(chart.dasha, now.getTime());

  const namankPlanet = nameNums ? PLANET_BY_NUMBER[nameNums.chaldean.number] : null;
  const rulers = {
    moolank: birth.moolankPlanet,
    bhagyank: birth.bhagyankPlanet,
    namank: namankPlanet,
    moonNakshatraLord: chart.moon.nakshatra.lord,
    ascendantLord: chart.ascendantLord,
    mahadasha: md ? md.lord : null,
    antardasha: ad ? ad.lord : null,
    personalYear: PLANET_BY_NUMBER[cycles.year],
  };

  // Planet tally across numbers and chart (how often each planet "speaks")
  const tallyMap = {};
  const addTally = (planet, source) => {
    if (!planet) return;
    tallyMap[planet] = tallyMap[planet] || { planet, count: 0, sources: [] };
    tallyMap[planet].count += 1;
    tallyMap[planet].sources.push(source);
  };
  addTally(rulers.moolank, 'moolank');
  addTally(rulers.bhagyank, 'bhagyank');
  addTally(rulers.namank, 'namank');
  addTally(rulers.moonNakshatraLord, 'moonNakshatraLord');
  addTally(rulers.ascendantLord, 'ascendantLord');
  addTally(rulers.mahadasha, 'mahadasha');
  const tally = Object.values(tallyMap).sort((a, b) => b.count - a.count);

  // 12-month time map
  const timeMap = [];
  let prev = null;
  for (let k = 0; k < 12; k++) {
    const d0 = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + k, 1));
    const y = d0.getUTCFullYear(); const m = d0.getUTCMonth() + 1;
    const mid = Date.UTC(y, m - 1, 15, 12);
    const { personalMonth, personalYear } = personalMonthFor(month, day, y, m);
    const at = dashaAt(chart.dasha, mid);
    const cur = at.md && at.ad ? `${at.md.lord}/${at.ad.lord}` : null;
    timeMap.push({
      year: y, month: m, personalYear, personalMonth,
      mahadasha: at.md?.lord || null, antardasha: at.ad?.lord || null,
      changed: prev !== null && cur !== prev,
    });
    prev = cur;
  }

  // Name vs birth nakshatra
  let nameMatch = null;
  if (nameAnalysis?.first?.matched) {
    const cands = nameAnalysis.first.candidates;
    const exact = cands.find((c) => c.nakshatraIndex === chart.moon.nakshatraIndex);
    nameMatch = {
      sameNakshatra: Boolean(exact),
      samePada: Boolean(exact && exact.pada === chart.moon.pada),
      nameLord: cands[0].lord,
      relationToMoonLord: planetRelation(cands[0].lord, chart.moon.nakshatra.lord),
    };
  }

  return {
    input: { ...input, name: displayName, nameEn, nameNe }, latinName,
    numbers: { birth, name: nameNums, cycles, loShu: grid },
    name: nameAnalysis, nameMatch,
    chart, current: { mahadasha: md, antardasha: ad },
    rulers, tally, timeMap,
    generatedAt: now.getTime(),
  };
}

/** Simplified compatibility between two people (numerology + Moon sign distance). */
export function buildCompatibility(a, b) {
  const na = birthNumbers(a.year, a.month, a.day);
  const nb = birthNumbers(b.year, b.month, b.day);
  const num = numerologyCompatibility(na, nb);

  const moonRashi = (p) => {
    const ms = localToUtcMs(p.year, p.month, p.day, p.timeKnown === false ? 12 : p.hour, p.timeKnown === false ? 0 : p.minute, p.offsetHours);
    const jd = julianDay(ms);
    return rashiIndex(moonTropical(jd) - lahiriAyanamsa(jd));
  };
  const ra = moonRashi(a); const rb = moonRashi(b);
  const pos = ((rb - ra + 12) % 12) + 1; // 1..12
  const sym = Math.min(pos, ((ra - rb + 12) % 12) + 1);
  const dist = { 1: 'same', 2: 'adjacent', 3: 'good', 4: 'neutral', 5: 'excellent', 6: 'challenging', 7: 'opposite' }[sym];
  const moonScore = { same: 70, adjacent: 55, good: 80, neutral: 65, excellent: 100, challenging: 30, opposite: 60 }[dist];
  const uncertain = a.timeKnown === false || b.timeKnown === false;
  return {
    numerology: num, moon: { rashiA: ra, rashiB: rb, relation: dist, uncertain },
    score: Math.round(num.score * 0.6 + moonScore * 0.4),
    numbers: { a: na, b: nb },
  };
}

export { NAKSHATRAS, nakshatraOf };
