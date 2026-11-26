// Pure numerology engine. No DOM, no network: runs in the browser and in Node
// (so it can be moved behind a Vercel API route when paid tiers go live).

export const PLANET_BY_NUMBER = {
  1: 'sun', 2: 'moon', 3: 'jupiter', 4: 'rahu', 5: 'mercury',
  6: 'venus', 7: 'ketu', 8: 'saturn', 9: 'mars',
};

const MASTER = new Set([11, 22, 33]);
const KARMIC = new Set([13, 14, 16, 19]);

export function digitSum(n) {
  let s = 0;
  for (const ch of String(Math.abs(n))) s += Number(ch);
  return s;
}

/** Reduce to a single digit. Returns { value, chain, master } where master is 11/22/33 if met on the way. */
export function reduce(n, { keepMaster = false } = {}) {
  const chain = [n];
  let master = null;
  let cur = n;
  while (cur > 9) {
    if (MASTER.has(cur)) {
      master = master ?? cur;
      if (keepMaster) return { value: cur, chain, master };
    }
    cur = digitSum(cur);
    chain.push(cur);
  }
  return { value: cur, chain, master };
}

const CHALDEAN = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

const PYTHAGOREAN = (() => {
  const m = {};
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((c, i) => { m[c] = (i % 9) + 1; });
  return m;
})();

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

