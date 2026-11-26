import { CONFIG } from './config.js';
import { featureState, hasAccess, featureTier } from './access.js';
import { startCheckout } from './payments.js';
import { t, setLang, getLang, applyStatic, monthName } from './i18n.js';
import { CITIES, cityLabel, findCityByLabel } from '../lib/cities.js';
import { buildReading, buildCompatibility, validateInput, defaultOffset } from '../lib/reading.js';
import { DISTRICTS, districtLabel, findDistrictByLabel } from '../lib/districts.js';
import { adToBs, bsToAd, bsDaysInMonth, isValidBs, BS_MONTHS, BS_MIN, BS_MAX } from '../lib/bs.js';
import { buildForecast } from '../lib/forecast.js';
import { PLANET_BY_NUMBER } from '../lib/numerology.js';
import { KINDS, analyzeLifeNumber, personFromReading } from '../lib/lifenum.js';
import { buildInsights } from '../lib/insights.js';
import { PLANETS, RASHIS, NAKSHATRAS } from '../lib/data.js';
import {
  NUMBER_PROFILES, MASTER_NOTES, KARMIC_NOTES, LOSHU_MEANING, LOSHU_LINES, PLANET_INFO, DISCLAIMER,
} from '../lib/content.js';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SAVE_KEY = 'jm_last_input';

const TABS = ['overview', 'numbers', 'name', 'lifenum', 'chart', 'dasha', 'deep', 'loshu', 'remedies', 'compat', 'guru'];

const state = { reading: null, tab: 'overview', lastInput: null, compat: null, lifenum: null };

const L = () => getLang();
const pl = (p) => PLANETS[p][L()];
const ph = (p) => `<span class="planet planet-${p}">${esc(pl(p))}</span>`;
const fmtDate = (ms) => {
  const d = new Date(ms);
  return `${d.getDate()} ${monthName(d.getMonth())} ${d.getFullYear()}`;
};
const deg = (x) => `${Math.floor(x)}°${String(Math.round((x - Math.floor(x)) * 60)).padStart(2, '0')}'`;
const ul = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;

// ---------------------------------------------------------------- gating
function gate(featureId, innerHtml) {
  const st = featureState(featureId);
  if (st === 'locked') {
    const plan = featureTier(featureId);
    return `<div class="lock card">
      <div class="lock-icon" aria-hidden="true">🔒</div>
      <h3>${esc(t('lock.title'))}</h3>
      <p>${esc(t('lock.body'))} <strong>${esc(CONFIG.PLANS[plan].name[L()])}</strong></p>
      <button class="btn" data-action="upgrade" data-plan="${plan}">${esc(t('lock.cta'))}</button>
    </div>`;
  }
  const badge = st === 'launch-free'
    ? `<div class="badge badge-launch" title="${esc(t('badge.launch.tip'))}">✨ ${esc(t('badge.launch'))}</div>` : '';
  return badge + innerHtml;
}

// ---------------------------------------------------------------- renderers
function statCard(label, value, sub = '') {
  return `<div class="stat"><div class="stat-label">${esc(label)}</div><div class="stat-value">${value}</div>${sub ? `<div class="stat-sub">${sub}</div>` : ''}</div>`;
}

function profileBlock(n) {
  const p = NUMBER_PROFILES[n][L()];
  return `<div class="profile">
    <h4>${esc(p.title)}</h4><p>${esc(p.summary)}</p>
    <div class="cols">
      <div><h5>${esc(t('p.strengths'))}</h5>${ul(p.strengths)}</div>
      <div><h5>${esc(t('p.watch'))}</h5>${ul(p.watch)}</div>
      <div><h5>${esc(t('p.careers'))}</h5>${ul(p.careers)}</div>
    </div></div>`;
}

function renderOverview(r) {
  const b = r.numbers.birth; const c = r.chart; const nm = r.numbers.name;
  const md = r.current.mahadasha; const ad = r.current.antardasha;
  const cards = [
    statCard(t('n.moolank'), `${b.moolank}`, ph(b.moolankPlanet)),
    statCard(t('n.bhagyank'), `${b.bhagyank}`, ph(b.bhagyankPlanet)),
    nm ? statCard(t('n.namank'), `${nm.chaldean.number}`, ph(r.rulers.namank)) : '',
    statCard(t('n.lifepath'), `${b.lifePath}${b.lifePathMaster ? ' ✦' : ''}`, esc(t('n.lifepath.sub'))),
    statCard(t('c.moonsign'), esc(RASHIS[c.moon.rashi][L()]), c.certainty.rashi ? '' : `<span class="muted">${esc(t('c.approx'))}</span>`),
    statCard(t('c.nakshatra'), esc(c.moon.nakshatra[L()]), `${esc(t('c.pada'))} ${c.moon.pada}${c.certainty.pada ? '' : ' ≈'}`),
    c.ascendant ? statCard(t('c.asc'), esc(RASHIS[c.ascendant.rashi][L()]), ph(c.ascendantLord)) : statCard(t('c.asc'), '—', `<span class="muted">${esc(t('c.needtime'))}</span>`),
    md ? statCard(t('c.nowperiod'), ph(md.lord), ad ? `${esc(t('c.sub'))}: ${ph(ad.lord)}` : '') : '',
  ].join('');
  const headline = `${NUMBER_PROFILES[b.moolank][L()].title} · ${NUMBER_PROFILES[b.bhagyank][L()].title}`;
  return `<div class="card hero-card"><div class="muted">${esc(t('o.headline'))}</div><h2>${esc(headline)}</h2>
      <p>${esc(NUMBER_PROFILES[b.moolank][L()].summary)}</p></div>
    <div class="grid">${cards}</div>
    <p class="note">${esc(t('o.next'))}</p>`;
}

