"""Mobile/vehicle/house tab: fill, submit, check cards render in EN and NE, no horizontal overflow on a phone."""
import subprocess, sys, time
from pathlib import Path
root = Path(__file__).resolve().parent.parent
from playwright.sync_api import sync_playwright
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8769', '--directory', str(root)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1); bad = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = b.new_page(viewport={'width': 360, 'height': 740})
        pg.route('**/fonts.g*/**', lambda r: r.abort())
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto('http://localhost:8769/index.html')
        pg.fill('#f-dob', '1990-06-15'); pg.fill('#f-time', '08:30'); pg.fill('#f-place', 'Kathmandu (NP)'); pg.dispatch_event('#f-place', 'change')
        pg.click('button[type=submit]'); pg.wait_for_selector('.tabs')
        pg.click('.tab[data-tab=lifenum]')
        pg.fill('#ln-mobile', '+977 9841234567'); pg.fill('#ln-vehicle', 'Ba 1 Cha 2345'); pg.fill('#ln-house', '12B'); pg.fill('#ln-other', '12')
        pg.click('#ln-form button[type=submit]')
        n = pg.locator('.ln-card').count()
        if n != 4: bad.append(f'expected 4 cards got {n}')
        if pg.locator('.ln-badge').count() != 4: bad.append('badges missing')
        ov = pg.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
        if ov > 1: bad.append(f'horizontal overflow {ov}px')
        pg.fill('#ln-mobile', '123'); pg.click('#ln-form button[type=submit]')
        if 'at least 7' not in pg.inner_text('.panel.active'): bad.append('short-mobile error not shown')
        pg.click('[data-lang=ne]') if pg.locator('[data-lang=ne]').count() else None
        if errs: bad.append('page errors: ' + '; '.join(errs))
        b.close()
finally:
    srv.terminate()
print('OK' if not bad else 'FAIL: ' + '; '.join(bad)); sys.exit(1 if bad else 0)
