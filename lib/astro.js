// Sidereal (Lahiri) chart engine: Sun, Moon, Ascendant, nakshatra, Vimshottari dasha.
// Meeus low-precision series (Moon: main periodic terms; accuracy about 1 arcminute).
// Pure functions, no DOM, so it can run in the browser or behind a Vercel API route.

import { DASHA_ORDER, DASHA_YEARS, NAKSHATRAS, RASHIS } from './data.js';
import { planetTropical, rahuTropical, isRetrograde } from './planets.js';

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const norm = (x) => ((x % 360) + 360) % 360;
const sin = (d) => Math.sin(d * RAD);
const cos = (d) => Math.cos(d * RAD);

export const NAK_SPAN = 360 / 27; // 13.3333 deg
export const PADA_SPAN = NAK_SPAN / 4; // 3.3333 deg
const DAY_MS = 86400000;
const YEAR_DAYS = 365.25;

export function julianDay(utcMs) {
  return utcMs / DAY_MS + 2440587.5;
}
const centuries = (jd) => (jd - 2451545.0) / 36525;

/** Lahiri (Chitrapaksha) mean ayanamsa, degrees. */
export function lahiriAyanamsa(jd) {
  const T = centuries(jd);
  return 23.853056 + (5028.796195 * T + 1.1054348 * T * T) / 3600;
}

export function sunTropical(jd) {
  const T = centuries(jd);
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M)
    + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
  return norm(L0 + C - 0.00569); // aberration; nutation omitted (cancels against mean ayanamsa)
}

// [D, M, M', F, coefficient in 1e-6 deg]
const MOON_TERMS = [
  [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618],
  [0, 1, 0, 0, -185116], [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066],
  [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758], [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720],
  [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528], [0, 0, 1, -2, 10980],
  [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888],
  [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036],
  [2, 0, 2, 0, 3994], [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689],
  [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390], [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236],
  [0, 1, 2, 0, -2120], [0, 2, 0, 0, -2069], [2, -2, -1, 0, 2048], [2, 0, 1, -2, -1773],
  [2, 0, 0, 2, -1595], [4, -1, -1, 0, 1215], [0, 0, 2, 2, -1110], [3, 0, -1, 0, -892],
  [2, 1, 1, 0, -810], [4, -1, -2, 0, 759], [0, 2, -1, 0, -713], [2, 2, -1, 0, -700],
  [2, 1, -2, 0, 691], [2, -1, 0, -2, 596], [4, 0, 1, 0, 549], [0, 0, 4, 0, 537],
  [4, -1, 0, 0, 520], [1, 0, -2, 0, -487], [2, 1, 0, -2, -399], [0, 0, 2, -2, -381],
  [1, 1, 1, 0, 351], [3, 0, -2, 0, -340], [4, 0, -3, 0, 330], [2, -1, 2, 0, 327],
  [0, 2, 1, 0, -323], [1, 1, -1, 0, 299], [2, 0, 3, 0, 294],
];

