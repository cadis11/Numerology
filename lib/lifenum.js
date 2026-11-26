// Numerology of everyday numbers: mobile, vehicle, house (and "other").
// Pure functions, no DOM. Traditional belief system, not science; relations come
// from the simplified planet friend/enemy tables in numerology.js (guru review pending).

import { PLANET_BY_NUMBER, planetRelation, digitSum, reduce } from './numerology.js';
import { PLANET_INFO } from './content.js';

export const KINDS = ['mobile', 'vehicle', 'house', 'other'];
const WEIGHT = { same: 2, friend: 1, neutral: 0, enemy: -2 };
const GOOD_AT = 3;   // score >= 3 -> favourable
const AVOID_AT = -2; // score <= -2 -> not favourable

/** A=1..I=9, J=1 ... (Pythagorean cycle) for house suffix letters. */
const letterValue = (ch) => ((ch.toUpperCase().charCodeAt(0) - 65) % 9) + 1;

const rootOf = (n) => reduce(n).value;

/** Pull out the digits we should count for each kind. Returns { digits, letters, main, error }. */
export function extract(kind, raw) {
  const s = String(raw ?? '').normalize('NFKC');
  // Devanagari digits -> ASCII
  const ascii = s.replace(/[०-९]/g, (c) => String(c.charCodeAt(0) - 0x0966));
  if (kind === 'mobile') {
    let d = ascii.replace(/\D/g, '');
    if (d.startsWith('977') && d.length > 10) d = d.slice(3);
    else if (d.startsWith('00977')) d = d.slice(5);
    if (d.startsWith('0') && d.length === 11) d = d.slice(1);
    if (d.length < 7) return { error: 'short' };
    if (d.length > 15) return { error: 'long' };
    return { digits: d, letters: '', main: d };
  }
  if (kind === 'house') {
    const d = ascii.replace(/\D/g, '');
    const letters = (ascii.match(/[A-Za-z]/g) || []).join('').slice(0, 3);
    if (!d && !letters) return { error: 'empty' };
    return { digits: d, letters, main: d };
  }
  if (kind === 'vehicle') {
    // Plates look like "Ba 1 Cha 1234": the last group of digits is the registration number.
    const groups = ascii.match(/\d+/g) || [];
    if (!groups.length) return { error: 'empty' };
    const main = groups[groups.length - 1];
    return { digits: groups.join(''), letters: '', main };
  }
  const d = ascii.replace(/\D/g, '');
  if (!d) return { error: 'empty' };
  return { digits: d, letters: '', main: d };
}

const sumDigits = (str) => [...str].reduce((a, c) => a + Number(c), 0);

/** Total used for the verdict (vehicle: registration number; house: digits + letters). */
export function totalFor(kind, ex) {
  let total = sumDigits(ex.main);
  if (kind === 'house') total += [...ex.letters].reduce((a, c) => a + letterValue(c), 0);
  return total;
}

/** Person's own anchor numbers (Moolank, Bhagyank, Chaldean name number if a name was given). */
function anchors(person) {
  const list = [
    { who: 'moolank', n: person.moolank, w: 2 },
    { who: 'bhagyank', n: person.bhagyank, w: 2 },
  ];
  if (person.nameNumber) list.push({ who: 'name', n: person.nameNumber, w: 1 });
  return list;
}

/** Score a root (1-9) against the person. Returns { score, relations }. */
export function scoreRoot(root, person) {
  const planet = PLANET_BY_NUMBER[root];
  let score = 0;
  const relations = anchors(person).map((a) => {
    const ap = PLANET_BY_NUMBER[a.n];
    const relation = planetRelation(planet, ap);
    score += WEIGHT[relation] * a.w;
    return { who: a.who, number: a.n, planet: ap, relation };
  });
  return { score, relations };
}

export const verdictOf = (score) => (score >= GOOD_AT ? 'good' : score <= AVOID_AT ? 'avoid' : 'neutral');

/** Best roots for a person, best first. */
export function rankRoots(person) {
  return Object.keys(PLANET_BY_NUMBER).map(Number)
    .map((root) => ({ root, planet: PLANET_BY_NUMBER[root], score: scoreRoot(root, person).score }))
    .sort((a, b) => b.score - a.score || a.root - b.root);
}

const count = (s, ch) => [...s].filter((c) => c === ch).length;

