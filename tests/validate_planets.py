# Validate lib/planets.js against PyEphem (geocentric ecliptic longitude of date). Needs: pip install ephem
import ephem, json, subprocess, sys
dates = ['1960/3/5 12:00','1975/8/21 06:00','1990/5/15 04:45','1997/12/30 22:15','2005/1/9 00:00','2018/6/1 12:00','2026/11/26 12:00','2040/2/2 12:00']
bodies = {'mercury': ephem.Mercury, 'venus': ephem.Venus, 'mars': ephem.Mars, 'jupiter': ephem.Jupiter, 'saturn': ephem.Saturn}
js = "import {planetTropical,rahuTropical} from './lib/planets.js';const jds=%s;console.log(JSON.stringify(jds.map(jd=>({m:planetTropical('mercury',jd),v:planetTropical('venus',jd),a:planetTropical('mars',jd),j:planetTropical('jupiter',jd),s:planetTropical('saturn',jd),r:rahuTropical(jd)}))))"
jds = [ephem.julian_date(ephem.Date(d)) for d in dates]
out = json.loads(subprocess.check_output(['node','--input-type=module','-e', js % json.dumps(jds)]))
worst = {}
for d, o in zip(dates, out):
    ed = ephem.Date(d)
    for key, (name, cls) in zip('mvajs', bodies.items()):
        b = cls(ed); lon = float(ephem.Ecliptic(b, epoch=ed).lon) * 180 / 3.141592653589793
        diff = abs((o[key] - lon + 540) % 360 - 180); worst[name] = max(worst.get(name, 0), diff)
print({k: round(v, 3) for k, v in worst.items()})
bad = {k: v for k, v in worst.items() if v > 0.3}
print('FAIL' if bad else 'OK', bad); sys.exit(1 if bad else 0)