export function moonTropical(jd) {
  const T = centuries(jd);
  const Lp = norm(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
  const D = norm(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
  const M = norm(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
  const Mp = norm(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
  const F = norm(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T);
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  let sum = 0;
  for (const [d, m, mp, f, c] of MOON_TERMS) {
    const arg = d * D + m * M + mp * Mp + f * F;
    sum += c * sin(arg) * (Math.abs(m) === 1 ? E : Math.abs(m) === 2 ? E * E : 1);
  }
  const A1 = 119.75 + 131.849 * T;
  const A2 = 53.09 + 479264.290 * T;
  sum += 3958 * sin(A1) + 1962 * sin(Lp - F) + 318 * sin(A2);
  return norm(Lp + sum / 1e6);
}

export function obliquity(jd) {
  const T = centuries(jd);
  return 23.439291 - 0.0130042 * T - 1.64e-7 * T * T;
}

/** Tropical ascendant longitude in degrees. lat/lon in degrees (east positive). */
export function ascendantTropical(jd, latDeg, lonDeg) {
  const T = centuries(jd);
  const gmst = norm(280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T - (T * T * T) / 38710000);
  const lst = norm(gmst + lonDeg);
  const eps = obliquity(jd);
  const y = cos(lst);
  const x = -(sin(lst) * cos(eps) + Math.tan(latDeg * RAD) * sin(eps));
  return norm(Math.atan2(y, x) * DEG);
}

export const toSidereal = (trop, jd) => norm(trop - lahiriAyanamsa(jd));
export const rashiIndex = (lon) => Math.floor(norm(lon) / 30);

export function nakshatraOf(siderealLon) {
  const l = norm(siderealLon);
  const index = Math.floor(l / NAK_SPAN);
  const within = l - index * NAK_SPAN;
  return { index, pada: Math.floor(within / PADA_SPAN) + 1, fraction: within / NAK_SPAN, nakshatra: NAKSHATRAS[index] };
}

/** Birth moment as UTC ms from local civil time and a UTC offset in hours. */
export function localToUtcMs(y, m, d, hh, mm, offsetHours) {
  return Date.UTC(y, m - 1, d, hh, mm, 0) - offsetHours * 3600000;
}

/** Vimshottari timeline starting from the birth Mahadasha, for `count` mahadashas. */
export function dashaTimeline(moonSidereal, birthMs, count = 10) {
  const { nakshatra, fraction } = nakshatraOf(moonSidereal);
  const startIdx = DASHA_ORDER.indexOf(nakshatra.lord);
  const firstYears = DASHA_YEARS[nakshatra.lord];
  let cursor = birthMs - fraction * firstYears * YEAR_DAYS * DAY_MS;
  const list = [];
  for (let i = 0; i < count; i++) {
    const lord = DASHA_ORDER[(startIdx + i) % 9];
    const years = DASHA_YEARS[lord];
    const start = cursor;
    const end = start + years * YEAR_DAYS * DAY_MS;
    list.push({ lord, years, startMs: start, endMs: end, antardashas: antardashas(lord, start) });
    cursor = end;
  }
  return list;
}

function antardashas(mdLord, mdStartMs) {
  const idx = DASHA_ORDER.indexOf(mdLord);
  const mdYears = DASHA_YEARS[mdLord];
  let cursor = mdStartMs;
  const out = [];
  for (let i = 0; i < 9; i++) {
    const lord = DASHA_ORDER[(idx + i) % 9];
    const years = (mdYears * DASHA_YEARS[lord]) / 120;
    const start = cursor;
    const end = start + years * YEAR_DAYS * DAY_MS;
    out.push({ lord, years, startMs: start, endMs: end });
    cursor = end;
  }
  return out;
}

export function dashaAt(timeline, ms) {
  const md = timeline.find((d) => ms >= d.startMs && ms < d.endMs) || null;
  const ad = md ? md.antardashas.find((a) => ms >= a.startMs && ms < a.endMs) || null : null;
  return { md, ad };
}

// Sign indices: 0 Aries ... 11 Pisces. Traditional exaltation / own signs (nodes omitted: schools differ).
const EXALT = { sun: 0, moon: 1, mars: 9, mercury: 5, jupiter: 3, venus: 11, saturn: 6 };
const OWN = { sun: [4], moon: [3], mars: [0, 7], mercury: [2, 5], jupiter: [8, 11], venus: [1, 6], saturn: [9, 10] };
export function dignityOf(planet, rashi) {
  if (EXALT[planet] === undefined) return null;
  if (EXALT[planet] === rashi) return 'exalted';
  if ((EXALT[planet] + 6) % 12 === rashi) return 'debilitated';
  if (OWN[planet].includes(rashi)) return 'own';
  return null;
}

/**
 * Full chart. Input: { year, month, day, hour, minute, offsetHours, lat, lon, timeKnown }.
 * When the birth time is unknown we use local noon, skip the ascendant and report certainty flags.
 */
export function computeChart(input) {
  const { year, month, day, offsetHours, lat, lon } = input;
  const timeKnown = input.timeKnown !== false;
  const hour = timeKnown ? input.hour : 12;
  const minute = timeKnown ? input.minute : 0;
  const ms = localToUtcMs(year, month, day, hour, minute, offsetHours);
  const jd = julianDay(ms);
  const ay = lahiriAyanamsa(jd);

  const sunSid = norm(sunTropical(jd) - ay);
  const moonSid = norm(moonTropical(jd) - ay);
  const moonInfo = nakshatraOf(moonSid);

  let certainty = { nakshatra: true, pada: true, rashi: true };
  if (!timeKnown) {
    const a = norm(moonTropical(julianDay(localToUtcMs(year, month, day, 0, 0, offsetHours))) - lahiriAyanamsa(jd));
    const b = norm(moonTropical(julianDay(localToUtcMs(year, month, day, 23, 59, offsetHours))) - lahiriAyanamsa(jd));
    const na = nakshatraOf(a); const nb = nakshatraOf(b);
    certainty = {
      nakshatra: na.index === nb.index,
      pada: na.index === nb.index && na.pada === nb.pada,
      rashi: rashiIndex(a) === rashiIndex(b),
    };
  }

  let asc = null;
  if (timeKnown && Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) < 66) {
    const ascSid = toSidereal(ascendantTropical(jd, lat, lon), jd);
    asc = { longitude: ascSid, rashi: rashiIndex(ascSid), degreeInSign: ascSid % 30 };
  }
  const houseOf = (lonDeg) => (asc ? ((rashiIndex(lonDeg) - asc.rashi + 12) % 12) + 1 : null);

  const timeline = dashaTimeline(moonSid, ms, 10);

  // All nine grahas. Houses are whole-sign from the ascendant; with no birth time they are counted
  // from the Moon sign instead (Chandra lagna), flagged by houseBasis.
  const houseBasis = asc ? 'lagna' : 'moon';
  const baseRashi = asc ? asc.rashi : rashiIndex(moonSid);
  const sidOf = { sun: sunSid, moon: moonSid, rahu: norm(rahuTropical(jd) - ay) };
  for (const n of ['mercury', 'venus', 'mars', 'jupiter', 'saturn']) sidOf[n] = norm(planetTropical(n, jd) - ay);
  sidOf.ketu = norm(sidOf.rahu + 180);
  const planets = {};
  for (const [name, lonDeg] of Object.entries(sidOf)) {
    const r = rashiIndex(lonDeg); const nk = nakshatraOf(lonDeg);
    planets[name] = {
      longitude: lonDeg, rashi: r, degreeInSign: lonDeg % 30,
      house: ((r - baseRashi + 12) % 12) + 1,
      nakshatraIndex: nk.index, pada: nk.pada,
      retro: name === 'rahu' || name === 'ketu' ? true : (name === 'sun' || name === 'moon' ? false : isRetrograde(name, jd)),
      dignity: dignityOf(name, r),
    };
  }

  return {
    birthMs: ms, jd, ayanamsa: ay, timeKnown, certainty,
    sun: { longitude: sunSid, rashi: rashiIndex(sunSid), degreeInSign: sunSid % 30, house: houseOf(sunSid) },
    moon: {
      longitude: moonSid, rashi: rashiIndex(moonSid), degreeInSign: moonSid % 30, house: houseOf(moonSid),
      nakshatra: moonInfo.nakshatra, nakshatraIndex: moonInfo.index, pada: moonInfo.pada,
    },
    ascendant: asc,
    ascendantLord: asc ? RASHIS[asc.rashi].lord : null,
    planets, houseBasis, baseRashi,
    dasha: timeline,
  };
}