function renderNumbers(r) {
  const b = r.numbers.birth; const nm = r.numbers.name; const cy = r.numbers.cycles;
  const notes = [];
  [b.lifePathMaster, nm?.pythagorean.master].filter(Boolean).forEach((m) => notes.push(MASTER_NOTES[m][L()]));
  [b.karmicDay, b.karmicDate, nm?.chaldean.karmic, nm?.pythagorean.karmic].filter(Boolean)
    .filter((v, i, a) => a.indexOf(v) === i).forEach((k) => notes.push(KARMIC_NOTES[k][L()]));
  return `
    <div class="card"><h3>${esc(t('n.moolank'))}: ${b.moolank} · ${ph(b.moolankPlanet)}</h3>
      <p class="muted">${esc(t('n.moolank.exp'))}</p>${profileBlock(b.moolank)}</div>
    <div class="card"><h3>${esc(t('n.bhagyank'))}: ${b.bhagyank} · ${ph(b.bhagyankPlanet)}</h3>
      <p class="muted">${esc(t('n.bhagyank.exp'))} <span class="mono">(${b.bhagyankChain.join(' → ')})</span></p>${profileBlock(b.bhagyank)}</div>
    ${nm ? `<div class="card"><h3>${esc(t('n.namegroup'))}</h3>
      <div class="grid">
        ${statCard(t('n.namank.chaldean'), `${nm.chaldean.number}`, `${ph(r.rulers.namank)} · <span class="mono">${nm.chaldean.total}</span>`)}
        ${statCard(t('n.namank.pyth'), `${nm.pythagorean.number}`, `<span class="mono">${nm.pythagorean.total}</span>`)}
        ${statCard(t('n.soul'), `${nm.pythagorean.soulUrge}`, esc(t('n.soul.sub')))}
        ${statCard(t('n.pers'), `${nm.pythagorean.personality}`, esc(t('n.pers.sub')))}
      </div>
      <p class="muted">${esc(t('n.name.exp'))}${r.latinName && r.latinName !== r.input.nameEn ? ` <span class="mono">${esc(r.latinName)}</span>` : ''}</p></div>` : ''}
    <div class="card"><h3>${esc(t('n.cycles'))} · ${cy.forYear}</h3>
      <div class="grid">${statCard(t('n.py'), `${cy.year}`, ph(r.rulers.personalYear))}${statCard(t('n.pm'), `${cy.month}`)}${statCard(t('n.pd'), `${cy.day}`)}</div>
      <p class="muted">${esc(t('n.cycles.exp'))}</p></div>
    ${notes.length ? `<div class="card"><h3>${esc(t('n.special'))}</h3>${ul(notes)}</div>` : ''}`;
}

function candidateRows(cands) {
  return cands.map((c) => {
    return `<tr><td>${esc(c.syllable.dev)} <span class="muted">(${esc(c.syllable.lat)})</span></td><td>${esc(nakName(c.nakshatraIndex))}</td><td>${c.pada}</td><td>${ph(c.lord)}</td></tr>`;
  }).join('');
}
function nakName(i) { return NAKSHATRAS[i][L()]; }

function renderName(r) {
  if (!r.name) return `<div class="card"><p>${esc(t('nm.none'))}</p></div>`;
  const f = r.name.first;
  const table = (cands) => `<table class="tbl"><thead><tr><th>${esc(t('nm.sound'))}</th><th>${esc(t('c.nakshatra'))}</th><th>${esc(t('c.pada'))}</th><th>${esc(t('nm.lord'))}</th></tr></thead><tbody>${candidateRows(cands)}</tbody></table>`;
  const parts = r.name.parts.map((p) => `<tr><td>${esc(p.label)}</td><td>${p.matched ? p.candidates.map((c) => `${esc(nakName(c.nakshatraIndex))} ${c.pada}`).join(' / ') : '<span class="muted">—</span>'}</td></tr>`).join('');
  const match = r.nameMatch
    ? `<p class="${r.nameMatch.sameNakshatra ? 'tone-positive' : 'tone-neutral'} callout">${esc(r.nameMatch.sameNakshatra ? t('nm.match.yes') : t('nm.match.no'))}</p>` : '';
  return `<div class="card"><h3>${esc(t('nm.first'))}: “${esc(f.label)}”</h3>
      ${f.matched ? table(f.candidates) : `<p>${esc(t('nm.nomatch'))}</p>`}
      ${f.ambiguous ? `<p class="note">${esc(t('nm.ambig'))}</p>` : ''}
      ${r.name.script === 'latin' ? `<p class="note">${esc(t('nm.tip.dev'))}</p>` : ''}
      ${match}</div>
    <div class="card"><h3>${esc(t('nm.breakdown'))}</h3>
      <table class="tbl"><thead><tr><th>${esc(t('nm.sound'))}</th><th>${esc(t('c.nakshatra'))}</th></tr></thead><tbody>${parts}</tbody></table>
      <p class="muted">${esc(t('nm.breakdown.exp'))}</p></div>`;
}

const SOUTH_LAYOUT = [[11, 0, 1, 2], [10, null, null, 3], [9, null, null, 4], [8, 7, 6, 5]];

const PLANET_SHORT = { sun: { en: 'Su', ne: 'सू' }, moon: { en: 'Mo', ne: 'चं' }, mars: { en: 'Ma', ne: 'मं' }, mercury: { en: 'Me', ne: 'बु' }, jupiter: { en: 'Ju', ne: 'गु' }, venus: { en: 'Ve', ne: 'शु' }, saturn: { en: 'Sa', ne: 'श' }, rahu: { en: 'Ra', ne: 'रा' }, ketu: { en: 'Ke', ne: 'के' } };
function southChart(c) {
  const mark = {};
  const add = (rashi, label) => { (mark[rashi] = mark[rashi] || []).push(label); };
  if (c.ascendant) add(c.ascendant.rashi, t('ch.asc.short'));
  for (const [n, p] of Object.entries(c.planets)) add(p.rashi, `${PLANET_SHORT[n][L()]}${p.retro && n !== 'rahu' && n !== 'ketu' ? '*' : ''}`);
  let cells = '';
  SOUTH_LAYOUT.forEach((row, ri) => row.forEach((r, ci) => {
    if (r === null) { if (ri === 1 && ci === 1) cells += `<div class="sc-center"><span>${esc(t('ch.center'))}</span></div>`; return; }
    const isAsc = c.ascendant && c.ascendant.rashi === r;
    cells += `<div class="sc-cell${isAsc ? ' asc' : ''}"><div class="sc-sign">${esc(RASHIS[r][L()])}</div><div class="sc-marks">${(mark[r] || []).map(esc).join(' · ')}</div></div>`;
  }));
  return `<div class="south" role="img" aria-label="${esc(t('ch.title'))}">${cells}</div>`;
}