function notes(kind, ex, root) {
  const out = [];
  const fours = count(ex.main, '4'); const eights = count(ex.main, '8'); const zeros = count(ex.main, '0');
  if (fours >= 3) out.push({ en: `The digit 4 appears ${fours} times. Many readers consider heavy 4 (Rahu) energy restless or unstable.`, ne: `अङ्क ४ ${fours} पटक आएको छ। धेरै पाठकले धेरै ४ (राहु) लाई अस्थिर वा बेचैन मान्छन्।` });
  if (eights >= 3) out.push({ en: `The digit 8 appears ${eights} times. Heavy 8 (Saturn) is read as slow, heavy-going results.`, ne: `अङ्क ८ ${eights} पटक आएको छ। धेरै ८ (शनि) लाई ढिलो, कठिन परिणामको रूपमा पढिन्छ।` });
  if (kind === 'mobile' && zeros >= 4) out.push({ en: 'Many zeros are read as a diluted number; the other digits matter more.', ne: 'धेरै शून्यले अङ्कको प्रभाव फिक्का बनाउँछ भनिन्छ; अरू अङ्क बढी महत्त्वपूर्ण हुन्छन्।' });
  const freq = {};
  for (const c of ex.main) if (c !== '0') freq[c] = (freq[c] || 0) + 1;
  const top = Object.entries(freq).sort((a, b) => b[1] - a[1])[0];
  if (top && top[1] >= 3 && top[0] !== '4' && top[0] !== '8') {
    const pn = PLANET_BY_NUMBER[Number(top[0])];
    out.push({ en: `The digit ${top[0]} is dominant (${top[1]} times), so the ${PLANET_INFO[pn].day.en}-planet theme colours this number.`, ne: `अङ्क ${top[0]} प्रमुख छ (${top[1]} पटक), त्यसैले यस नम्बरमा ${PLANET_INFO[pn].day.ne}को ग्रहको छाप पर्छ।` });
  }
  if (kind === 'vehicle' && ex.digits !== ex.main) {
    const full = rootOf(sumDigits(ex.digits));
    out.push({ en: `Registration number ${ex.main} is used for the reading. All plate digits together reduce to ${full}.`, ne: `पढाइमा दर्ता नम्बर ${ex.main} प्रयोग गरिएको छ। प्लेटका सबै अङ्क जोड्दा ${full} हुन्छ।` });
  }
  return out;
}

/** Corrections: concrete ways to move to a better root. */
function corrections(kind, ex, total, root, person, verdict) {
  const ranked = rankRoots(person);
  const best = ranked.filter((r) => r.score >= GOOD_AT).slice(0, 3);
  const targets = best.length ? best : ranked.slice(0, 2);
  const options = [];
  const targetRoots = new Set(targets.map((x) => x.root));

  if (kind === 'mobile') {
    // Change the last digit (e.g. choose a different SIM): which last digits reach a target root?
    const head = sumDigits(ex.main.slice(0, -1));
    const last = ex.main[ex.main.length - 1];
    const picks = [];
    for (let d = 0; d <= 9; d++) {
      const r = rootOf(head + d);
      if (targetRoots.has(r) && String(d) !== last) picks.push({ digit: d, root: r });
    }
    if (picks.length) options.push({ type: 'lastDigit', picks });
  }
  if (kind === 'house') {
    const base = sumDigits(ex.main);
    const picks = [];
    for (let i = 0; i < 9; i++) {
      const letter = String.fromCharCode(65 + i);
      const r = rootOf(base + i + 1);
      if (targetRoots.has(r)) picks.push({ letter, root: r });
    }
    if (picks.length) options.push({ type: 'suffix', picks });
  }
  if (kind === 'vehicle') {
    const picks = [...targetRoots].map((r) => ({ root: r }));
    options.push({ type: 'choose', picks });
  }
  if (kind === 'other') options.push({ type: 'choose', picks: [...targetRoots].map((r) => ({ root: r })) });

  // Supportive remedies tied to the person's best planet (only when change is not possible or verdict is not good).
  const helper = targets[0].planet;
  const info = PLANET_INFO[helper];
  const remedy = {
    planet: helper,
    colors: info.colors,
    mantra: info.mantra, mantraLat: info.mantraLat,
    day: info.day,
  };
  return { targets, options, remedy, needed: verdict !== 'good' };
}

/**
 * Analyse one number.
 * person = { moolank, bhagyank, nameNumber? }
 */
export function analyzeLifeNumber(kind, raw, person) {
  if (!KINDS.includes(kind)) return { ok: false, error: 'kind' };
  const ex = extract(kind, raw);
  if (ex.error) return { ok: false, error: ex.error, kind };
  const total = totalFor(kind, ex);
  const root = rootOf(total);
  const planet = PLANET_BY_NUMBER[root];
  const { score, relations } = scoreRoot(root, person);
  const verdict = verdictOf(score);
  return {
    ok: true, kind, input: String(raw).trim(), digits: ex.digits, main: ex.main, letters: ex.letters,
    total, root, planet, relations, score, verdict,
    notes: notes(kind, ex, root),
    corrections: corrections(kind, ex, total, root, person, verdict),
  };
}

/** Convenience: build the person anchors from a reading object. */
export function personFromReading(r) {
  return {
    moolank: r.numbers.birth.moolank,
    bhagyank: r.numbers.birth.bhagyank,
    nameNumber: r.numbers.name ? r.numbers.name.chaldean.number : null,
  };
}

export { digitSum };
