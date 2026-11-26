"""Validate lib/astro.js against pyephem (reference). Run: python3 tests/validate_astro.py
Requires: pip install ephem
Tolerances: Sun/Moon 0.05 deg (approx 3 arcmin), Ascendant 0.1 deg, ayanamsa cross-check 0.01 deg.
"""
import json
import math
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

import ephem

root = Path(__file__).resolve().parent
raw = subprocess.check_output(["node", str(root / "dump_cases.mjs")], text=True)
cases = json.loads(raw)


def diff(a, b):
    d = (a - b + 180) % 360 - 180
    return abs(d)


bad = 0
for c in cases:
    dt = datetime.fromtimestamp(c["utcMs"] / 1000, tz=timezone.utc)
    ed = ephem.Date(dt.strftime("%Y/%m/%d %H:%M:%S"))
    sun, moon = ephem.Sun(ed), ephem.Moon(ed)
    # apparent geocentric RA/Dec -> ecliptic of date
    s_lon = math.degrees(ephem.Ecliptic(ephem.Equatorial(sun.g_ra, sun.g_dec, epoch=ed), epoch=ed).lon) % 360
    m_lon = math.degrees(ephem.Ecliptic(ephem.Equatorial(moon.g_ra, moon.g_dec, epoch=ed), epoch=ed).lon) % 360
    # nutation in longitude is included by pyephem apparent; remove it for a mean-of-date comparison
    T = (c["jd"] - 2451545.0) / 36525
    omega = math.radians(125.04452 - 1934.136261 * T)
    L = math.radians(280.4665 + 36000.7698 * T)
    Lm = math.radians(218.3165 + 481267.8813 * T)
    dpsi = (-17.20 * math.sin(omega) - 1.32 * math.sin(2 * L) - 0.23 * math.sin(2 * Lm) + 0.21 * math.sin(2 * omega)) / 3600
    s_mean = (s_lon - dpsi) % 360
    m_mean = (m_lon - dpsi) % 360

    # Ascendant check: the ecliptic point at ascTrop should be on the horizon, in the east.
    obs = ephem.Observer()
    obs.lat, obs.lon = str(c["lat"]), str(c["lon"])
    obs.date = ed
    obs.pressure = 0
    obs.epoch = ed
    eps = math.radians(23.439291 - 0.0130042 * T)
    lam = math.radians(c["ascTrop"])
    ra = math.atan2(math.sin(lam) * math.cos(eps), math.cos(lam))
    dec = math.asin(math.sin(eps) * math.sin(lam))
    star = ephem.FixedBody()
    star._ra, star._dec, star._epoch = ra, dec, ed
    star.compute(obs)
    alt = math.degrees(star.alt)
    az = math.degrees(star.az)
    east = 0 < az < 180

    ds, dm = diff(c["sunTrop"], s_mean), diff(c["moonTrop"], m_mean)
    ok = ds < 0.05 and dm < 0.05 and abs(alt) < 0.1 and east
    bad += 0 if ok else 1
    print(f"{c['id']}: sun d={ds:.4f}  moon d={dm:.4f}  asc alt={alt:+.3f} az={az:.1f} east={east}  "
          f"nak={c['nak']} p{c['pada']}  MD={c['md']}  {'OK' if ok else 'FAIL'}")

# Lahiri ayanamsa sanity: ~23.85 at J2000, ~24.2 around 2025
ay2000 = next(c for c in cases if c["y"] == 2001)["ayanamsa"]
print(f"ayanamsa 2001-07: {ay2000:.4f} (expected about 23.87-23.90)")
if not 23.85 < ay2000 < 23.95:
    bad += 1
sys.exit(1 if bad else 0)
