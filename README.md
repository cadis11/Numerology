# Ankshastra · अंकशास्त्र

> Working name (the generic word for numerology). Change it in `index.html`, `js/i18n.js` (`app.title`, `g.msg.subject`) and `js/config.js` (`BRAND`).

Bilingual (Nepali / English) numerology + Vedic astrology readings. Static site, no build step, all calculation runs in the browser.

**Layers**

| Tier (planned) | Features | Today |
|---|---|---|
| Free | Moolank, Bhagyank, name number, life path, personal year, Moon sign, nakshatra, ascendant, current dasha, name-sound (Naamakshar) | Free |
| Deep | Cross-system insights, 12-month time map, full dasha, Lo Shu grid, remedies, compatibility, PDF | **Free during launch** |
| 1:1 Guru | Send the reading to a real guru (WhatsApp / email) | **Free during launch** |

## Run locally

```bash
npm run dev          # serves the folder (any static server works)
npm test             # unit + i18n tests (Node 20+)
npm run validate:astro   # compares Sun/Moon/Ascendant with pyephem (pip install ephem)
python3 tests/e2e.py     # headless-browser smoke test (playwright + chrome)
python3 tests/paywall.py # checks the free/paid switch
```

## Structure

```
index.html            page shell (static i18n via data-i18n)
css/styles.css        mobile-first theme, print stylesheet
js/config.js          THE switch: PAYWALL_ENABLED, feature -> tier map, guru contact
js/access.js          hasAccess(feature) used by every tab
js/payments.js        checkout stub (see docs/GO_PAID.md)
js/i18n.js            EN / NE UI strings
js/app.js             UI
lib/numerology.js     numbers, Lo Shu, planet friendship, compatibility
lib/astro.js          Sun, Moon, Ascendant, Lahiri, nakshatra, Vimshottari dasha
lib/naamakshar.js     first-sound -> nakshatra/pada (Devanagari exact, Latin flagged if ambiguous)
lib/translit.js       Devanagari aksharas + transliteration
lib/reading.js        buildReading() / buildCompatibility(): pure + JSON-serialisable
lib/insights.js       rule-based cross-system insights (EN / NE)
lib/content.js        reading texts, remedies, disclaimer (needs guru review)
lib/data.js           names, lords, dasha constants, 108-syllable table
lib/cities.js         built-in places
tests/                unit, i18n coverage, astro validation, e2e, paywall
docs/TEAM.md          review team roles + items needing human sign-off
docs/GO_PAID.md       how to switch on paid tiers
```

## Accuracy

Sun and Moon follow Meeus series. Against pyephem the sample cases agree to under 0.012 degrees (about 1 arcminute) and the ascendant sits on the horizon within 0.005 degrees. Lahiri (Chitrapaksha) ayanamsa. See `tests/validate_astro.py`.

## Privacy

Nothing is sent to a server. The last form input is kept in `localStorage` on the device only; the footer has a "clear" button.

## Deploy

Vercel: import the repo, framework preset "Other", no build command, output directory = repo root.
