// Month-by-month "what may it feel like" forecast, built from facts already in the reading:
// Antardasha lord (the season), Mahadasha lord (the backdrop) and the personal-month number.
// Rule-based and transparent. General traditional themes, not a house-by-house prediction.

import { PLANETS } from './data.js';
import { PLANET_THEMES, MONTH_THEMES, YEAR_THEMES } from './forecast_content.js';
import { planetRelation } from './numerology.js';

const PLANET_SCORE = { jupiter: 1, venus: 1, mercury: 0, moon: 0, sun: 0, mars: 0, saturn: -1, rahu: -1, ketu: -1 };
const MONTH_SCORE = { 1: 1, 2: 0, 3: 1, 4: 0, 5: 0, 6: 1, 7: -1, 8: 0, 9: -1 };
const REL_SCORE = { same: 1, friend: 1, neutral: 0, enemy: -1 };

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
    const score = PLANET_SCORE[ad] + MONTH_SCORE[((m.personalMonth - 1) % 9) + 1] + REL_SCORE[rel];
    const tone = score >= 3 ? 'good' : score <= -1 ? 'careful' : 'mixed';
    const majorChange = prev && prev.md !== md;
    const change = prev && prev.ad !== ad
      ? { major: Boolean(majorChange), from: PLANETS[prev.ad][lang], to: PLANETS[ad][lang], fromLabel: L(PLANET_THEMES[prev.ad].label), toLabel: L(pt.label) }
      : null;
    months.push({
      year: m.year, month: m.month, personalMonth: m.personalMonth, tone,
      planet: ad, mahadasha: md,
      headline: `${L(pt.label)} · ${L(mt.focus)}`,
      feel: L(pt.feel), career: L(pt.career), money: L(pt.money), love: L(pt.love),
      good: `${L(pt.do)}; ${L(mt.do)}`,
      avoid: `${L(pt.avoid)}; ${L(mt.avoid)}`,
      change,
    });
    prev = { ad, md };
  }
  const ok = months.filter((x) => !x.missing);
  const py = r.timeMap[0]?.personalYear;
  return {
    months,
    yearTheme: py ? L(YEAR_THEMES[py]) : null,
    best: ok.filter((x) => x.tone === 'good').map((x) => ({ year: x.year, month: x.month })),
    careful: ok.filter((x) => x.tone === 'careful').map((x) => ({ year: x.year, month: x.month })),
    changes: ok.filter((x) => x.change).map((x) => ({ year: x.year, month: x.month, ...x.change })),
  };
}
