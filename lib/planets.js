// Mercury..Saturn geocentric longitudes from JPL approximate Keplerian elements
// (E.M. Standish, valid 1800-2050 AD; error well under 0.2 degree), plus the mean lunar node (Rahu/Ketu).
// Used for sign/house/nakshatra placement, not for exact degree-level work.

const RAD = Math.PI / 180;
const norm = (x) => ((x % 360) + 360) % 360;

// [a, da, e, de, I, dI, L, dL, wbar, dwbar, node, dnode] per Julian century from J2000
const EL = {
  mercury: [0.38709927, 0.00000037, 0.20563593, 0.00001906, 7.00497902, -0.00594749, 252.25032350, 149472.67411175, 77.45779628, 0.16047689, 48.33076593, -0.12534081],
  venus: [0.72333566, 0.00000390, 0.00677672, -0.00004107, 3.39467605, -0.00078890, 181.97909950, 58517.81538729, 131.60246718, 0.00268329, 76.67984255, -0.27769418],
  earth: [1.00000261, 0.00000562, 0.01671123, -0.00004392, -0.00001531, -0.01294668, 100.46457166, 35999.37244981, 102.93768193, 0.32327364, 0, 0],
  mars: [1.52371034, 0.00001847, 0.09339410, 0.00007882, 1.84969142, -0.00813131, -4.55343205, 19140.30268499, -23.94362959, 0.44441088, 49.55953891, -0.29257343],
  jupiter: [5.20288700, -0.00011607, 0.04838624, -0.00013253, 1.30439695, -0.00183714, 34.39644051, 3034.74612775, 14.72847983, 0.21252668, 100.47390909, 0.20469106],
  saturn: [9.53667594, -0.00125060, 0.05386179, -0.00050991, 2.48599187, 0.00193609, 49.95424423, 1222.49362201, 92.59887831, -0.41897216, 113.66242448, -0.28867794],
};

function helio(name, T) {
  const k = EL[name];
  const a = k[0] + k[1] * T; const e = k[2] + k[3] * T; const I = (k[4] + k[5] * T) * RAD;
  const L = k[6] + k[7] * T; const wbar = k[8] + k[9] * T; const node = (k[10] + k[11] * T) * RAD;
  const w = (wbar - (k[10] + k[11] * T)) * RAD;
  const M = norm(L - wbar) * RAD;
  let E = M + e * Math.sin(M);
  for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const xp = a * (Math.cos(E) - e); const yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const cw = Math.cos(w); const sw = Math.sin(w); const cn = Math.cos(node); const sn = Math.sin(node); const ci = Math.cos(I);
  return [
    (cw * cn - sw * sn * ci) * xp + (-sw * cn - cw * sn * ci) * yp,
    (cw * sn + sw * cn * ci) * xp + (-sw * sn + cw * cn * ci) * yp,
  ];
}

/** Geocentric TROPICAL ecliptic longitude of date (degrees) for mercury|venus|mars|jupiter|saturn. */
export function planetTropical(name, jd) {
  const T = (jd - 2451545.0) / 36525;
  const [px, py] = helio(name, T);
  const [ex, ey] = helio('earth', T);
  const lonJ2000 = Math.atan2(py - ey, px - ex) / RAD;
  return norm(lonJ2000 + 1.396971 * T + 0.0003086 * T * T); // general precession to date
}

/** Mean lunar ascending node (Rahu), tropical degrees. Ketu is +180. */
export function rahuTropical(jd) {
  const T = (jd - 2451545.0) / 36525;
  return norm(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T);
}

/** True if the planet is moving backwards (retrograde) at jd. */
export function isRetrograde(name, jd) {
  const d = (planetTropical(name, jd + 0.5) - planetTropical(name, jd - 0.5) + 540) % 360 - 180;
  return d < 0;
}