function renderChart(r) {
  const c = r.chart; const md = r.current.mahadasha; const ad = r.current.antardasha;
  const row = (label, rashi, d, house, extra = '') => `<tr><td>${esc(label)}</td><td>${esc(RASHIS[rashi][L()])}</td><td class="mono">${deg(d)}</td><td>${house ?? '—'}</td><td>${extra}</td></tr>`;
  const warn = [];
  if (!c.timeKnown) warn.push(t('ch.warn.notime'));
  else if (!c.certainty.nakshatra) warn.push(t('ch.warn.nak'));
  return `<div class="card"><h3>${esc(t('ch.title'))}</h3>
      ${southChart(c)}
      <div class="scroll"><table class="tbl"><thead><tr><th></th><th>${esc(t('ch.sign'))}</th><th>${esc(t('ch.degree'))}</th><th>${esc(t('ch.house'))}</th><th>${esc(t('nm.lord'))}</th></tr></thead><tbody>
        ${c.ascendant ? row(t('c.asc'), c.ascendant.rashi, c.ascendant.degreeInSign, 1, ph(c.ascendantLord)) : ''}
        ${Object.entries(c.planets).map(([n, p]) => row(pl(n) + (p.retro && n !== 'rahu' && n !== 'ketu' ? ' (' + t('ch.retro') + ')' : '') + (p.dignity ? ' · ' + t('ch.dig.' + p.dignity) : ''), p.rashi, p.degreeInSign, p.house, ph(RASHIS[p.rashi].lord))).join('')}
      </tbody></table></div>
      <div class="grid">${statCard(t('c.nakshatra'), esc(c.moon.nakshatra[L()]), `${esc(t('c.pada'))} ${c.moon.pada} · ${ph(c.moon.nakshatra.lord)}`)}</div>
      ${warn.map((w) => `<p class="note">${esc(w)}</p>`).join('')}
      <p class="muted">${esc(t('ch.method'))} ${c.ayanamsa.toFixed(2)}° · ${esc(t('ch.nodes.note'))}</p></div>
    ${md ? `<div class="card"><h3>${esc(t('c.nowperiod'))}</h3>
      <p><strong>${ph(md.lord)}</strong> ${esc(t('d.mahadasha'))} · ${fmtDate(md.startMs)} – ${fmtDate(md.endMs)}</p>
      ${ad ? `<p>${esc(t('c.sub'))}: <strong>${ph(ad.lord)}</strong> · ${fmtDate(ad.startMs)} – ${fmtDate(ad.endMs)}</p>` : ''}
      <p class="muted">${esc(t('ch.dasha.exp'))}</p></div>` : ''}`;
}

function renderForecast(r) {
  const f = buildForecast(r, L());
  const mn = (x) => `${esc(monthName(x.month - 1))} ${x.year}`;
  const list = (arr) => arr.length ? arr.map(mn).join(', ') : esc(t('fc.none'));
  const row = (k, v) => v ? `<div class="fc-row"><span class="fc-k">${esc(t(k))}</span><span>${esc(v)}</span></div>` : '';
  const cards = f.months.filter((m) => !m.missing).map((m, i) => `<details class="fc-month tone-${m.tone}"${i === 0 ? ' open' : ''}>
      <summary><span class="fc-m">${esc(monthName(m.month - 1))} ${m.year}</span><span class="fc-h">${esc(m.headline)}</span><span class="fc-badge fc-${m.tone}">${esc(t('fc.tone.' + m.tone))}</span></summary>
      ${m.change ? `<p class="fc-change"><strong>${esc(t('fc.change'))}:</strong> ${esc(t('fc.shift').replace('{a}', m.change.fromLabel).replace('{b}', m.change.toLabel))}${m.change.major ? ' ' + esc(t('fc.major')) : ''}</p>` : ''}
      ${row('fc.why', m.why)}
      ${m.areaText.length ? `<div class="fc-row"><span class="fc-k">${esc(t('fc.areas'))}</span>${m.areaText.map((a) => `<span>${esc(a.text)}</span>`).join('')}</div>` : ''}
      ${m.backdrop ? row('fc.back', m.backdrop) : ''}
      ${row('fc.feel', m.feel)}${row('fc.career', m.career)}${row('fc.money', m.money)}${row('fc.love', m.love)}${row('fc.good', m.good)}${row('fc.avoid', m.avoid)}
    </details>`).join('');
  const cr = f.career;
  const careerCard = `<div class="card"><h3>${esc(t('fc.career.title'))}</h3>
    <p>${esc(t('fc.career.sign').replace('{sign}', cr.sign).replace('{lord}', pl(cr.lord)).replace('{h}', cr.lordHouse).replace('{route}', cr.route))}</p>
    ${cr.inTenth.length ? `<p>${esc(t('fc.career.in10').replace('{list}', cr.inTenth.map(pl).join(', ')))}</p>` : ''}
    <h4>${esc(t('fc.career.fields'))}</h4><ul>${cr.fields.map((x) => `<li><strong>${esc(pl(x.planet))}:</strong> ${esc(x.text)}</li>`).join('')}</ul>
    <p class="muted">${esc(t('fc.career.tip'))}</p></div>`;
  const decCard = `<div class="card"><h3>${esc(t('fc.dec.title'))}</h3>
    ${f.decisions.map((d) => `<div class="fc-row"><span class="fc-k">${esc(d.name)}</span><span>${d.months.length ? d.months.map(mn).join(', ') : esc(t('fc.dec.none'))}</span></div>`).join('')}</div>`;
  const nobt = !r.chart.ascendant ? `<p class="note">${esc(t('fc.nobirthtime'))}</p>` : '';
  return `${careerCard}${decCard}<div class="card"><h3>${esc(t('fc.title'))}</h3>${nobt}
    ${f.yearTheme ? `<p><strong>${esc(t('fc.year'))}:</strong> ${esc(f.yearTheme)}</p>` : ''}
    <p><strong>${esc(t('fc.best'))}:</strong> ${list(f.best)}</p>
    <p><strong>${esc(t('fc.careful'))}:</strong> ${list(f.careful)}</p>
    ${cards}
    <p class="note">${esc(t('fc.note'))}</p></div>`;
}

