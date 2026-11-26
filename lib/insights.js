// Turns a reading object into bilingual "cross-system" insights (the deep layer).
// Rule-based and transparent: every statement is derived from named facts in the reading.

import { PLANETS, RASHIS } from './data.js';
import { PLANET_INFO } from './content.js';
import { planetRelation } from './numerology.js';

const SOURCE_LABEL = {
  moolank: { en: 'Moolank (birth day)', ne: 'मूलाङ्क (जन्म दिन)' },
  bhagyank: { en: 'Bhagyank (full date)', ne: 'भाग्याङ्क (पूरा मिति)' },
  namank: { en: 'name number', ne: 'नामाङ्क' },
  moonNakshatraLord: { en: 'Moon nakshatra lord', ne: 'चन्द्र नक्षत्र स्वामी' },
  ascendantLord: { en: 'ascendant lord', ne: 'लग्नेश' },
  mahadasha: { en: 'current Mahadasha', ne: 'हालको महादशा' },
};

const REL = {
  same: { en: 'the same planet, so this energy is doubly emphasised', ne: 'एउटै ग्रह भएकाले यो ऊर्जा दोब्बर बलियो छ' },
  friend: { en: 'friendly planets, which support each other', ne: 'मित्र ग्रह, जसले एकअर्कालाई सहयोग गर्छन्' },
  neutral: { en: 'neutral planets: mixed but workable', ne: 'समभाव ग्रह: मिश्रित तर काम चल्ने' },
  enemy: { en: 'natural opponents: some inner tension that asks for conscious balance', ne: 'स्वाभाविक विरोधी ग्रह: केही आन्तरिक तनाव, सचेत सन्तुलन चाहिने' },
};
const TONE = { same: 'positive', friend: 'positive', neutral: 'neutral', enemy: 'caution' };

const pname = (p, lang) => PLANETS[p][lang];

