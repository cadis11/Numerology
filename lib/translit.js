// Devanagari helpers: akshara splitting and a simple Devanagari -> Latin transliteration
// (used so Nepali names can feed the Latin-letter numerology tables).

export const isDevanagari = (s) => /[ऀ-ॿ]/.test(s || '');

const VOWELS = {
  'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo', 'ऋ': 'ri',
  'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au',
};
const MATRAS = {
  'ा': 'aa', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo', 'ृ': 'ri',
  'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au',
};
const CONS = {
  'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'n',
  'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'n',
  'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
  'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
  'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
  'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v',
  'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h',
};
const HALANT = '्';
const NUKTA = '़';

const isCons = (c) => c in CONS;
const isVowel = (c) => c in VOWELS;
const isMatra = (c) => c in MATRAS;
const isMark = (c) => c === 'ं' || c === 'ँ' || c === 'ः';

/**
 * Split text into aksharas. Each: { text, cons: [first, ...cluster], matra: ''|matra, vowel: ''|independent vowel }.
 * Non-Devanagari characters are returned as { text, other: true }.
 */
export function splitAksharas(str) {
  const chars = [...String(str || '').normalize('NFC').replace(/़/g, '')];
  const out = [];
  let i = 0;
  while (i < chars.length) {
    const c = chars[i];
    if (isVowel(c)) {
      let text = c; i += 1;
      while (i < chars.length && isMark(chars[i])) { text += chars[i]; i += 1; }
      out.push({ text, vowel: c, cons: [], matra: '' });
    } else if (isCons(c)) {
      const cons = [c]; let text = c; i += 1;
      while (chars[i] === HALANT && isCons(chars[i + 1] || '')) {
        text += chars[i] + chars[i + 1]; cons.push(chars[i + 1]); i += 2;
      }
      let halantEnd = false;
      let matra = '';
      if (chars[i] === HALANT) { text += chars[i]; i += 1; halantEnd = true; }
      else if (isMatra(chars[i] || '')) { matra = chars[i]; text += matra; i += 1; }
      while (i < chars.length && isMark(chars[i])) { text += chars[i]; i += 1; }
      out.push({ text, cons, matra, vowel: '', halantEnd });
    } else {
      out.push({ text: c, other: true });
      i += 1;
    }
  }
  return out;
}

/** Rough Devanagari -> Latin, with word-final schwa deletion. */
export function transliterate(str) {
  const words = String(str || '').split(/\s+/);
  return words.map((w) => {
    const aks = splitAksharas(w);
    let res = '';
    aks.forEach((a, idx) => {
      if (a.other) { res += a.text; return; }
      if (a.vowel) { res += VOWELS[a.vowel]; if (/[ंँ]/.test(a.text)) res += 'n'; return; }
      a.cons.forEach((c, k) => {
        res += CONS[c];
        if (k < a.cons.length - 1) return;
      });
      if (a.matra) res += MATRAS[a.matra];
      else if (!a.halantEnd && idx !== aks.length - 1) res += 'a';
      if (/[ंँ]/.test(a.text)) res += 'n';
      if (a.text.includes('ः')) res += 'h';
    });
    return res;
  }).join(' ');
}
