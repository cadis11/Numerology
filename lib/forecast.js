// Month-by-month "what may it feel like" forecast, built from facts already in the reading:
// Antardasha lord (the season), Mahadasha lord (the backdrop) and the personal-month number.
// Rule-based and transparent. General traditional themes, not a house-by-house prediction.

import { PLANETS, RASHIS } from './data.js';
import { HOUSE_TOPIC, HOUSE_ACTIVE, DECISIONS, CAREER_FIELDS, CAREER_ROUTE } from './houses_content.js';
import { PLANET_THEMES, MONTH_THEMES, YEAR_THEMES } from './forecast_content.js';
import { planetRelation } from './numerology.js';

const HOUSE_SCORE = { 1: 1, 2: 0, 3: 0, 4: 1, 5: 1, 6: -1, 7: 1, 8: -1, 9: 1, 10: 1, 11: 1, 12: -1 };
const DIGNITY_SCORE = { exalted: 2, own: 1, debilitated: -2 };
const PLANET_SCORE = { jupiter: 1, venus: 1, mercury: 0, moon: 0, sun: 0, mars: 0, saturn: -1, rahu: -1, ketu: -1 };
const MONTH_SCORE = { 1: 1, 2: 0, 3: 1, 4: 0, 5: 0, 6: 1, 7: -1, 8: 0, 9: -1 };
const REL_SCORE = { same: 1, friend: 1, neutral: 0, enemy: -1 };

/** Houses a planet's period activates: where it sits, what it rules, and (for nodes) its sign lord's house. */
export function activation(chart, planet) {
  const P = chart.planets?.[planet];
  if (!P) return null;
  const base = chart.baseRashi;
  const ruled = [];
  for (let n = 1; n <= 12; n++) if (RASHIS[(base + n - 1) % 12].lord === planet) ruled.push(n);
  let areas = [P.house, ...ruled];
  let via = null;
  if (planet === 'rahu' || planet === 'ketu') {
    via = RASHIS[P.rashi].lord;
    if (chart.planets[via]) areas.push(chart.planets[via].house);
  }
  areas = [...new Set(areas)];
  let score = areas.reduce((a, h) => a + HOUSE_SCORE[h], 0) + (DIGNITY_SCORE[P.dignity] || 0);
  score = Math.max(-2, Math.min(2, score));
  return { placed: P.house, ruled, via, areas, dignity: P.dignity, retro: P.retro, score };
}

const DIG = {
  exalted: { en: ' It is exalted, which strengthens its results.', ne: ' यो उच्च राशिमा छ, जसले परिणाम बलियो बनाउँछ।' },
  own: { en: ' It is in its own sign, which makes it comfortable and steady.', ne: ' यो स्वराशिमा छ, जसले यसलाई सहज र स्थिर बनाउँछ।' },
  debilitated: { en: ' It is debilitated, so results come with extra effort or strain.', ne: ' यो नीच राशिमा छ, त्यसैले परिणाम थप मेहनत वा तनावसँग आउँछ।' },
};
const RETRO = { en: ' It is retrograde, so effects often turn inward or come with delays.', ne: ' यो वक्री छ, त्यसैले असर भित्रतिर फर्किन्छ वा ढिलो आउँछ।' };
const ND = (lang, n) => (lang === 'ne' ? String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]) : String(n));

function whyText(lang, planet, act, basis) {
  const pn = PLANETS[planet][lang];
  const topic = (h) => HOUSE_TOPIC[h][lang];
  const ruled = act.ruled.length ? act.ruled.map((h) => `${ND(lang, h)} (${topic(h)})`).join('; ') : '';
  const hb = basis === 'moon' ? (lang === 'ne' ? 'चन्द्र राशिबाट गनिएको भाव' : 'house counted from your Moon sign') : (lang === 'ne' ? 'भाव' : 'house');
  let t;
  if (lang === 'ne') {
    t = `${pn} तपाईंको ${hb} ${ND(lang, act.placed)} (${topic(act.placed)}) मा छ`;
    if (ruled) t += ` र ${ruled} को स्वामी हो`;
    t += '।';
  } else {
    t = `${pn} sits in your ${hb} ${act.placed} (${topic(act.placed)})`;
    if (ruled) t += ` and rules house ${ruled}`;
    t += '.';
  }
  if (act.dignity) t += DIG[act.dignity][lang];
  if (act.retro && planet !== 'rahu' && planet !== 'ketu') t += RETRO[lang];
  return t;
}