/** Strip accents, keep A-Z only. */
export function cleanName(name) {
  return String(name || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toUpperCase().replace(/[^A-Z]/g, '');
}

function nameTotal(letters, table, filter = () => true) {
  let total = 0;
  for (const ch of letters) if (table[ch] && filter(ch)) total += table[ch];
  return total;
}

/** Name numbers. Needs Latin letters; Devanagari names should be transliterated first. */
export function nameNumbers(name) {
  const letters = cleanName(name);
  if (!letters) return null;
  const chaldeanTotal = nameTotal(letters, CHALDEAN);
  const pyTotal = nameTotal(letters, PYTHAGOREAN);
  const pyVowels = nameTotal(letters, PYTHAGOREAN, (c) => VOWELS.has(c));
  const pyCons = nameTotal(letters, PYTHAGOREAN, (c) => !VOWELS.has(c));
  const ch = reduce(chaldeanTotal);
  const py = reduce(pyTotal, { keepMaster: true });
  return {
    letters,
    chaldean: { total: chaldeanTotal, number: ch.value, chain: ch.chain, karmic: KARMIC.has(chaldeanTotal) ? chaldeanTotal : null },
    pythagorean: {
      total: pyTotal, number: py.value, master: MASTER.has(py.value) ? py.value : null,
      karmic: KARMIC.has(pyTotal) ? pyTotal : null,
      soulUrge: reduce(pyVowels, { keepMaster: true }).value,
      personality: reduce(pyCons, { keepMaster: true }).value,
    },
  };
}

/** Core birth numbers (Vedic / Indian system + Pythagorean life path). */
export function birthNumbers(year, month, day) {
  const moolank = reduce(day).value;
  const dateTotal = digitSum(day) + digitSum(month) + digitSum(year);
  const bh = reduce(dateTotal);
  // Pythagorean life path: reduce each part first, keep masters.
  const parts = reduce(day, { keepMaster: true }).value + reduce(month, { keepMaster: true }).value + reduce(year, { keepMaster: true }).value;
  const lp = reduce(parts, { keepMaster: true });
  return {
    moolank,
    bhagyank: bh.value,
    dateTotal,
    bhagyankChain: bh.chain,
    lifePath: lp.value,
    lifePathMaster: MASTER.has(lp.value) ? lp.value : null,
    karmicDay: KARMIC.has(day) ? day : null,
    karmicDate: KARMIC.has(dateTotal) ? dateTotal : null,
    moolankPlanet: PLANET_BY_NUMBER[moolank],
    bhagyankPlanet: PLANET_BY_NUMBER[bh.value],
  };
}

/** Personal year / month / day cycles. */
export function personalCycles(month, day, onDate = new Date()) {
  const y = onDate.getFullYear();
  const m = onDate.getMonth() + 1;
  const d = onDate.getDate();
  const py = reduce(day + month + digitSum(y)).value;
  const pm = reduce(py + m).value;
  const pd = reduce(pm + d).value;
  return { year: py, month: pm, day: pd, forYear: y };
}

/** Personal month number for any (year, month). */
export function personalMonthFor(birthMonth, birthDay, year, month) {
  const py = reduce(birthDay + birthMonth + digitSum(year)).value;
  return { personalYear: py, personalMonth: reduce(py + month).value };
}

/** Lo Shu grid (Indian system): digits of the DOB plus Moolank and Bhagyank. */
export function loShu(year, month, day, moolank, bhagyank) {
  const digits = [...`${day}${month}${year}`].map(Number).filter((n) => n > 0);
  digits.push(moolank, bhagyank);
  const counts = {};
  for (let i = 1; i <= 9; i++) counts[i] = 0;
  digits.forEach((d) => { counts[d] += 1; });
  const layout = [[4, 9, 2], [3, 5, 7], [8, 1, 6]];
  const missing = Object.keys(counts).map(Number).filter((n) => counts[n] === 0);
  const repeated = Object.keys(counts).map(Number).filter((n) => counts[n] >= 3);
  const lines = {
    mind: [4, 9, 2], emotion: [3, 5, 7], practical: [8, 1, 6],
    thought: [4, 3, 8], will: [9, 5, 1], action: [2, 7, 6],
    goldenDiag: [4, 5, 6], silverDiag: [2, 5, 8],
  };
  const complete = Object.entries(lines).filter(([, ns]) => ns.every((n) => counts[n] > 0)).map(([k]) => k);
  return { layout, counts, missing, repeated, complete };
}

// Planetary friendship (Vedic natural relationships), simplified. Needs guru review.
const FRIENDS = {
  sun: ['moon', 'mars', 'jupiter'],
  moon: ['sun', 'mercury'],
  mars: ['sun', 'moon', 'jupiter'],
  mercury: ['sun', 'venus'],
  jupiter: ['sun', 'moon', 'mars'],
  venus: ['mercury', 'saturn', 'rahu'],
  saturn: ['mercury', 'venus', 'rahu'],
  rahu: ['mercury', 'venus', 'saturn'],
  ketu: ['mars', 'venus', 'saturn'],
};
const ENEMIES = {
  sun: ['venus', 'saturn'],
  moon: [],
  mars: ['mercury'],
  mercury: ['moon'],
  jupiter: ['mercury', 'venus'],
  venus: ['sun', 'moon'],
  saturn: ['sun', 'moon', 'mars'],
  rahu: ['sun', 'moon', 'mars'],
  ketu: ['sun', 'moon'],
};

/** 'same' | 'friend' | 'enemy' | 'neutral' (checks both directions). */
export function planetRelation(a, b) {
  if (a === b) return 'same';
  const aF = FRIENDS[a].includes(b);
  const bF = FRIENDS[b].includes(a);
  const aE = ENEMIES[a].includes(b);
  const bE = ENEMIES[b].includes(a);
  if (aF && bF) return 'friend';
  if (aE && bE) return 'enemy';
  if ((aF && bE) || (aE && bF)) return 'neutral';
  if (aF || bF) return 'friend';
  if (aE || bE) return 'enemy';
  return 'neutral';
}

/** Simple numerology compatibility between two birth dates. Score 0-100. */
export function numerologyCompatibility(a, b) {
  const pairs = [
    ['moolank', a.moolankPlanet, b.moolankPlanet, 3],
    ['bhagyank', a.bhagyankPlanet, b.bhagyankPlanet, 3],
    ['cross1', a.moolankPlanet, b.bhagyankPlanet, 1.5],
    ['cross2', a.bhagyankPlanet, b.moolankPlanet, 1.5],
  ];
  const value = { same: 1, friend: 1, neutral: 0.55, enemy: 0.1 };
  let got = 0; let max = 0;
  const detail = pairs.map(([key, p1, p2, w]) => {
    const rel = planetRelation(p1, p2);
    got += value[rel] * w; max += w;
    return { key, p1, p2, relation: rel };
  });
  return { score: Math.round((got / max) * 100), detail };
}