function renderDasha(r) {
  const now = r.generatedAt;
  const md = r.current.mahadasha;
  const rows = r.chart.dasha.map((d) => `<tr class="${md && d.startMs === md.startMs ? 'now' : ''}"><td>${ph(d.lord)}</td><td>${d.years}</td><td>${fmtDate(d.startMs)}</td><td>${fmtDate(d.endMs)}</td></tr>`).join('');
  const ads = md ? md.antardashas.map((a) => `<tr class="${now >= a.startMs && now < a.endMs ? 'now' : ''}"><td>${ph(a.lord)}</td><td>${fmtDate(a.startMs)}</td><td>${fmtDate(a.endMs)}</td></tr>`).join('') : '';
  const tm = r.timeMap.map((m) => `<tr class="${m.changed ? 'changed' : ''}"><td>${esc(monthName(m.month - 1))} ${m.year}</td><td>${m.personalMonth}</td><td>${m.mahadasha ? ph(m.mahadasha) : '—'} / ${m.antardasha ? ph(m.antardasha) : '—'}</td><td>${m.changed ? '↻ ' + esc(t('d.changed')) : ''}</td></tr>`).join('');
  return `${renderForecast(r)}<div class="card"><h3>${esc(t('fc.tech'))} · ${esc(t('d.timemap'))}</h3>
      <div class="scroll"><table class="tbl"><thead><tr><th>${esc(t('d.month'))}</th><th>${esc(t('n.pm'))}</th><th>${esc(t('d.period'))}</th><th></th></tr></thead><tbody>${tm}</tbody></table></div>
      <p class="muted">${esc(t('d.timemap.exp'))}</p></div>
    ${md ? `<div class="card"><h3>${esc(t('d.antar'))} · ${ph(md.lord)}</h3>
      <div class="scroll"><table class="tbl"><thead><tr><th>${esc(t('c.sub'))}</th><th>${esc(t('d.from'))}</th><th>${esc(t('d.to'))}</th></tr></thead><tbody>${ads}</tbody></table></div></div>` : ''}
    <div class="card"><h3>${esc(t('d.life'))}</h3>
      <div class="scroll"><table class="tbl"><thead><tr><th>${esc(t('d.mahadasha'))}</th><th>${esc(t('d.years'))}</th><th>${esc(t('d.from'))}</th><th>${esc(t('d.to'))}</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}

function renderDeep(r) {
  const ins = buildInsights(r, L());
  const max = Math.max(...r.tally.map((x) => x.count), 1);
  const bars = r.tally.map((x) => `<div class="bar-row"><div class="bar-label">${ph(x.planet)}</div><div class="meter"><span style="width:${(x.count / max) * 100}%"></span></div><div class="bar-n">${x.count}</div></div>`).join('');
  return `<div class="card"><h3>${esc(t('x.tally'))}</h3>${bars}<p class="muted">${esc(t('x.tally.exp'))}</p></div>
    ${ins.map((i) => `<div class="card insight tone-${i.tone}"><h4>${esc(i.title)}</h4><p>${esc(i.text)}</p></div>`).join('')}
    <p class="note">${esc(t('x.note'))}</p>`;
}

function renderLoshu(r) {
  const g = r.numbers.loShu;
  const cell = (n) => {
    const c = g.counts[n];
    return `<div class="ls-cell${c ? '' : ' empty'}"><div class="ls-n">${n}</div><div class="ls-c">${c ? String(n).repeat(c) : '·'}</div></div>`;
  };
  const meaning = (n) => `<li><strong>${n}</strong> ${esc(LOSHU_MEANING[n][L()])}</li>`;
  return `<div class="card"><h3>${esc(t('ls.title'))}</h3>
      <div class="loshu">${g.layout.flat().map(cell).join('')}</div>
      <p class="muted">${esc(t('ls.exp'))}</p></div>
    <div class="card"><h3>${esc(t('ls.missing'))}</h3>
      ${g.missing.length ? `<ul>${g.missing.map(meaning).join('')}</ul>` : `<p>${esc(t('ls.none'))}</p>`}
      <p class="muted">${esc(t('ls.missing.exp'))}</p></div>
    ${g.repeated.length ? `<div class="card"><h3>${esc(t('ls.repeated'))}</h3><ul>${g.repeated.map(meaning).join('')}</ul></div>` : ''}
    <div class="card"><h3>${esc(t('ls.lines'))}</h3>
      ${g.complete.length ? ul(g.complete.map((k) => LOSHU_LINES[k][L()])) : `<p>${esc(t('ls.nolines'))}</p>`}</div>`;
}

function renderRemedies(r) {
  const order = [];
  const add = (p) => { if (p && !order.includes(p)) order.push(p); };
  r.tally.filter((x) => x.count >= 2).forEach((x) => add(x.planet));
  add(r.rulers.moolank); add(r.rulers.bhagyank); add(r.rulers.mahadasha);
  const planets = order.slice(0, 4);
  const card = (p) => {
    const i = PLANET_INFO[p];
    return `<div class="card remedy"><h3>${ph(p)}</h3>
      <dl>
        <dt>${esc(t('rm.day'))}</dt><dd>${esc(i.day[L()])}</dd>
        <dt>${esc(t('rm.colors'))}</dt><dd>${esc(i.colors[L()])}</dd>
        <dt>${esc(t('rm.mantra'))}</dt><dd lang="sa">${esc(i.mantra)}<br><span class="muted">${esc(i.mantraLat)}</span></dd>
        <dt>${esc(t('rm.daan'))}</dt><dd>${esc(i.daan[L()])}</dd>
        <dt>${esc(t('rm.rudraksha'))}</dt><dd>${i.rudraksha.join(' / ')} ${esc(t('rm.mukhi'))}</dd>
        <dt>${esc(t('rm.gem'))}</dt><dd>${esc(i.gem[L()])}</dd>
      </dl></div>`;
  };
  return `<p class="note">${esc(t('rm.intro'))}</p>${planets.map(card).join('')}
    ${CONFIG.RUDRAKSHA_SHOP_URL ? `<a class="btn" href="${esc(CONFIG.RUDRAKSHA_SHOP_URL)}" target="_blank" rel="noopener">${esc(t('rm.shop'))}</a>` : ''}
    <p class="note">${esc(DISCLAIMER[L()])}</p>`;
}

function renderCompat() {
  const res = state.compat;
  let out = '';
  if (res) {
    const rel = t(`cp.rel.${res.moon.relation}`);
    out = `<div class="card"><h3>${esc(t('cp.result'))}</h3>
      <div class="score"><div class="score-n">${res.score}<small>/100</small></div></div>
      <ul>
        <li>${esc(t('n.moolank'))}: ${ph(res.numerology.detail[0].p1)} + ${ph(res.numerology.detail[0].p2)} → ${esc(t(`rel.${res.numerology.detail[0].relation}`))}</li>
        <li>${esc(t('n.bhagyank'))}: ${ph(res.numerology.detail[1].p1)} + ${ph(res.numerology.detail[1].p2)} → ${esc(t(`rel.${res.numerology.detail[1].relation}`))}</li>
        <li>${esc(t('c.moonsign'))}: ${esc(RASHIS[res.moon.rashiA][L()])} + ${esc(RASHIS[res.moon.rashiB][L()])} → ${esc(rel)}</li>
      </ul>
      ${res.moon.uncertain ? `<p class="note">${esc(t('cp.uncertain'))}</p>` : ''}
      <p class="muted">${esc(t('cp.exp'))}</p></div>`;
  }
  return `<form class="card" id="compat-form" novalidate>
      <h3>${esc(t('cp.title'))}</h3><p class="muted">${esc(t('cp.intro'))}</p>
      <label>${esc(t('f.dob'))}<input type="date" id="cp-dob" required></label>
      <label>${esc(t('f.time'))}<input type="time" id="cp-time"></label>
      <button class="btn" type="submit">${esc(t('cp.go'))}</button>
    </form>${out}`;
}

function summaryText(r) {
  const b = r.numbers.birth; const c = r.chart;
  return [
    `${t('g.msg.name')}: ${r.input.name || '-'}`,
    `${t('f.dob')}: ${r.input.year}-${String(r.input.month).padStart(2, '0')}-${String(r.input.day).padStart(2, '0')}`,
    `${t('n.moolank')}: ${b.moolank} · ${t('n.bhagyank')}: ${b.bhagyank}`,
    `${t('c.nakshatra')}: ${c.moon.nakshatra[L()]} (${c.moon.pada})`,
    c.ascendant ? `${t('c.asc')}: ${RASHIS[c.ascendant.rashi][L()]}` : '',
  ].filter(Boolean).join('\n');
}

function renderGuru(r) {
  const topics = ['career', 'relationship', 'health', 'name', 'timing', 'spiritual'];
  return `<form class="card" id="guru-form" novalidate>
      <h3>${esc(t('g.title'))}</h3><p>${esc(t('g.intro'))}</p>
      <label>${esc(t('g.topic'))}<select id="g-topic">${topics.map((k) => `<option value="${k}">${esc(t(`g.topic.${k}`))}</option>`).join('')}</select></label>
      <label>${esc(t('g.when'))}<input type="text" id="g-when" placeholder="${esc(t('g.when.ph'))}"></label>
      <label>${esc(t('g.contact'))}<input type="text" id="g-contact" placeholder="${esc(t('g.contact.ph'))}"></label>
      <label>${esc(t('g.question'))}<textarea id="g-question" rows="3"></textarea></label>
      <pre class="mono summary">${esc(summaryText(r))}</pre>
      <button class="btn" type="submit">${esc(CONFIG.GURU.whatsapp ? t('g.send.wa') : t('g.send.mail'))}</button>
      <p class="muted">${esc(t('g.free'))}</p>
    </form>`;
}


function lifenumCard(k, a) {
  if (!a.ok) return `<div class="card"><h3>${esc(t(`ln.${k}`))}</h3><p class="note">${esc(t(`ln.err.${a.error}`))}</p></div>`;
  const c = a.corrections;
  const rel = a.relations.map((x) => `<li>${esc(t(`ln.who.${x.who}`))}: ${ph(x.planet)} (${x.number}) → ${esc(t(`rel.${x.relation}`))}</li>`).join('');
  const picks = (o) => o.picks.map((p) => {
    const lead = o.type === 'lastDigit' ? `<strong>${p.digit}</strong>` : o.type === 'suffix' ? `<strong>${esc(a.main)}${p.letter}</strong>` : '';
    return `<li>${lead ? lead + ' ' + esc(t('ln.fix.root')) + ' ' : ''}<strong>${p.root}</strong> ${ph(PLANET_BY_NUMBER[p.root])}</li>`;
  }).join('');
  const opts = c.options.map((o) => {
    if (o.type === 'choose' && k === 'vehicle') return `<p>${esc(t('ln.fix.vehicle'))}</p><ul class="chips">${picks(o)}</ul>`;
    return `<p>${esc(t(`ln.fix.${o.type === 'lastDigit' ? 'lastDigit' : o.type === 'suffix' ? 'suffix' : 'choose'}`))}</p><ul class="chips">${picks(o)}</ul>`;
  }).join('');
  const fix = c.needed ? `${opts}
      <p><strong>${esc(t('ln.remedy'))}</strong>: ${ph(c.remedy.planet)} · ${esc(t('ln.color'))}: ${esc(c.remedy.colors[L()])} · ${esc(t('ln.day'))}: ${esc(c.remedy.day[L()])}<br>${esc(t('ln.mantra'))}: ${esc(L() === 'ne' ? c.remedy.mantra : c.remedy.mantraLat)}</p>`
    : `<p>${esc(t('ln.fix.ok'))}</p>`;
  return `<div class="card ln-card ln-${a.verdict}">
    <h3>${esc(t(`ln.${k}`))}: <span class="mono">${esc(a.input)}</span></h3>
    <div class="ln-badge ln-b-${a.verdict}">${esc(t(`ln.verdict.${a.verdict}`))}</div>
    <p>${esc(t('ln.total'))} <strong>${a.total}</strong> → ${esc(t('ln.root'))} <strong>${a.root}</strong> · ${ph(a.planet)}${a.letters ? ` <span class="muted">(${esc(t('ln.letters'))}: ${esc(a.letters)})</span>` : ''}</p>
    <h4>${esc(t('ln.vs'))}</h4><ul>${rel}</ul>
    ${a.notes.map((n) => `<p class="muted">${esc(n[L()])}</p>`).join('')}
    <h4>${esc(t('ln.fix'))}</h4>
    <p class="muted">${esc(t('ln.targets'))}: ${c.targets.map((x) => `<strong>${x.root}</strong> ${ph(x.planet)}`).join(' · ')}</p>
    ${fix}
  </div>`;
}

function renderLifenum(r) {
  const saved = state.lifenum || {};
  const person = personFromReading(r);
  const cards = KINDS.filter((k) => (saved[k] || '').trim()).map((k) => lifenumCard(k, analyzeLifeNumber(k, saved[k], person))).join('');
  const fields = KINDS.map((k) => `<label>${esc(t(`ln.${k}`))}<input type="text" id="ln-${k}" inputmode="${k === 'mobile' ? 'tel' : 'text'}" autocomplete="off" maxlength="30" value="${esc(saved[k] || '')}" placeholder="${esc(t(`ln.ph.${k}`))}"></label>`).join('');
  return `<form class="card" id="ln-form" novalidate>
      <h3>${esc(t('ln.title'))}</h3><p class="muted">${esc(t('ln.intro'))}</p>
      ${fields}
      <button class="btn" type="submit">${esc(t('ln.go'))}</button>
      <p class="muted">🔒 ${esc(t('ln.privacy'))}</p>
    </form>${cards}<p class="muted">${esc(t('ln.note'))}</p>`;
}

// ---------------------------------------------------------------- results shell
const RENDER = {
  overview: renderOverview, numbers: renderNumbers, name: renderName, chart: renderChart,
  dasha: renderDasha, deep: renderDeep, loshu: renderLoshu, remedies: renderRemedies,
  compat: renderCompat, guru: renderGuru, lifenum: renderLifenum,
};

function placeText(i) {
  const d = findDistrictByLabel(i.district || ''); const c = findCityByLabel(i.place || '');
  return [c ? cityLabel(c, L()) : i.place, d ? d[L()] : i.district].filter(Boolean).join(' · ');
}
function bornLine(r) {
  const i = r.input; const b = adToBs(i.year, i.month, i.day);
  return `<div class="muted">${esc(t('r.born'))}: ${esc(adText({ year: i.year, month: i.month, day: i.day }))} AD${b ? ' · ' + esc(bsText(b)) + ' BS' : ''}</div>${placeText(i) ? `<div class="muted">${esc(placeText(i))}</div>` : ''}`;
}
function syncHeaderHeight() {
  const h = document.querySelector('.site-header');
  if (h) document.documentElement.style.setProperty('--header-h', `${Math.round(h.getBoundingClientRect().height)}px`);
}
function renderResults() {
  const r = state.reading;
  const box = $('#results');
  if (!r) { box.hidden = true; box.innerHTML = ''; afterRender(); return; }
  box.hidden = false;
  const tabs = TABS.map((id) => {
    const st = featureState(id);
    const mark = st === 'locked' ? ' 🔒' : st === 'launch-free' ? ' ✨' : '';
    return `<button class="tab${state.tab === id ? ' active' : ''}" role="tab" data-tab="${id}" aria-selected="${state.tab === id}">${esc(t(`tab.${id}`))}${mark}</button>`;
  }).join('');
  const panels = TABS.map((id) => {
    const html = gate(id, RENDER[id](r));
    return `<section class="panel${state.tab === id ? ' active' : ''}" role="tabpanel" data-panel="${id}"><h2 class="print-title">${esc(t(`tab.${id}`))}</h2>${html}</section>`;
  }).join('');
  const printBtn = hasAccess('print')
    ? `<button class="btn ghost" data-action="print">🖨 ${esc(t('r.print'))}${featureState('print') === 'launch-free' ? ' ✨' : ''}</button>` : '';
  box.innerHTML = `<div class="results-head"><div><div class="muted">${esc(t('r.for'))}</div><h2>${esc(r.input.name || t('r.you'))}</h2>${bornLine(r)}</div>
      <div class="head-actions">${printBtn}<button class="btn ghost" data-action="reset">${esc(t('r.new'))}</button></div></div>
    <nav class="tabs" role="tablist" aria-label="${esc(t('r.sections'))}">${tabs}</nav>${panels}
    <p class="disclaimer">${esc(DISCLAIMER[L()])}</p>`;
  afterRender();
}
function afterRender() {
  $('#main').classList.toggle('has-results', Boolean(state.reading));
  const tabs = $('#results .tabs'); const active = tabs && tabs.querySelector('.tab.active');
  if (tabs && active) tabs.scrollLeft = Math.max(0, active.offsetLeft - (tabs.clientWidth - active.offsetWidth) / 2);
  syncHeaderHeight();
}

// ---------------------------------------------------------------- AD / BS date input
const MODE_KEY = 'jm_dobmode';
const npDigits = (v) => (L() === 'ne' ? String(v).replace(/\d/g, (d) => '०१२३४५६७८९'[d]) : String(v));
const bsText = (b) => `${npDigits(b.day)} ${BS_MONTHS[b.month - 1][L()]} ${npDigits(b.year)}`;
const adText = (a) => `${npDigits(a.day)} ${monthName(a.month - 1)} ${npDigits(a.year)}`;
function getMode() { try { return localStorage.getItem(MODE_KEY) === 'bs' ? 'bs' : 'ad'; } catch { return 'ad'; } }
function fillBsMonths() {
  const sel = $('#f-bsm'); const cur = sel.value;
  sel.innerHTML = `<option value=""></option>` + BS_MONTHS.map((m, i) => `<option value="${i + 1}">${esc(m[L()])}</option>`).join('');
  sel.value = cur;
}
function fillBsDays() {
  const y = parseInt($('#f-bsy').value, 10); const m = parseInt($('#f-bsm').value, 10);
  const sel = $('#f-bsd'); const cur = sel.value;
  const n = (y >= BS_MIN && y <= BS_MAX && m) ? bsDaysInMonth(y, m) : 32;
  sel.innerHTML = `<option value=""></option>` + Array.from({ length: n }, (_, i) => `<option value="${i + 1}">${npDigits(i + 1)}</option>`).join('');
  sel.value = cur && parseInt(cur, 10) <= n ? cur : '';
}
function readAdInput() {
  const v = $('#f-dob').value; if (!v) return null;
  const [y, m, d] = v.split('-').map(Number); return { year: y, month: m, day: d };
}
function updateConv() {
  const out = $('#dob-conv'); const mode = getMode();
  if (mode === 'ad') {
    const a = readAdInput(); const b = a && adToBs(a.year, a.month, a.day);
    out.textContent = !a ? '' : b ? `${t('f.conv.bs')} ${bsText(b)}` : t('f.bs.range');
  } else {
    const y = parseInt($('#f-bsy').value, 10); const m = parseInt($('#f-bsm').value, 10); const d = parseInt($('#f-bsd').value, 10);
    if (!y && !m && !d) { out.textContent = ''; return; }
    const a = isValidBs(y, m, d) ? bsToAd(y, m, d) : null;
    out.textContent = a ? `${t('f.conv.ad')} ${adText(a)}` : (y && (y < BS_MIN || y > BS_MAX) ? t('f.bs.range') : '');
  }
}
function bsFieldsFromAd() {
  const a = readAdInput(); const b = a && adToBs(a.year, a.month, a.day);
  $('#f-bsy').value = b ? b.year : ''; fillBsDays();
  $('#f-bsm').value = b ? b.month : ''; fillBsDays(); $('#f-bsd').value = b ? b.day : '';
}
function bsChanged() {
  fillBsDays();
  const y = parseInt($('#f-bsy').value, 10); const m = parseInt($('#f-bsm').value, 10); const d = parseInt($('#f-bsd').value, 10);
  const a = isValidBs(y, m, d) ? bsToAd(y, m, d) : null;
  $('#f-dob').value = a ? `${a.year}-${String(a.month).padStart(2, '0')}-${String(a.day).padStart(2, '0')}` : '';
  updateConv();
  $('#f-dob').dispatchEvent(new Event('change'));
}
function setMode(mode, persist = true) {
  if (persist) { try { localStorage.setItem(MODE_KEY, mode); } catch { /* ignore */ } }
  const bs = mode === 'bs';
  $('#mode-ad').classList.toggle('on', !bs); $('#mode-bs').classList.toggle('on', bs);
  $('#mode-ad').setAttribute('aria-pressed', String(!bs)); $('#mode-bs').setAttribute('aria-pressed', String(bs));
  $('#f-dob').hidden = bs; $('#bs-fields').hidden = !bs;
  if (bs) bsFieldsFromAd();
  updateConv();
}

// ---------------------------------------------------------------- form
function readForm() {
  const name = $('#f-name').value.trim();
  const nameNe = $('#f-name-ne').value.trim();
  const dob = $('#f-dob').value;
  const timeKnown = !$('#f-notime').checked;
  const time = $('#f-time').value;
  const [y, m, d] = dob ? dob.split('-').map(Number) : [NaN, NaN, NaN];
  const [hh, mm] = time ? time.split(':').map(Number) : [NaN, NaN];
  return {
    name, nameNe, year: y, month: m, day: d, timeKnown,
    hour: timeKnown ? hh : 12, minute: timeKnown ? mm : 0,
    offsetHours: parseFloat($('#f-offset').value), lat: parseFloat($('#f-lat').value), lon: parseFloat($('#f-lon').value),
    place: $('#f-place').value.trim(), district: $('#f-district').value.trim(),
  };
}

function showErrors(errors) {
  const box = $('#form-errors');
  if (!errors.length) { box.hidden = true; box.textContent = ''; return; }
  box.hidden = false;
  box.textContent = errors.map((e) => t(`err.${e}`)).join(' ');
}

/** City wins if given (more specific); otherwise the district headquarters; otherwise leave the fields as they are. */
function applyPlace() {
  const city = findCityByLabel($('#f-place').value);
  const dist = findDistrictByLabel($('#f-district').value);
  const src = city ? { lat: city.lat, lon: city.lon, country: city.country, offset: city.offset, name: cityLabel(city, L()) }
    : dist ? { lat: dist.lat, lon: dist.lon, country: 'NP', offset: 5.75, name: `${dist.hq}, ${dist[L()]}` } : null;
  const note = $('#place-hint');
  if (!src) { if (note) note.textContent = t('f.place.hint'); return; }
  $('#f-lat').value = src.lat; $('#f-lon').value = src.lon;
  const y = parseInt(($('#f-dob').value || '').slice(0, 4), 10);
  const off = Number.isFinite(y) ? defaultOffset(src.country, y) : null;
  $('#f-offset').value = off ?? src.offset;
  if (note) note.textContent = `${t('f.place.used')} ${src.name} (${Number(src.lat).toFixed(2)}°, ${Number(src.lon).toFixed(2)}°)`;
}

function populateCities() {
  $('#cities').innerHTML = CITIES.map((c) => `<option value="${esc(cityLabel(c, L()))}"></option>`).join('');
  $('#districts').innerHTML = DISTRICTS.map((d) => `<option value="${esc(districtLabel(d, L()))}"></option>`).join('');
}

function saveInput(i) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(i)); } catch { /* ignore */ }
}
function restoreInput() {
  try {
    const i = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!i) return;
    $('#f-name').value = i.name || '';
    $('#f-name-ne').value = i.nameNe || '';
    if (Number.isInteger(i.year)) $('#f-dob').value = `${i.year}-${String(i.month).padStart(2, '0')}-${String(i.day).padStart(2, '0')}`;
    bsFieldsFromAd(); updateConv();
    $('#f-notime').checked = i.timeKnown === false;
    if (i.timeKnown !== false && Number.isInteger(i.hour)) $('#f-time').value = `${String(i.hour).padStart(2, '0')}:${String(i.minute).padStart(2, '0')}`;
    $('#f-place').value = i.place || ''; $('#f-district').value = i.district || '';
    ['offset', 'lat', 'lon'].forEach((k) => { const v = i[k === 'offset' ? 'offsetHours' : k]; if (Number.isFinite(v)) $(`#f-${k}`).value = v; });
    syncTimeField();
  } catch { /* ignore */ }
}

