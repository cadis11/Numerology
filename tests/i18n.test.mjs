// Every t('key') used in app.js / index.html must exist in both English and Nepali.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// i18n.js touches localStorage/navigator at import time: stub for Node.
globalThis.localStorage = { getItem: () => null, setItem: () => {} };
const { DICT } = await import('../js/i18n.js');

const app = fs.readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

const staticKeys = new Set();
for (const m of app.matchAll(/\bt\('([^']+)'\)/g)) staticKeys.add(m[1]);
for (const m of html.matchAll(/data-i18n(?:-ph)?="([^"]+)"/g)) staticKeys.add(m[1]);

const dynamic = [
  ['tab.', ['overview', 'numbers', 'name', 'chart', 'dasha', 'deep', 'loshu', 'remedies', 'compat', 'guru']],
  ['err.', ['date', 'time', 'place', 'offset']],
  ['g.topic.', ['career', 'relationship', 'health', 'name', 'timing', 'spiritual']],
  ['cp.rel.', ['same', 'adjacent', 'good', 'neutral', 'excellent', 'challenging', 'opposite']],
  ['rel.', ['same', 'friend', 'neutral', 'enemy']],
];
dynamic.forEach(([p, list]) => list.forEach((k) => staticKeys.add(p + k)));

test('all used keys exist in both languages', () => {
  const missing = [];
  for (const k of staticKeys) {
    if (!(k in DICT.en)) missing.push(`en:${k}`);
    if (!(k in DICT.ne)) missing.push(`ne:${k}`);
  }
  assert.deepEqual(missing, []);
});

test('both dictionaries have identical key sets', () => {
  const en = Object.keys(DICT.en).sort(); const ne = Object.keys(DICT.ne).sort();
  assert.deepEqual(en.filter((k) => !ne.includes(k)), []);
  assert.deepEqual(ne.filter((k) => !en.includes(k)), []);
});

test('number content complete in both languages', async () => {
  const { NUMBER_PROFILES, PLANET_INFO } = await import('../lib/content.js');
  for (let n = 1; n <= 9; n++) for (const l of ['en', 'ne']) {
    const p = NUMBER_PROFILES[n][l];
    assert.ok(p.title && p.summary && p.strengths.length === 3 && p.watch.length === 3 && p.careers.length === 4, `${n}/${l}`);
  }
  assert.equal(Object.keys(PLANET_INFO).length, 9);
});
