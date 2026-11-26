# Project team and review process

These are working roles. The AI-assisted roles are personas used to structure drafting and review; **the human sign-offs below are required before treating any interpretation as authoritative.**

| Role | Owns | Status |
|---|---|---|
| Project manager | Plans each stage, reviews, approves releases | Active (AI-assisted) |
| Numerology guru | Number meanings (`lib/content.js` NUMBER_PROFILES), master and karmic numbers, Lo Shu text | **Human review needed** |
| Jyotish astrologer | Dasha, nakshatra, house logic, planet friendships, insight rules (`lib/insights.js`) | **Human review needed** |
| Tantric / Nath advisor | Mantras, rudraksha mukhi, daan, gem cautions (`PLANET_INFO`) | **Human review needed** |
| Name and sound specialist | 108-syllable table in `lib/data.js`, Latin ambiguity handling | **Human review needed** |
| Nepali language editor | All `ne` strings in `js/i18n.js` and `lib/content.js` | **Human review needed** |
| UX designer | Flow, copy length, mobile layout | Active |
| Builder and QA | Code, tests, calculation validation | Active |

## Release checklist (manager)

1. `npm test` passes; `python3 tests/validate_astro.py` passes; `python3 tests/e2e.py` and `python3 tests/paywall.py` pass.
2. Free mode shows no locks; paywall-on mode locks exactly the Deep and Guru tabs.
3. No private birth data in the repo, tests or fixtures.
4. Disclaimer present on every reading (belief system, not medical, legal or financial advice).
5. Gemstone and ritual text stays optional and cautious.
6. Guru contact in `js/config.js` filled in before public launch.

## Items to verify with humans (known open points)

- **Syllable table variants.** Table follows the common Hindi / Nepali Chu-Che-Cho-La convention (for example Shravana = Khi Khu Khe Kho). Some traditions list different syllables for a few padas.
- **Nepali patro vs Lahiri.** This app uses Lahiri ayanamsa with modern ephemeris maths. Traditional Nepali patros may use Surya Siddhanta-based calculations and can differ slightly, which can move a Moon near a nakshatra boundary. Decide which convention you want to be the default.
- **Planet friendships** (`lib/numerology.js`) use a simplified natural-relationship table and treat one-sided enmity as enmity.
- **Number to planet** follows the Indian convention (4 = Rahu, 7 = Ketu). Western systems differ.
- **Rudraksha mukhi, days, colours, gems, mantras, daan** are traditional correspondences; confirm preferred lineage versions.
- **Nepali calendar (BS) input** is not built yet: dates are entered in AD.
- **Daylight saving** is not applied automatically; users can edit the UTC offset. Nepal's historical offset (+5:30 before 1986) is handled.
- **Compatibility** is a simplified score, not full Ashtakoota matching.
