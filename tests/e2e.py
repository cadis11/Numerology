"""Headless-browser smoke test. Run: python3 tests/e2e.py  (needs playwright + chrome)
Serves the site locally, fills the form with generic sample data, walks all tabs in both languages,
and fails on console errors, page errors, or visible 'undefined' / 'NaN' / '[object'.
"""
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent.parent
shots = Path('/tmp/ankshastra_shots')
shots.mkdir(exist_ok=True)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8765', '--directory', str(root)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
problems = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        page = ctx.new_page()
        page.route('**/fonts.googleapis.com/**', lambda r: r.abort())
        page.route('**/fonts.gstatic.com/**', lambda r: r.abort())
        page.on('console', lambda m: problems.append(f'console {m.type}: {m.text}') if m.type == 'error' and 'ERR_FAILED' not in m.text else None)
        page.on('pageerror', lambda e: problems.append(f'pageerror: {e}'))
        page.goto('http://localhost:8765/index.html')
        page.fill('#f-name', 'Sanjay Sample')
        page.fill('#f-dob', '1990-06-15'); page.fill('#f-place', 'Kathmandu (NP)'); page.dispatch_event('#f-place', 'change')
        page.fill('#f-time', '08:30')
        page.screenshot(path=str(shots / '01_form.png'), full_page=True)
        page.click('button[type=submit]')
        page.wait_for_selector('#results .tabs')
        tabs = page.eval_on_selector_all('.tab', 'els => els.map(e => e.dataset.tab)')
        print('tabs:', tabs)
        for lang in ('en', 'ne'):
            if lang == 'ne':
                page.click('#lang-toggle')
                page.wait_for_timeout(200)
            for t in tabs:
                page.click(f'.tab[data-tab={t}]')
                txt = page.inner_text(f'.panel[data-panel={t}]')
                for bad in ('undefined', 'NaN', '[object', 'null'):
                    if bad in txt:
                        problems.append(f'{lang}/{t}: contains {bad!r}')
                if len(txt) < 60:
                    problems.append(f'{lang}/{t}: panel too short')
                page.screenshot(path=str(shots / f'{lang}_{t}.png'), full_page=False)
        # compatibility + guru forms (English)
        page.click('#lang-toggle')
        page.click('.tab[data-tab=compat]')
        page.fill('#cp-dob', '1992-01-03')
        page.click('#compat-form button[type=submit]')
        page.wait_for_selector('.score-n')
        print('compat score:', page.inner_text('.score-n'))
        page.screenshot(path=str(shots / 'en_compat_result.png'))
        # Devanagari name
        page.click('[data-action=reset]')
        page.fill('#f-name', 'सन्जय थापा')
        page.click('button[type=submit]')
        page.wait_for_selector('#results .tabs')
        page.click('.tab[data-tab=name]')
        print('name tab (dev):', page.inner_text('.panel[data-panel=name]')[:200].replace('\n', ' | '))
        # unknown time path
        page.click('[data-action=reset]')
        page.check('#f-notime')
        page.click('button[type=submit]')
        page.wait_for_selector('#results .tabs')
        page.click('.tab[data-tab=chart]')
        print('chart (no time):', page.inner_text('.panel[data-panel=chart]')[:160].replace('\n', ' | '))
        # validation
        page.click('[data-action=reset]')
        page.fill('#f-dob', '')
        page.click('button[type=submit]')
        print('error shown:', page.inner_text('#form-errors'))
        b.close()
finally:
    srv.terminate()

print('PROBLEMS:' if problems else 'OK, no problems', *problems, sep='\n')
sys.exit(1 if problems else 0)
