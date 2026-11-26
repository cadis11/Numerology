"""Verifies the paywall switch: with PAYWALL_ENABLED=true deep/guru tabs lock and free tabs stay open;
with false (shipping default) nothing is locked. Run: python3 tests/paywall.py"""
import subprocess, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
root = Path(__file__).resolve().parent.parent
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8768', '--directory', str(root)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
bad = []
def run(enabled):
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = b.new_context(viewport={'width': 390, 'height': 844}).new_page()
        pg.route('**/fonts.g*/**', lambda r: r.abort())
        if enabled:
            def patch(route):
                body = route.fetch().text().replace('PAYWALL_ENABLED: false', 'PAYWALL_ENABLED: true')
                route.fulfill(body=body, content_type='application/javascript')
            pg.route('**/js/config.js', patch)
        pg.goto('http://localhost:8768/index.html')
        pg.fill('#f-dob', '1990-06-15'); pg.fill('#f-time', '08:30')
        pg.fill('#f-place', 'Kathmandu (NP)'); pg.dispatch_event('#f-place', 'change')
        pg.click('button[type=submit]'); pg.wait_for_selector('.tabs')
        res = {}
        for t in ['overview', 'numbers', 'name', 'lifenum', 'chart', 'dasha', 'deep', 'loshu', 'remedies', 'compat', 'guru']:
            pg.click(f'.tab[data-tab={t}]')
            res[t] = pg.locator(f'.panel[data-panel={t}] .lock').count() > 0
        b.close()
        return res
try:
    off = run(False); on = run(True)
finally:
    srv.terminate()
free = ['overview', 'numbers', 'name', 'chart']
locked = ['lifenum', 'dasha', 'deep', 'loshu', 'remedies', 'compat', 'guru']
for t in off:
    if off[t]: bad.append(f'default mode: {t} is locked')
for t in free:
    if on[t]: bad.append(f'paywall on: free tab {t} locked')
for t in locked:
    if not on[t]: bad.append(f'paywall on: {t} NOT locked')
print('default:', off); print('paywall on:', on)
print('OK' if not bad else 'FAIL: ' + '; '.join(bad))
sys.exit(1 if bad else 0)
