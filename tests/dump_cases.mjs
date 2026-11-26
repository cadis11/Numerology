// Emits our computed values for a set of generic test cases as JSON (compared against pyephem in validate_astro.py).
import { computeChart, julianDay, moonTropical, sunTropical, lahiriAyanamsa, ascendantTropical, localToUtcMs } from '../lib/astro.js';

const cases = [
  { id: 'a', y: 1985, m: 3, d: 14, hh: 6, mm: 30, off: 5.5, lat: 27.7172, lon: 85.324 },
  { id: 'b', y: 1992, m: 11, d: 2, hh: 22, mm: 15, off: 5.75, lat: 28.2096, lon: 83.9856 },
  { id: 'c', y: 2001, m: 7, d: 19, hh: 13, mm: 5, off: 0, lat: 51.5072, lon: -0.1276 },
  { id: 'd', y: 1975, m: 1, d: 1, hh: 0, mm: 10, off: -5, lat: 40.7128, lon: -74.006 },
  { id: 'e', y: 2010, m: 9, d: 30, hh: 17, mm: 45, off: 8, lat: 29.0792, lon: 119.6474 },
  { id: 'f', y: 1960, m: 5, d: 23, hh: 3, mm: 0, off: 5.5, lat: 25.3176, lon: 82.9739 },
  { id: 'g', y: 2023, m: 12, d: 25, hh: 9, mm: 20, off: 10, lat: -33.8688, lon: 151.2093 },
];

const out = cases.map((c) => {
  const ms = localToUtcMs(c.y, c.m, c.d, c.hh, c.mm, c.off);
  const jd = julianDay(ms);
  const chart = computeChart({ year: c.y, month: c.m, day: c.d, hour: c.hh, minute: c.mm, offsetHours: c.off, lat: c.lat, lon: c.lon });
  return {
    ...c, utcMs: ms, jd,
    ayanamsa: lahiriAyanamsa(jd),
    sunTrop: sunTropical(jd), moonTrop: moonTropical(jd),
    ascTrop: ascendantTropical(jd, c.lat, c.lon),
    moonSid: chart.moon.longitude, nak: chart.moon.nakshatra.en, pada: chart.moon.pada,
    ascSid: chart.ascendant?.longitude ?? null,
    md: chart.dasha[0].lord,
  };
});
console.log(JSON.stringify(out));
