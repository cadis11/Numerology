# Responsive audit: horizontal overflow, tiny tap targets and header overlap at phone/tablet/laptop sizes, EN + NE.
import subprocess, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root = Path(__file__).resolve().parent.parent
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8771', '--directory', str(root)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
SIZES = [(320, 640), (360, 740), (390, 844), (430, 932), (600, 900), (768, 1024), (834, 1194), (1024, 768), (1280, 800), (1440, 900), (1920, 1080)]
problems = []; MIN_TAP = 40
JS_OVERFLOW = """() => { const de=document.documentElement; const out=[];
  if (de.scrollWidth > de.clientWidth + 1) out.push('page scrolls sideways by '+(de.scrollWidth-de.clientWidth)+'px');
  for (const el of document.querySelectorAll('.panel.active *, .form *, .site-header *')) {
    const r = el.getBoundingClientRect(); if (r.width===0) continue;
    if (r.right > de.clientWidth + 1 && !el.closest('.scroll') && !el.closest('.tabs')) { out.push('overflow: '+el.tagName+'.'+el.className+' right='+Math.round(r.right)); if (out.length>4) break; }
  } return out; }"""
JS_TAPS = """(min) => { const out=[]; for (const el of document.querySelectorAll('button, a.btn, .tab, input:not([type=hidden]), select, summary')) {
  const r=el.getBoundingClientRect(); if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden') continue;
  if (el.type==='checkbox') continue; if (r.height < min) out.push(el.tagName+'#'+(el.id||el.className)+' h='+Math.round(r.height)); } return out.slice(0,6); }"""
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for (w, h) in SIZES:
            ctx = b.new_context(viewport={'width': w, 'height': h}, has_touch=w < 1000, is_mobile=w < 700)
            pg = ctx.new_page(); pg.route('**/fonts.g*/**', lambda r: r.abort())
            pg.on('pageerror', lambda e: problems.append(f'{w}: pageerror {e}'))
            pg.goto('http://localhost:8771/index.html')
            pg.fill('#f-name', 'Ram Sharma'); pg.fill('#f-name-ne', 'राम शर्मा'); pg.fill('#f-dob', '1997-12-31'); pg.fill('#f-time', '04:00')
            pg.fill('#f-district', 'Kaski (Gandaki)'); pg.dispatch_event('#f-district', 'change')
            for lang in ('en', 'ne'):
                if lang == 'ne': pg.click('#lang-toggle'); pg.wait_for_timeout(150)
                o = pg.evaluate(JS_OVERFLOW); [problems.append(f'{w}x{h} {lang} form: {x}') for x in o]
                if w <= 1024: [problems.append(f'{w}x{h} {lang} form tap: {x}') for x in pg.evaluate(JS_TAPS, MIN_TAP if w < 1000 else 30)]
            pg.click('#lang-toggle'); pg.wait_for_timeout(100)
            pg.click('button[type=submit]'); pg.wait_for_selector('#results .tabs')
            tabs = pg.eval_on_selector_all('.tab', 'els => els.map(e => e.dataset.tab)')
            for lang in ('en', 'ne'):
                if lang == 'ne': pg.click('#lang-toggle'); pg.wait_for_timeout(150)
                for t in tabs:
                    pg.click(f'.tab[data-tab={t}]'); pg.wait_for_timeout(50)
                    for x in pg.evaluate(JS_OVERFLOW): problems.append(f'{w}x{h} {lang}/{t}: {x}')
            # sticky header must not cover the tab bar
            hb = pg.evaluate("() => { const h=document.querySelector('.site-header').getBoundingClientRect(); const t=document.querySelector('.tabs').getBoundingClientRect(); return [Math.round(h.bottom), Math.round(t.top)]; }")
            if hb[1] < hb[0] - 1 and pg.evaluate('window.scrollY') > 0: problems.append(f'{w}x{h}: tabs hidden under header {hb}')
            ctx.close()
finally:
    srv.terminate()
print('\n'.join(problems[:60]) if problems else 'OK: no responsive problems'); print(len(problems), 'problem(s)')
sys.exit(1 if problems else 0)