export function buildCareer(r, lang = 'en') {
  const c = r.chart; const L = (o) => o[lang];
  const tenthRashi = (c.baseRashi + 9) % 12;
  const lord = RASHIS[tenthRashi].lord;
  const lordP = c.planets[lord];
  const inTenth = Object.entries(c.planets).filter(([, p]) => p.house === 10).map(([n]) => n);
  const fieldPlanets = [lord, ...inTenth.filter((n) => n !== lord)].slice(0, 3);
  return {
    basis: c.houseBasis, sign: RASHIS[tenthRashi][lang], lord, lordHouse: lordP.house, lordDignity: lordP.dignity,
    inTenth, route: L(CAREER_ROUTE[lordP.house]),
    fields: fieldPlanets.map((n) => ({ planet: n, text: L(CAREER_FIELDS[n]) })),
  };
}

export function buildForecast(r, lang = 'en') {
  const L = (o) => o[lang];
  const months = [];
  let prev = null;
  for (const m of r.timeMap) {
    const ad = m.antardasha; const md = m.mahadasha;
    if (!ad || !md) { months.push({ ...m, missing: true }); prev = null; continue; }
    const pt = PLANET_THEMES[ad];
    const mt = MONTH_THEMES[m.personalMonth] || MONTH_THEMES[((m.personalMonth - 1) % 9) + 1];
    const rel = planetRelation(md, ad);
    const aAd = activation(r.chart, ad); const aMd = activation(r.chart, md);
    const score = aAd.score + Math.sign(aMd.score) + MONTH_SCORE[((m.personalMonth - 1) % 9) + 1] + REL_SCORE[rel];
    const tone = score >= 4 ? 'good' : score <= 0 ? 'careful' : 'mixed';
    const majorChange = prev && prev.md !== md;
    const change = prev && prev.ad !== ad
      ? { major: Boolean(majorChange), from: PLANETS[prev.ad][lang], to: PLANETS[ad][lang], fromLabel: L(PLANET_THEMES[prev.ad].label), toLabel: L(pt.label) }
      : null;
    months.push({
      year: m.year, month: m.month, personalMonth: m.personalMonth, tone,
      planet: ad, mahadasha: md,
      headline: `${L(pt.label)} · ${L(mt.focus)}`,
      feel: L(pt.feel), career: L(pt.career), money: L(pt.money), love: L(pt.love),
      areas: aAd.areas, why: whyText(lang, ad, aAd, r.chart.houseBasis),
      areaText: aAd.areas.slice(0, 3).map((h) => ({ house: h, text: L(HOUSE_ACTIVE[h]), topic: HOUSE_TOPIC[h][lang] })),
      backdrop: aMd.areas.map((h) => HOUSE_TOPIC[h][lang].split(',')[0]).join(', '),
      good: `${L(pt.do)}; ${L(mt.do)}`,
      avoid: `${L(pt.avoid)}; ${L(mt.avoid)}`,
      change,
    });
    prev = { ad, md };
  }
  const ok = months.filter((x) => !x.missing);
  const decisions = DECISIONS.map((d) => ({
    id: d.id, name: d.name[lang],
    months: ok.filter((x) => x.tone !== 'careful' && x.areas.some((h) => d.houses.includes(h))).map((x) => ({ year: x.year, month: x.month, tone: x.tone })),
  }));
  const py = r.timeMap[0]?.personalYear;
  return {
    months,
    yearTheme: py ? L(YEAR_THEMES[py]) : null,
    best: ok.filter((x) => x.tone === 'good').map((x) => ({ year: x.year, month: x.month })),
    careful: ok.filter((x) => x.tone === 'careful').map((x) => ({ year: x.year, month: x.month })),
    decisions, career: buildCareer(r, lang),
    changes: ok.filter((x) => x.change).map((x) => ({ year: x.year, month: x.month, ...x.change })),
  };
}
