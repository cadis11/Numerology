// Naamakshar: map the first sound of a name to a nakshatra and pada.
// Devanagari input is exact; Latin input can be ambiguous (dental vs retroflex t/d/n/th) and is flagged.

import { NAKSHATRAS } from './data.js';
import { isDevanagari, splitAksharas } from './translit.js';

// ---- Devanagari lookup ------------------------------------------------------
const VOWEL_KEY = { 'अ': 'अ', 'आ': 'अ', 'इ': 'ई', 'ई': 'ई', 'उ': 'ऊ', 'ऊ': 'ऊ', 'ए': 'ए', 'ऐ': 'ए', 'ओ': 'ओ', 'औ': 'ओ' };
const MATRA_KEY = { '': 'ा', 'ा': 'ा', 'ि': 'ी', 'ी': 'ी', 'ु': 'ू', 'ू': 'ू', 'े': 'े', 'ै': 'े', 'ो': 'ो', 'ौ': 'ो' };

function devKeyOfSyllable(dev) {
  // table entries: independent vowel, bare consonant (inherent a), or consonant + matra
  const [first, ...rest] = [...dev];
  if (VOWEL_KEY[first]) return VOWEL_KEY[first];
  return first + (MATRA_KEY[rest[0] || ''] || 'ा');
}

const DEV_MAP = new Map();
const LAT_MAP = new Map();
NAKSHATRAS.forEach((n) => n.syl.forEach((s, p) => {
  const dk = devKeyOfSyllable(s.dev);
  if (!DEV_MAP.has(dk)) DEV_MAP.set(dk, []);
  DEV_MAP.get(dk).push({ nakshatraIndex: n.index, pada: p + 1, syllable: s });
  if (!LAT_MAP.has(s.lat)) LAT_MAP.set(s.lat, []);
  LAT_MAP.get(s.lat).push({ nakshatraIndex: n.index, pada: p + 1, syllable: s });
}));

function devKeyOfAkshara(a) {
  if (a.other) return null;
  if (a.vowel) return VOWEL_KEY[a.vowel] || null;
  return a.cons[0] + (MATRA_KEY[a.matra] || 'ा');
}

// ---- Latin lookup ------------------------------------------------------------
const DIGRAPHS = ['chh', 'ch', 'sh', 'th', 'dh', 'bh', 'gh', 'kh', 'jh', 'ph', 'ng'];
const isLatVowel = (c) => 'aeiou'.includes(c);

function latinKey(raw) {
  let s = String(raw || '').toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
  if (!s) return null;
  let onset = DIGRAPHS.find((d) => s.startsWith(d)) || '';
  let rest;
  if (onset) {
    rest = s.slice(onset.length);
  } else if (isLatVowel(s[0])) {
    rest = s;
  } else if (s[0] === 'y' && s[1] && isLatVowel(s[1])) {
    onset = 'y'; rest = s.slice(1);
  } else if (s[0] === 'y') {
    rest = s; // y used as a vowel
  } else {
    const ch = s[0];
    const next = s[1] || '';
    if (ch === 'c') onset = 'eiy'.includes(next) && next ? 's' : 'k';
    else if (ch === 'q' || ch === 'x') onset = 'k';
    else if (ch === 'z') onset = 'j';
    else if (ch === 'w') onset = 'v';
    else if (ch === 'f') onset = 'ph';
    else onset = ch;
    rest = s.slice(1);
  }
  // skip any consonant cluster, then read the vowel run
  let i = 0;
  while (i < rest.length && !isLatVowel(rest[i]) && rest[i] !== 'y') i += 1;
  let run = '';
  while (i < rest.length && (isLatVowel(rest[i]) || rest[i] === 'y')) { run += rest[i]; i += 1; }
  let v = 'a';
  if (run) {
    if (/^(ai|ay|ei|ey)/.test(run)) v = 'e';
    else if (/^(au|aw|ou|ow)/.test(run)) v = 'o';
    else if (/^(ee|ea|ie|y)/.test(run)) v = 'i';
    else if (/^oo/.test(run)) v = 'u';
    else v = run[0] === 'y' ? 'i' : run[0];
  } else if (!onset) {
    return null;
  }
  return `${onset}${v}`;
}

// Latin keys for the vowel-initial entries are the bare vowel.
function latinLookup(key) {
  if (!key) return [];
  if (LAT_MAP.has(key)) return LAT_MAP.get(key);
  // Table lists a few consonant-only keys that carry inherent 'a' (gha, nga, chha, sha, tha, jha)
  return [];
}

function describe(candidates, sourceLabel, extra = {}) {
  const list = candidates.map((c) => ({
    nakshatraIndex: c.nakshatraIndex, pada: c.pada, lord: NAKSHATRAS[c.nakshatraIndex].lord,
    syllable: c.syllable,
  }));
  return { label: sourceLabel, candidates: list, matched: list.length > 0, ambiguous: list.length > 1, ...extra };
}

/** First-sound analysis. Returns { script, first, parts } */
export function analyzeName(name) {
  const trimmed = String(name || '').trim();
  if (!trimmed) return null;
  if (isDevanagari(trimmed)) {
    const aks = splitAksharas(trimmed).filter((a) => !a.other);
    if (!aks.length) return null;
    const parts = aks.map((a) => {
      const key = devKeyOfAkshara(a);
      return describe(DEV_MAP.get(key) || [], a.text);
    });
    return { script: 'devanagari', first: parts[0], parts };
  }
  const words = trimmed.split(/\s+/);
  const firstWord = words[0];
  const sylls = (w) => String(w).toLowerCase().normalize('NFD').replace(/[^a-z]/g, '')
    .match(/(?:chh|ch|sh|th|dh|bh|gh|kh|jh|ph|ng|[^aeiouy])*[aeiouy]+|(?:chh|ch|sh|th|dh|bh|gh|kh|jh|ph|ng|[^aeiouy])+/g) || [];
  const parts = words.flatMap((w) => sylls(w)).map((syl) => describe(latinLookup(latinKey(syl)), syl));
  const first = describe(latinLookup(latinKey(firstWord)), (sylls(firstWord)[0] || firstWord));
  return { script: 'latin', first, parts };
}