export function buildInsights(r, lang = 'en') {
  const L = (o) => o[lang];
  const out = [];
  const push = (id, tone, title, text) => out.push({ id, tone, title, text });

  // 1. dominant planet
  const top = r.tally[0];
  if (top && top.count >= 2) {
    const srcs = top.sources.map((s) => L(SOURCE_LABEL[s])).join(', ');
    const theme = L(PLANET_INFO[top.planet].theme);
    push('dominant', 'positive',
      lang === 'en' ? `${pname(top.planet, 'en')} is your dominant planet` : `${pname(top.planet, 'ne')} तपाईंको प्रमुख ग्रह`,
      lang === 'en'
        ? `${pname(top.planet, 'en')} shows up ${top.count} times (${srcs}). Themes of ${theme} run strongly through your life, and this is the area to understand first.`
        : `${pname(top.planet, 'ne')} ${top.count} पटक देखिन्छ (${srcs})। ${theme} सम्बन्धी विषय तपाईंको जीवनमा बलियो रूपमा देखिन्छन्; पहिले यही क्षेत्र बुझ्नुहोस्।`);
  }

  // 2. moolank vs bhagyank
  {
    const a = r.rulers.moolank; const b = r.rulers.bhagyank;
    const rel = planetRelation(a, b);
    push('inner-outer', TONE[rel],
      lang === 'en' ? 'Your inner self and your life path' : 'तपाईंको भित्री स्वभाव र जीवन मार्ग',
      lang === 'en'
        ? `Your Moolank (${pname(a, 'en')}, how you are) and Bhagyank (${pname(b, 'en')}, where life leads you) are ${L(REL[rel])}.`
        : `तपाईंको मूलाङ्क (${pname(a, 'ne')}, तपाईं कस्तो हुनुहुन्छ) र भाग्याङ्क (${pname(b, 'ne')}, जीवनले कता लैजान्छ) — ${L(REL[rel])}।`);
  }

  // 3. current Mahadasha vs birth numbers
  if (r.rulers.mahadasha) {
    const md = r.rulers.mahadasha;
    const relM = planetRelation(md, r.rulers.moolank);
    const relB = planetRelation(md, r.rulers.bhagyank);
    const worst = [relM, relB].includes('enemy') ? 'enemy' : [relM, relB].includes('same') ? 'same' : [relM, relB].includes('friend') ? 'friend' : 'neutral';
    const ad = r.rulers.antardasha;
    push('dasha-now', TONE[worst],
      lang === 'en' ? 'The period you are in now' : 'अहिलेको कालखण्ड',
      lang === 'en'
        ? `You are in the ${pname(md, 'en')} Mahadasha${ad ? ` and ${pname(ad, 'en')} sub-period` : ''}. Against your birth numbers (${pname(r.rulers.moolank, 'en')} / ${pname(r.rulers.bhagyank, 'en')}) this is ${L(REL[worst])}. Themes of this period: ${L(PLANET_INFO[md].theme)}.`
        : `तपाईं ${pname(md, 'ne')} महादशा${ad ? ` र ${pname(ad, 'ne')} अन्तर्दशा` : ''}मा हुनुहुन्छ। जन्मअङ्क (${pname(r.rulers.moolank, 'ne')} / ${pname(r.rulers.bhagyank, 'ne')}) सँग यो ${L(REL[worst])}। यस कालखण्डका विषय: ${L(PLANET_INFO[md].theme)}।`);
  }

  // 4. personal year vs Mahadasha
  if (r.rulers.mahadasha) {
    const py = r.rulers.personalYear;
    const rel = planetRelation(py, r.rulers.mahadasha);
    push('year-tone', TONE[rel],
      lang === 'en' ? `The tone of ${r.numbers.cycles.forYear}` : `${r.numbers.cycles.forYear} को स्वर`,
      lang === 'en'
        ? `Your Personal Year ${r.numbers.cycles.year} (${pname(py, 'en')}) meets the ${pname(r.rulers.mahadasha, 'en')} Mahadasha: ${L(REL[rel])}.`
        : `तपाईंको व्यक्तिगत वर्ष ${r.numbers.cycles.year} (${pname(py, 'ne')}) र ${pname(r.rulers.mahadasha, 'ne')} महादशा: ${L(REL[rel])}।`);
  }

  // 5. name vs birth
  if (r.nameMatch) {
    const nm = r.nameMatch;
    if (nm.sameNakshatra) {
      push('name-nak', 'positive',
        lang === 'en' ? 'Your name matches your birth star' : 'तपाईंको नाम जन्म नक्षत्रसँग मिल्छ',
        lang === 'en'
          ? `Your name starts with a sound of ${r.chart.moon.nakshatra.en}, your Moon nakshatra${nm.samePada ? ', even in the same pada' : ''}. Traditionally this is considered a well-aligned name.`
          : `तपाईंको नामको पहिलो ध्वनि ${r.chart.moon.nakshatra.ne}, तपाईंको चन्द्र नक्षत्रसँग मिल्छ${nm.samePada ? ' (पाद पनि उही)' : ''}। परम्परागत रूपमा यसलाई मेल खाने नाम मानिन्छ।`);
    } else {
      const rel = nm.relationToMoonLord;
      push('name-nak', TONE[rel] === 'caution' ? 'neutral' : TONE[rel],
        lang === 'en' ? 'Your name and your birth star' : 'तपाईंको नाम र जन्म नक्षत्र',
        lang === 'en'
          ? `Your name's first sound belongs to a nakshatra ruled by ${pname(nm.nameLord, 'en')}, while your Moon nakshatra is ruled by ${pname(r.chart.moon.nakshatra.lord, 'en')}: ${L(REL[rel])}. A common name is not "wrong"; this is only one lens.`
          : `तपाईंको नामको पहिलो ध्वनि ${pname(nm.nameLord, 'ne')} स्वामी भएको नक्षत्रमा पर्छ, जबकि चन्द्र नक्षत्रको स्वामी ${pname(r.chart.moon.nakshatra.lord, 'ne')} हो: ${L(REL[rel])}। प्रचलित नाम "गलत" हुँदैन; यो एउटा दृष्टिकोण मात्र हो।`);
    }
  }

  // 6. namank vs moolank
  if (r.rulers.namank) {
    const rel = planetRelation(r.rulers.namank, r.rulers.moolank);
    push('namank', TONE[rel],
      lang === 'en' ? 'Your name number and your birth day' : 'नामाङ्क र जन्म दिन',
      lang === 'en'
        ? `Your name number ${r.numbers.name.chaldean.number} (${pname(r.rulers.namank, 'en')}) and Moolank ${r.numbers.birth.moolank} (${pname(r.rulers.moolank, 'en')}) are ${L(REL[rel])}.`
        : `तपाईंको नामाङ्क ${r.numbers.name.chaldean.number} (${pname(r.rulers.namank, 'ne')}) र मूलाङ्क ${r.numbers.birth.moolank} (${pname(r.rulers.moolank, 'ne')}) — ${L(REL[rel])}।`);
  }

  // 7. ascendant lord vs moolank
  if (r.rulers.ascendantLord) {
    const rel = planetRelation(r.rulers.ascendantLord, r.rulers.moolank);
    const asc = RASHIS[r.chart.ascendant.rashi];
    push('asc-moolank', TONE[rel],
      lang === 'en' ? 'Your rising sign and your birth day' : 'लग्न र जन्म दिन',
      lang === 'en'
        ? `Your ascendant ${asc.en} is ruled by ${pname(r.rulers.ascendantLord, 'en')}; with Moolank ruler ${pname(r.rulers.moolank, 'en')} these are ${L(REL[rel])}.`
        : `तपाईंको लग्न ${asc.ne} को स्वामी ${pname(r.rulers.ascendantLord, 'ne')} हो; मूलाङ्कका स्वामी ${pname(r.rulers.moolank, 'ne')} सँग — ${L(REL[rel])}।`);
  }

  // 8. time-uncertainty note
  if (!r.chart.timeKnown) {
    push('time-note', 'neutral',
      lang === 'en' ? 'Birth time not provided' : 'जन्म समय दिइएको छैन',
      lang === 'en'
        ? 'Without a birth time the ascendant and houses are skipped, and the Moon position is approximate (it moves about 13 degrees a day). Add your birth time for a sharper reading.'
        : 'जन्म समय बिना लग्न र भाव गणना गरिँदैन, र चन्द्रमाको स्थिति अनुमानित हुन्छ (चन्द्रमा दिनमा करिब १३ अंश सर्छ)। राम्रो पाठका लागि जन्म समय थप्नुहोस्।');
  }
  return out;
}