function syncTimeField() { $('#f-time').disabled = $('#f-notime').checked; }

function onSubmit(ev) {
  ev.preventDefault();
  const input = readForm();
  const errors = validateInput(input);
  showErrors(errors);
  if (errors.length) return;
  saveInput(input);
  state.lastInput = input;
  state.compat = null;
  state.lifenum = null;
  state.reading = buildReading(input, new Date());
  state.tab = 'overview';
  renderResults();
  $('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---------------------------------------------------------------- events
function onResultsClick(ev) {
  const tab = ev.target.closest('[data-tab]');
  if (tab) {
    state.tab = tab.dataset.tab; renderResults();
    const top = $('#results').getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 57) - 8;
    if (window.scrollY > top) window.scrollTo({ top, behavior: 'auto' });
    return;
  }
  const act = ev.target.closest('[data-action]');
  if (!act) return;
  if (act.dataset.action === 'print') window.print();
  if (act.dataset.action === 'reset') { state.reading = null; renderResults(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  if (act.dataset.action === 'upgrade') startCheckout(act.dataset.plan);
}

function onResultsSubmit(ev) {
  const form = ev.target;
  if (form.id === 'compat-form') {
    ev.preventDefault();
    const dob = $('#cp-dob').value; const time = $('#cp-time').value;
    if (!dob) return;
    const [y, m, d] = dob.split('-').map(Number);
    const [hh, mm] = time ? time.split(':').map(Number) : [12, 0];
    const a = state.lastInput;
    const b = { year: y, month: m, day: d, hour: hh, minute: mm, timeKnown: Boolean(time), offsetHours: a.offsetHours };
    state.compat = buildCompatibility(a, b);
    renderResults();
  }
  if (form.id === 'ln-form') {
    ev.preventDefault();
    state.lifenum = Object.fromEntries(KINDS.map((k) => [k, ($(`#ln-${k}`).value || '').slice(0, 30)]));
    renderResults();
    return;
  }
  if (form.id === 'guru-form') {
    ev.preventDefault();
    const topic = t(`g.topic.${$('#g-topic').value}`);
    const msg = `${t('g.msg.hello')}\n${t('g.topic')}: ${topic}\n${t('g.when')}: ${$('#g-when').value}\n${t('g.contact')}: ${$('#g-contact').value}\n${t('g.question')}: ${$('#g-question').value}\n\n${summaryText(state.reading)}`;
    const url = CONFIG.GURU.whatsapp
      ? `https://wa.me/${CONFIG.GURU.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`
      : `mailto:${CONFIG.GURU.email}?subject=${encodeURIComponent(t('g.msg.subject'))}&body=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener');
  }
}

function relabelPlace() {
  const c = findCityByLabel($('#f-place').value); if (c) $('#f-place').value = cityLabel(c, L());
  const d = findDistrictByLabel($('#f-district').value); if (d) $('#f-district').value = districtLabel(d, L());
  applyPlace();
}

function rerenderAll() {
  applyStatic();
  fillBsMonths(); fillBsDays(); bsFieldsFromAd(); updateConv();
  relabelPlace();
  populateCities();
  renderResults();
}

function init() {
  applyStatic();
  syncHeaderHeight();
  if ('ResizeObserver' in window) new ResizeObserver(syncHeaderHeight).observe(document.querySelector('.site-header'));
  window.addEventListener('resize', syncHeaderHeight);
  populateCities();
  fillBsMonths(); fillBsDays();
  restoreInput();
  setMode(getMode(), false);
  $('#mode-ad').addEventListener('click', () => setMode('ad'));
  $('#mode-bs').addEventListener('click', () => setMode('bs'));
  $('#f-bsy').addEventListener('input', bsChanged); $('#f-bsm').addEventListener('change', bsChanged); $('#f-bsd').addEventListener('change', bsChanged);
  $('#f-dob').addEventListener('input', () => { if (getMode() === 'ad') { bsFieldsFromAd(); updateConv(); } });
  $('#lang-toggle').addEventListener('click', () => { setLang(L() === 'en' ? 'ne' : 'en'); rerenderAll(); });
  $('#f-notime').addEventListener('change', syncTimeField);
  $('#f-place').addEventListener('change', applyPlace);
  $('#f-district').addEventListener('change', applyPlace);
  $('#f-dob').addEventListener('change', applyPlace);
  $('#clear-saved').addEventListener('click', () => {
    try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
    $('#reading-form').reset(); state.reading = null; renderResults(); bsFieldsFromAd(); updateConv();
    applyPlace();
  });
  $('#reading-form').addEventListener('submit', onSubmit);
  $('#results').addEventListener('click', onResultsClick);
  $('#results').addEventListener('submit', onResultsSubmit);
  applyPlace();
}

init();
