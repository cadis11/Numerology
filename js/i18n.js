// UI strings (English / Nepali). Nepali wording is a first draft for the Nepali editor to review.
const LANG_KEY = 'jm_lang';

const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ne: ['जनवरी', 'फेब्रुअरी', 'मार्च', 'अप्रिल', 'मे', 'जुन', 'जुलाई', 'अगस्ट', 'सेप्टेम्बर', 'अक्टोबर', 'नोभेम्बर', 'डिसेम्बर'],
};

const D = {
  en: {
    'app.title': 'Ankjyoti · Numerology & Vedic Astrology',
    'app.tagline': 'Know your numbers. Know your path.',
    'hero.title': 'Your birth number, name and stars, read together',
    'hero.sub': 'Free numerology (Moolank, Bhagyank, name number) with Vedic chart, nakshatra and name-sound analysis. Nepali and English.',
    'hero.privacy': 'Your details are calculated on your device and are not sent anywhere.',
    'f.title': 'Start your reading',
    'f.name': 'Name in English',
    'f.name.ph': 'e.g. Ram Sharma',
    'f.nameNe': 'Name in Nepali',
    'f.nameNe.ph': 'e.g. राम शर्मा',
    'f.optional': '(optional)',
    'f.name.hint': 'Fill either one or both. The Nepali name gives the most exact name-sound result.',
    'f.dob': 'Date of birth', 'f.mode.ad': '(Gregorian)', 'f.mode.bs': '(Nepali)', 'f.bs.y': 'Year (BS)', 'f.bs.m': 'Month', 'f.bs.d': 'Day', 'f.conv.ad': 'In AD (English calendar):', 'f.conv.bs': 'In BS (Nepali calendar):', 'f.bs.range': 'BS dates are supported from 1976 to 2084 (AD 1919 to 2028).', 'r.born': 'Born',
    'f.time': 'Time of birth',
    'f.notime': 'I do not know my birth time',
    'f.place': 'Birth city / town', 'f.district': 'Birth district (Nepal)', 'f.district.ph': 'e.g. Kaski, Jhapa, Dolakha', 'f.place.hint': 'Fill the city, the district, or both. With both, the city is used for the exact location; with only a district, its headquarters is used.', 'f.place.used': 'Location used:',
    'f.place.ph': 'Start typing a city',
    'f.advanced': 'Other place or custom values',
    'f.offset': 'UTC offset (hours, e.g. 5.75)',
    'f.lat': 'Latitude',
    'f.lon': 'Longitude (east +)',
    'f.submit': 'Show my reading',
    'f.offset.hint': 'Nepal used UTC+5:30 before 1986 and UTC+5:45 after. Daylight saving is not applied automatically; adjust the offset if it applied at your birth.',
    'how.1.t': 'Free reading', 'how.1.d': 'Birth numbers, name number, Moon sign, nakshatra and your current period.',
    'how.2.t': 'Deep reading', 'how.2.d': 'Cross-system insights, 12-month time map, Lo Shu grid, remedies and compatibility.',
    'how.3.t': '1:1 Guru', 'how.3.d': 'Send your reading to a real guru for a personal session.',
    'foot.free': 'Everything is free during launch.',
    'foot.privacy': 'Calculations run in your browser. Nothing is uploaded.',
    'foot.clear': 'Clear saved details on this device',
    'lang.toggle': 'नेपाली',

    'tab.overview': 'Overview', 'tab.numbers': 'Numbers', 'tab.name': 'Name', 'tab.chart': 'Chart', 'tab.dasha': 'Time map',
    'tab.deep': 'Deep reading', 'tab.loshu': 'Lo Shu', 'tab.remedies': 'Remedies', 'tab.compat': 'Compatibility', 'tab.guru': '1:1 Guru',
    'r.for': 'Reading for', 'r.you': 'You', 'r.new': 'New reading', 'r.print': 'Save / print PDF', 'r.sections': 'Reading sections',

    'badge.launch': 'Free during launch', 'badge.launch.tip': 'This is part of the Deep tier, free for a limited time.',
    'lock.title': 'This is part of a paid reading', 'lock.body': 'Unlock with:', 'lock.cta': 'Unlock',

    'o.headline': 'Your headline', 'o.next': 'Open the other tabs for the full reading. Tabs marked ✨ are deeper layers that are free during launch.',
    'n.moolank': 'Moolank', 'n.bhagyank': 'Bhagyank', 'n.namank': 'Name number', 'n.lifepath': 'Life path', 'n.lifepath.sub': 'Pythagorean',
    'n.moolank.exp': 'Birth-day number: how you are, your core nature.',
    'n.bhagyank.exp': 'Full-date number: where life tends to lead you.',
    'n.namegroup': 'Your name numbers', 'n.namank.chaldean': 'Name number (Chaldean)', 'n.namank.pyth': 'Name number (Pythagorean)',
    'n.soul': 'Soul urge', 'n.soul.sub': 'From the vowels', 'n.pers': 'Personality', 'n.pers.sub': 'From the consonants',
    'n.name.exp': 'Chaldean is used in Indian numerology; Pythagorean is the Western system. Letters used:',
    'n.cycles': 'Your cycles', 'n.py': 'Personal year', 'n.pm': 'Personal month', 'n.pd': 'Personal day',
    'n.cycles.exp': 'Cycles move from 1 to 9. Use them as a rhythm for planning, not as fixed predictions.',
    'n.special': 'Special numbers in your reading',
    'p.strengths': 'Strengths', 'p.watch': 'Watch for', 'p.careers': 'Suited fields',

    'c.moonsign': 'Moon sign', 'c.nakshatra': 'Nakshatra', 'c.pada': 'Pada', 'c.asc': 'Ascendant (Lagna)',
    'c.nowperiod': 'Current period', 'c.sub': 'Sub-period', 'c.approx': 'approximate', 'c.needtime': 'needs birth time',
    'ch.title': 'Your birth chart (Lahiri, whole-sign)', 'ch.sign': 'Sign', 'ch.degree': 'Degree', 'ch.house': 'House',
    'ch.sun': 'Sun', 'ch.moon': 'Moon', 'ch.asc.short': 'Asc', 'ch.sun.short': 'Su', 'ch.moon.short': 'Mo', 'ch.center': 'Rashi',
    'ch.method': 'Sidereal positions, Lahiri ayanamsa', 'ch.dasha.exp': 'Vimshottari dasha: a 120-year planetary period system counted from your Moon nakshatra.',
    'ch.warn.notime': 'No birth time: the ascendant is skipped and the Moon position is approximate.',
    'ch.warn.nak': 'Your Moon is near a nakshatra boundary at this time, so check the birth time with family records if you can.',
    'd.mahadasha': 'Mahadasha', 'd.timemap': 'Your next 12 months', 'd.month': 'Month', 'd.period': 'Planetary period',
    'fc.career.title': 'Career direction (from your 10th house)', 'fc.career.sign': 'Your career house is in {sign}, ruled by {lord}, which sits in your house {h}. Career tends to come {route}.', 'fc.career.in10': 'In your career house: {list}.', 'fc.career.fields': 'Fields that fit this pattern', 'fc.career.tip': 'Treat these as directions to explore, not a fixed verdict. Your skills and circumstances matter more.',
    'fc.dec.title': 'Which months suit which decisions?', 'fc.dec.none': 'no clearly favourable month in this window', 'fc.why': 'Why this period', 'fc.areas': 'Life areas in focus', 'fc.back': 'The longer chapter also emphasises',
    'fc.nobirthtime': 'Birth time unknown: houses are counted from your Moon sign, so house-based text is approximate.',
    'ch.planets': 'All planets', 'ch.retro': 'retrograde', 'ch.dig.exalted': 'exalted', 'ch.dig.own': 'own sign', 'ch.dig.debilitated': 'debilitated', 'ch.nodes.note': 'Rahu and Ketu are the mean lunar nodes. Houses are whole-sign.',
    'fc.title': 'Your next 12 months: what may it feel like?', 'fc.year': 'Theme of your personal year', 'fc.best': 'Easier months for starting things', 'fc.careful': 'Months to go slower and double-check', 'fc.none': 'none stand out',
    'fc.feel': 'How it may feel', 'fc.career': 'Career & work', 'fc.money': 'Money', 'fc.love': 'Relationships', 'fc.good': 'Good for', 'fc.avoid': 'Be careful with', 'fc.change': 'Change of season', 'fc.major': 'A new major life chapter (Mahadasha) begins around now.',
    'fc.tone.good': 'Supportive', 'fc.tone.mixed': 'Mixed', 'fc.tone.careful': 'Go slow', 'fc.shift': 'The mood shifts from {a} to {b}.',
    'fc.note': 'These are traditional general themes for each planet period and personal-month number. They combine the houses of your planets with your numbers but are simplified (no aspects, yogas or divisional charts) and cannot say what will definitely happen. Use them as reflection prompts and decide with care and, for big choices, with advice from someone you trust.', 'fc.tech': 'Technical table',
    'd.changed': 'sub-period changes', 'd.timemap.exp': 'Personal month number and the Mahadasha / Antardasha running in the middle of each month.',
    'd.antar': 'Sub-periods (Antardasha)', 'd.from': 'From', 'd.to': 'To', 'd.life': 'Life periods (Mahadasha)', 'd.years': 'Years',

    'nm.none': 'Add your name to see the name-sound analysis.', 'nm.first': 'First sound of your name', 'nm.sound': 'Sound', 'nm.lord': 'Lord',
    'nm.nomatch': 'This first sound is not part of the traditional 108-syllable table.',
    'nm.ambig': 'Latin spelling can mean more than one sound (for example soft vs hard t, d, n). Enter the name in Devanagari for an exact result.',
    'nm.tip.dev': 'Tip: Devanagari input gives the most precise match.',
    'nm.match.yes': 'Your name starts with a sound of your own birth nakshatra.',
    'nm.match.no': 'Your name does not start with a sound of your birth nakshatra. That is common; use it as one lens only.',
    'nm.breakdown': 'Sound by sound', 'nm.breakdown.exp': 'Traditionally only the first sound decides the name-nakshatra. Later sounds are shown for interest.',

    'x.tally': 'Which planets speak loudest', 'x.tally.exp': 'Counts how often each planet rules one of your numbers, your Moon nakshatra, your ascendant or your current Mahadasha.',
    'x.note': 'Insights are generated by transparent rules from your own numbers and chart. Treat them as reflection prompts.',

    'ls.title': 'Your Lo Shu grid', 'ls.exp': 'Digits from your birth date plus Moolank and Bhagyank are placed on the 3x3 grid.',
    'ls.missing': 'Missing numbers', 'ls.none': 'No numbers are missing.', 'ls.missing.exp': 'A missing number points to a quality that is worth developing consciously, not a flaw.',
    'ls.repeated': 'Strongly repeated numbers', 'ls.lines': 'Complete lines', 'ls.nolines': 'No full line is complete in your grid.',

    'rm.intro': 'Traditional, optional suggestions for the planets that matter most in your reading.',
    'rm.day': 'Day', 'rm.colors': 'Colours', 'rm.mantra': 'Mantra', 'rm.daan': 'Charity (daan)', 'rm.rudraksha': 'Rudraksha', 'rm.mukhi': 'mukhi', 'rm.gem': 'Gemstone',
    'rm.shop': 'Visit the Rudraksha shop',

    'cp.title': 'Compare with another person', 'cp.intro': 'Enter their date of birth. Birth time makes the Moon sign more exact.',
    'cp.go': 'Compare', 'cp.result': 'Compatibility', 'cp.uncertain': 'Birth time missing for one person, so the Moon sign comparison may shift.',
    'cp.exp': 'A simplified score from number-planet friendship and Moon-sign distance. Full Ashtakoota matching needs a guru.',
    'cp.rel.same': 'same sign', 'cp.rel.adjacent': 'neighbouring signs (mixed)', 'cp.rel.good': 'supportive angle', 'cp.rel.neutral': 'neutral angle',
    'cp.rel.excellent': 'very harmonious angle', 'cp.rel.challenging': 'challenging angle', 'cp.rel.opposite': 'opposite signs (magnetic, needs balance)',
    'rel.same': 'same planet', 'rel.friend': 'friendly', 'rel.neutral': 'neutral', 'rel.enemy': 'opposing',

    'tab.lifenum': 'Mobile · Vehicle · Home',
    'ln.title': 'Numbers around you: mobile, vehicle, home', 'ln.intro': 'Enter any one or more. Each number is added up to a single digit, linked to its planet and compared with your own Moolank, Bhagyank and name number.',
    'ln.privacy': 'Stays on this device and is not saved. Please do not enter bank, PIN, ID or passport numbers.',
    'ln.mobile': 'Mobile number', 'ln.vehicle': 'Vehicle number (plate)', 'ln.house': 'House / flat number', 'ln.other': 'Other number (shop, office, lucky number)',
    'ln.ph.mobile': '98XXXXXXXX', 'ln.ph.vehicle': 'Ba 1 Cha 2345', 'ln.ph.house': '12 or 12A', 'ln.ph.other': 'any number',
    'ln.go': 'Read these numbers',
    'ln.err.short': 'Too short: a mobile number needs at least 7 digits.', 'ln.err.long': 'Too long: please check the number.', 'ln.err.empty': 'No digits found.',
    'ln.total': 'Digits add up to', 'ln.root': 'Single digit', 'ln.planet': 'Planet', 'ln.letters': 'Letters count too', 'ln.vs': 'Against your numbers',
    'ln.who.moolank': 'Your Moolank', 'ln.who.bhagyank': 'Your Bhagyank', 'ln.who.name': 'Your name number',
    'ln.verdict.good': 'Favourable for you', 'ln.verdict.neutral': 'Neutral / mixed', 'ln.verdict.avoid': 'Not favourable for you',
    'ln.fix': 'If you want to correct it', 'ln.fix.ok': 'No change needed. If you like, keep your number as it is.',
    'ln.targets': 'Best single digits for you', 'ln.fix.lastDigit': 'Change only the last digit (for example when choosing a new SIM):', 'ln.fix.suffix': 'Add a letter after the number (for example a house name plate):',
    'ln.fix.choose': 'When choosing a new number, look for one whose digits add up to:', 'ln.fix.vehicle': 'A registered plate cannot be changed, so use these ideas instead: choose a friendly colour, keep the related mantra, and prefer the favourable digits for any new vehicle.',
    'ln.fix.root': 'gives', 'ln.remedy': 'Supportive remedy', 'ln.color': 'Friendly colours', 'ln.mantra': 'Mantra', 'ln.day': 'Day',
    'ln.note': 'This is a traditional belief system, not science. Treat the advice as a gentle guide and never change anything important only because of a number.',

    'g.title': 'Talk to a real guru (1:1)', 'g.intro': 'Send your reading to a guru for a personal session. Tell us what you want to explore.',
    'g.topic': 'Topic', 'g.when': 'Preferred time', 'g.when.ph': 'e.g. weekends, evening Nepal time', 'g.contact': 'Your contact (phone / email)', 'g.contact.ph': 'How should we reach you?',
    'g.question': 'Your question',
    'g.topic.career': 'Career and money', 'g.topic.relationship': 'Relationships and marriage', 'g.topic.health': 'Wellbeing (not medical advice)',
    'g.topic.name': 'Name and spelling', 'g.topic.timing': 'Timing and muhurta', 'g.topic.spiritual': 'Spiritual path',
    'g.send.wa': 'Send on WhatsApp', 'g.send.mail': 'Send by email', 'g.free': 'Free during launch.',
    'g.msg.hello': 'Namaste, I would like a 1:1 session.', 'g.msg.subject': 'Ankjyoti 1:1 guru request', 'g.msg.name': 'Name',

    'err.date': 'Please enter a valid date of birth.', 'err.time': 'Please enter your birth time or tick "I do not know".',
    'err.place': 'Please choose a city or a district, or enter latitude and longitude.', 'err.offset': 'Please enter a valid UTC offset.',
  },
  ne: {
    'app.title': 'अङ्कज्योति · अंक र वैदिक ज्योतिष',
    'app.tagline': 'आफ्नो अङ्क चिनौं, आफ्नो बाटो बुझौं।',
    'hero.title': 'जन्मअङ्क, नाम र ग्रह-नक्षत्र, एकसाथ पढ्नुहोस्',
    'hero.sub': 'निःशुल्क अंकशास्त्र (मूलाङ्क, भाग्याङ्क, नामाङ्क), वैदिक कुण्डली, नक्षत्र र नामको ध्वनि विश्लेषण। नेपाली र अङ्ग्रेजीमा।',
    'hero.privacy': 'तपाईंका विवरण तपाईंकै उपकरणमा गणना हुन्छन्, कतै पठाइँदैनन्।',
    'f.title': 'आफ्नो पाठ सुरु गर्नुहोस्',
    'f.name': 'अंग्रेजीमा नाम',
    'f.name.ph': 'जस्तै: Ram Sharma',
    'f.nameNe': 'नेपालीमा नाम',
    'f.nameNe.ph': 'जस्तै: राम शर्मा',
    'f.optional': '(ऐच्छिक)',
    'f.name.hint': 'एउटा वा दुवै भर्न सक्नुहुन्छ। नेपाली नामले नामको ध्वनि सबैभन्दा ठीक मिलाउँछ।',
    'f.dob': 'जन्म मिति', 'f.mode.ad': '(ईस्वी)', 'f.mode.bs': '(बि.सं.)', 'f.bs.y': 'साल (बि.सं.)', 'f.bs.m': 'महिना', 'f.bs.d': 'गते', 'f.conv.ad': 'ईस्वी सम्वतमा:', 'f.conv.bs': 'विक्रम सम्वतमा:', 'f.bs.range': 'बि.सं. १९७६ देखि २०८४ (ई.सं. १९१९ देखि २०२८) सम्मको मिति मिल्छ।', 'r.born': 'जन्म',
    'f.time': 'जन्म समय',
    'f.notime': 'मलाई जन्म समय थाहा छैन',
    'f.place': 'जन्म सहर / बजार', 'f.district': 'जन्म जिल्ला (नेपाल)', 'f.district.ph': 'जस्तै: कास्की, झापा, दोलखा', 'f.place.hint': 'सहर, जिल्ला वा दुवै भर्न सक्नुहुन्छ। दुवै भरेमा सहरलाई ठ्याक्कै स्थानका लागि लिइन्छ; जिल्ला मात्र भए जिल्लाको सदरमुकाम लिइन्छ।', 'f.place.used': 'प्रयोग भएको स्थान:',
    'f.place.ph': 'सहरको नाम लेख्न थाल्नुहोस्',
    'f.advanced': 'अर्को ठाउँ वा आफ्नै मान',
    'f.offset': 'UTC अन्तर (घण्टा, जस्तै ५.७५)',
    'f.lat': 'अक्षांश',
    'f.lon': 'देशान्तर (पूर्व +)',
    'f.submit': 'मेरो पाठ हेर्नुहोस्',
    'f.offset.hint': 'नेपालमा सन् १९८६ अघि UTC+५:३० र त्यसपछि UTC+५:४५ प्रयोग भयो। डेलाइट सेभिङ्ग स्वतः लाग्दैन; जन्मका बेला लागू भएको भए अन्तर मिलाउनुहोस्।',
    'how.1.t': 'निःशुल्क पाठ', 'how.1.d': 'जन्मअङ्क, नामाङ्क, चन्द्र राशि, नक्षत्र र अहिलेको कालखण्ड।',
    'how.2.t': 'गहिरो पाठ', 'how.2.d': 'बहु-प्रणाली विश्लेषण, १२ महिनाको समयचित्र, लो शु ग्रिड, उपाय र मिलान।',
    'how.3.t': '१:१ गुरु', 'how.3.d': 'आफ्नो पाठ वास्तविक गुरुलाई पठाएर व्यक्तिगत परामर्श लिनुहोस्।',
    'foot.free': 'सुरुवाती अवधिमा सबै निःशुल्क छ।',
    'foot.privacy': 'गणना तपाईंको ब्राउजरमै हुन्छ। केही अपलोड हुँदैन।',
    'foot.clear': 'यो उपकरणमा सुरक्षित विवरण मेटाउनुहोस्',
    'lang.toggle': 'English',

    'tab.overview': 'सारांश', 'tab.numbers': 'अङ्क', 'tab.name': 'नाम', 'tab.chart': 'कुण्डली', 'tab.dasha': 'समयचित्र',
    'tab.deep': 'गहिरो पाठ', 'tab.loshu': 'लो शु', 'tab.remedies': 'उपाय', 'tab.compat': 'मिलान', 'tab.guru': '१:१ गुरु',
    'r.for': 'पाठ', 'r.you': 'तपाईं', 'r.new': 'नयाँ पाठ', 'r.print': 'PDF सुरक्षित / प्रिन्ट', 'r.sections': 'पाठका खण्ड',

    'badge.launch': 'सुरुवाती अवधिमा निःशुल्क', 'badge.launch.tip': 'यो गहिरो पाठको भाग हो, सीमित समयका लागि निःशुल्क।',
    'lock.title': 'यो सशुल्क पाठको भाग हो', 'lock.body': 'खोल्न चाहिन्छ:', 'lock.cta': 'खोल्नुहोस्',

    'o.headline': 'तपाईंको शीर्षक', 'o.next': 'पूर्ण पाठका लागि अन्य ट्याब खोल्नुहोस्। ✨ चिह्न भएका ट्याब गहिरा तह हुन्, सुरुवाती अवधिमा निःशुल्क।',
    'n.moolank': 'मूलाङ्क', 'n.bhagyank': 'भाग्याङ्क', 'n.namank': 'नामाङ्क', 'n.lifepath': 'जीवन पथ', 'n.lifepath.sub': 'पाइथागोरियन',
    'n.moolank.exp': 'जन्म तिथिको अङ्क: तपाईं कस्तो हुनुहुन्छ, तपाईंको मूल स्वभाव।',
    'n.bhagyank.exp': 'पूरा मितिको अङ्क: जीवनले सामान्यतया कता लैजान्छ।',
    'n.namegroup': 'तपाईंका नामका अङ्क', 'n.namank.chaldean': 'नामाङ्क (कल्डियन)', 'n.namank.pyth': 'नामाङ्क (पाइथागोरियन)',
    'n.soul': 'आत्मिक चाहना', 'n.soul.sub': 'स्वरबाट', 'n.pers': 'व्यक्तित्व', 'n.pers.sub': 'व्यञ्जनबाट',
    'n.name.exp': 'भारतीय अंकशास्त्रमा कल्डियन र पश्चिमी प्रणालीमा पाइथागोरियन प्रयोग हुन्छ। प्रयोग भएका अक्षर:',
    'n.cycles': 'तपाईंका चक्र', 'n.py': 'व्यक्तिगत वर्ष', 'n.pm': 'व्यक्तिगत महिना', 'n.pd': 'व्यक्तिगत दिन',
    'n.cycles.exp': 'चक्र १ देखि ९ सम्म घुम्छ। यसलाई योजनाको लय मान्नुहोस्, निश्चित भविष्यवाणी होइन।',
    'n.special': 'तपाईंको पाठका विशेष अङ्क',
    'p.strengths': 'बल', 'p.watch': 'ध्यान दिनुपर्ने', 'p.careers': 'उपयुक्त क्षेत्र',

    'c.moonsign': 'चन्द्र राशि', 'c.nakshatra': 'नक्षत्र', 'c.pada': 'पाद', 'c.asc': 'लग्न',
    'c.nowperiod': 'हालको कालखण्ड', 'c.sub': 'अन्तर्दशा', 'c.approx': 'अनुमानित', 'c.needtime': 'जन्म समय चाहिन्छ',
    'ch.title': 'तपाईंको जन्मकुण्डली (लाहिरी, राशि भाव)', 'ch.sign': 'राशि', 'ch.degree': 'अंश', 'ch.house': 'भाव',
    'ch.sun': 'सूर्य', 'ch.moon': 'चन्द्र', 'ch.asc.short': 'ल', 'ch.sun.short': 'सू', 'ch.moon.short': 'चं', 'ch.center': 'राशि',
    'ch.method': 'निरयण स्थिति, लाहिरी अयनांश', 'ch.dasha.exp': 'विंशोत्तरी दशा: चन्द्र नक्षत्रबाट गनिने १२० वर्षको ग्रह कालखण्ड प्रणाली।',
    'ch.warn.notime': 'जन्म समय नभएकाले लग्न गणना गरिएन र चन्द्रको स्थिति अनुमानित छ।',
    'ch.warn.nak': 'यस समयमा तपाईंको चन्द्रमा नक्षत्रको सिमानाको नजिक छ; सम्भव भए पारिवारिक अभिलेखबाट जन्म समय जाँच गर्नुहोस्।',
    'd.mahadasha': 'महादशा', 'd.timemap': 'तपाईंका अर्को १२ महिना', 'd.month': 'महिना', 'd.period': 'ग्रह कालखण्ड',
    'fc.career.title': 'करियरको दिशा (तपाईंको १०औं भावबाट)', 'fc.career.sign': 'तपाईंको करियर भाव {sign} मा छ, जसको स्वामी {lord} भाव {h} मा छ। करियर प्रायः {route} आउँछ।', 'fc.career.in10': 'करियर भावमा: {list}।', 'fc.career.fields': 'यस ढाँचासँग मिल्ने क्षेत्र', 'fc.career.tip': 'यसलाई खोज्ने दिशा मात्र मान्नुहोस्, अन्तिम निर्णय होइन। तपाईंको सीप र परिस्थिति बढी महत्वपूर्ण छन्।',
    'fc.dec.title': 'कुन निर्णयका लागि कुन महिना सहज?', 'fc.dec.none': 'यस अवधिमा स्पष्ट अनुकूल महिना छैन', 'fc.why': 'यो अवधि किन', 'fc.areas': 'ध्यान जाने जीवन क्षेत्र', 'fc.back': 'लामो अध्यायले पनि जोड दिने',
    'fc.nobirthtime': 'जन्म समय थाहा नभएकाले भाव चन्द्र राशिबाट गनिएको छ, त्यसैले भावमा आधारित कुरा अनुमानित हुन्।',
    'ch.planets': 'सबै ग्रह', 'ch.retro': 'वक्री', 'ch.dig.exalted': 'उच्च', 'ch.dig.own': 'स्वराशि', 'ch.dig.debilitated': 'नीच', 'ch.nodes.note': 'राहु र केतु मध्यम चन्द्रपात हुन्। भाव राशि-भाव हो।',
    'fc.title': 'अबको १२ महिना: कस्तो अनुभूति हुन सक्छ?', 'fc.year': 'तपाईंको व्यक्तिगत वर्षको विषय', 'fc.best': 'काम सुरु गर्न सहज महिना', 'fc.careful': 'ढिलो गरी दोहोर्याएर हेर्नुपर्ने महिना', 'fc.none': 'विशेष छैन',
    'fc.feel': 'मनको अवस्था', 'fc.career': 'करियर र काम', 'fc.money': 'धन', 'fc.love': 'सम्बन्ध', 'fc.good': 'यसका लागि राम्रो', 'fc.avoid': 'यसमा सावधान', 'fc.change': 'ऋतु परिवर्तन', 'fc.major': 'यसै बेला नयाँ ठूलो जीवन अध्याय (महादशा) सुरु हुन्छ।',
    'fc.tone.good': 'अनुकूल', 'fc.tone.mixed': 'मिश्रित', 'fc.tone.careful': 'बिस्तारै', 'fc.shift': 'मन/परिस्थिति {a} बाट {b} तर्फ सर्छ।',
    'fc.note': 'यी प्रत्येक ग्रह अवधि र व्यक्तिगत महिना अङ्कका परम्परागत सामान्य विषय हुन्। यसले ग्रहका भाव र अङ्क मिलाउँछ तर सरल गरिएको छ (दृष्टि, योग वा वर्गकुण्डली छैन), र के निश्चित हुन्छ भनेर भन्न सक्दैन। चिन्तनको सहारा मात्र मानेर, ठूला निर्णयमा विश्वासिलो मान्छेको सल्लाहसहित सावधानीले निर्णय गर्नुहोस्।', 'fc.tech': 'प्राविधिक तालिका',
    'd.changed': 'अन्तर्दशा बदलिन्छ', 'd.timemap.exp': 'प्रत्येक महिनाको व्यक्तिगत महिना अङ्क र महिनाको बीचमा चलिरहेको महादशा / अन्तर्दशा।',
    'd.antar': 'उप-कालखण्ड (अन्तर्दशा)', 'd.from': 'देखि', 'd.to': 'सम्म', 'd.life': 'जीवनका कालखण्ड (महादशा)', 'd.years': 'वर्ष',

    'nm.none': 'नामको ध्वनि विश्लेषण हेर्न आफ्नो नाम थप्नुहोस्।', 'nm.first': 'तपाईंको नामको पहिलो ध्वनि', 'nm.sound': 'ध्वनि', 'nm.lord': 'स्वामी',
    'nm.nomatch': 'यो पहिलो ध्वनि परम्परागत १०८ अक्षरको तालिकामा पर्दैन।',
    'nm.ambig': 'अङ्ग्रेजी हिज्जेले एकभन्दा बढी ध्वनि जनाउन सक्छ (जस्तै मृदु र कठोर त, द, न)। ठीक नतिजाका लागि नाम देवनागरीमा लेख्नुहोस्।',
    'nm.tip.dev': 'सुझाव: देवनागरीमा लेख्दा सबैभन्दा ठीक मिलान आउँछ।',
    'nm.match.yes': 'तपाईंको नाम आफ्नै जन्म नक्षत्रको ध्वनिबाट सुरु हुन्छ।',
    'nm.match.no': 'तपाईंको नाम जन्म नक्षत्रको ध्वनिबाट सुरु हुँदैन। यो सामान्य कुरा हो; एउटा दृष्टिकोण मात्र मान्नुहोस्।',
    'nm.breakdown': 'ध्वनि अनुसार', 'nm.breakdown.exp': 'परम्परा अनुसार नाम-नक्षत्र पहिलो ध्वनिले मात्र तोक्छ। पछिका ध्वनि जानकारीका लागि देखाइएका हुन्।',

    'x.tally': 'कुन ग्रहको आवाज सबैभन्दा बलियो', 'x.tally.exp': 'प्रत्येक ग्रहले तपाईंको अङ्क, चन्द्र नक्षत्र, लग्न वा हालको महादशा कति पटक शासन गर्छ भन्ने गणना।',
    'x.note': 'यी निष्कर्ष तपाईंकै अङ्क र कुण्डलीबाट पारदर्शी नियमले बनेका हुन्। आत्मचिन्तनका सङ्केत मानेर हेर्नुहोस्।',

    'ls.title': 'तपाईंको लो शु ग्रिड', 'ls.exp': 'जन्ममितिका अङ्क र मूलाङ्क, भाग्याङ्क ३x३ ग्रिडमा राखिएका छन्।',
    'ls.missing': 'नभएका अङ्क', 'ls.none': 'कुनै अङ्क छुटेको छैन।', 'ls.missing.exp': 'नभएको अङ्कले सचेत रूपमा विकास गर्न लायक गुण देखाउँछ, कमजोरी होइन।',
    'ls.repeated': 'धेरै दोहोरिएका अङ्क', 'ls.lines': 'पूर्ण रेखा', 'ls.nolines': 'तपाईंको ग्रिडमा कुनै पूर्ण रेखा छैन।',

    'rm.intro': 'तपाईंको पाठमा सबैभन्दा महत्त्वपूर्ण ग्रहका लागि परम्परागत, ऐच्छिक सुझाव।',
    'rm.day': 'वार', 'rm.colors': 'रङ', 'rm.mantra': 'मन्त्र', 'rm.daan': 'दान', 'rm.rudraksha': 'रुद्राक्ष', 'rm.mukhi': 'मुखी', 'rm.gem': 'रत्न',
    'rm.shop': 'रुद्राक्ष पसल हेर्नुहोस्',

    'cp.title': 'अर्को व्यक्तिसँग तुलना', 'cp.intro': 'उनको जन्म मिति राख्नुहोस्। जन्म समयले चन्द्र राशि अझ ठीक बनाउँछ।',
    'cp.go': 'तुलना गर्नुहोस्', 'cp.result': 'मिलान', 'cp.uncertain': 'एक व्यक्तिको जन्म समय नभएकाले चन्द्र राशिको तुलना बदलिन सक्छ।',
    'cp.exp': 'अङ्कका ग्रहको मित्रता र चन्द्र राशिको दूरीबाट बनेको सरल अङ्क। पूर्ण अष्टकूट मिलानका लागि गुरु चाहिन्छ।',
    'cp.rel.same': 'एउटै राशि', 'cp.rel.adjacent': 'छिमेकी राशि (मिश्रित)', 'cp.rel.good': 'सहयोगी कोण', 'cp.rel.neutral': 'सामान्य कोण',
    'cp.rel.excellent': 'अति सामञ्जस्य कोण', 'cp.rel.challenging': 'चुनौतीपूर्ण कोण', 'cp.rel.opposite': 'विपरीत राशि (आकर्षक, सन्तुलन चाहिने)',
    'rel.same': 'एउटै ग्रह', 'rel.friend': 'मित्र', 'rel.neutral': 'सम', 'rel.enemy': 'विरोधी',

    'tab.lifenum': 'मोबाइल · सवारी · घर',
    'ln.title': 'तपाईंवरिपरिका नम्बर: मोबाइल, सवारी, घर', 'ln.intro': 'एक वा धेरै राख्नुहोस्। प्रत्येक नम्बरलाई एक अङ्कमा जोडेर ग्रहसँग जोडिन्छ र तपाईंको मूलाङ्क, भाग्याङ्क र नाम अङ्कसँग तुलना गरिन्छ।',
    'ln.privacy': 'यो यही उपकरणमा रहन्छ र सुरक्षित गरिँदैन। कृपया बैंक, PIN, परिचयपत्र वा राहदानी नम्बर नराख्नुहोस्।',
    'ln.mobile': 'मोबाइल नम्बर', 'ln.vehicle': 'सवारी नम्बर (प्लेट)', 'ln.house': 'घर / फ्ल्याट नम्बर', 'ln.other': 'अन्य नम्बर (पसल, कार्यालय, शुभ नम्बर)',
    'ln.ph.mobile': '98XXXXXXXX', 'ln.ph.vehicle': 'बा १ च २३४५', 'ln.ph.house': '१२ वा 12A', 'ln.ph.other': 'कुनै पनि नम्बर',
    'ln.go': 'यी नम्बर हेर्नुहोस्',
    'ln.err.short': 'धेरै छोटो: मोबाइल नम्बरमा कम्तीमा ७ अङ्क चाहिन्छ।', 'ln.err.long': 'धेरै लामो: कृपया नम्बर जाँच्नुहोस्।', 'ln.err.empty': 'कुनै अङ्क भेटिएन।',
    'ln.total': 'अङ्कको जोड', 'ln.root': 'एक अङ्क', 'ln.planet': 'ग्रह', 'ln.letters': 'अक्षर पनि गनिन्छ', 'ln.vs': 'तपाईंका अङ्कसँग',
    'ln.who.moolank': 'तपाईंको मूलाङ्क', 'ln.who.bhagyank': 'तपाईंको भाग्याङ्क', 'ln.who.name': 'तपाईंको नाम अङ्क',
    'ln.verdict.good': 'तपाईंका लागि अनुकूल', 'ln.verdict.neutral': 'सम / मिश्रित', 'ln.verdict.avoid': 'तपाईंका लागि अनुकूल छैन',
    'ln.fix': 'सुधार गर्न चाहनुभयो भने', 'ln.fix.ok': 'परिवर्तन आवश्यक छैन। चाहनुभयो भने नम्बर जस्ताको तस्तै राख्न सक्नुहुन्छ।',
    'ln.targets': 'तपाईंका लागि उत्तम एक अङ्क', 'ln.fix.lastDigit': 'अन्तिम अङ्क मात्र फेर्नुहोस् (जस्तै नयाँ SIM छान्दा):', 'ln.fix.suffix': 'नम्बरपछि अक्षर थप्नुहोस् (जस्तै घरको नामपाटीमा):',
    'ln.fix.choose': 'नयाँ नम्बर छान्दा अङ्कको जोड यो आउने नम्बर खोज्नुहोस्:', 'ln.fix.vehicle': 'दर्ता भइसकेको प्लेट फेर्न मिल्दैन, त्यसैले यी उपाय अपनाउनुहोस्: मित्र रङ छान्नुहोस्, सम्बन्धित मन्त्र जप्नुहोस्, र नयाँ सवारीमा अनुकूल अङ्कलाई प्राथमिकता दिनुहोस्।',
    'ln.fix.root': 'आउँछ', 'ln.remedy': 'सहयोगी उपाय', 'ln.color': 'मित्र रङ', 'ln.mantra': 'मन्त्र', 'ln.day': 'वार',
    'ln.note': 'यो परम्परागत विश्वास प्रणाली हो, विज्ञान होइन। सल्लाहलाई सौम्य मार्गदर्शनका रूपमा लिनुहोस्; केवल नम्बरका कारण कुनै महत्त्वपूर्ण कुरा नफेर्नुहोस्।',

    'g.title': 'वास्तविक गुरुसँग कुरा (१:१)', 'g.intro': 'व्यक्तिगत परामर्शका लागि आफ्नो पाठ गुरुलाई पठाउनुहोस्। के बुझ्न चाहनुहुन्छ भन्नुहोस्।',
    'g.topic': 'विषय', 'g.when': 'मन पर्ने समय', 'g.when.ph': 'जस्तै: सप्ताहन्त, साँझ नेपाली समय', 'g.contact': 'तपाईंको सम्पर्क (फोन / इमेल)', 'g.contact.ph': 'हामीले कसरी सम्पर्क गरौं?',
    'g.question': 'तपाईंको प्रश्न',
    'g.topic.career': 'करियर र धन', 'g.topic.relationship': 'सम्बन्ध र विवाह', 'g.topic.health': 'स्वास्थ्य-कल्याण (चिकित्सा सल्लाह होइन)',
    'g.topic.name': 'नाम र हिज्जे', 'g.topic.timing': 'समय र मुहूर्त', 'g.topic.spiritual': 'आध्यात्मिक मार्ग',
    'g.send.wa': 'WhatsApp मा पठाउनुहोस्', 'g.send.mail': 'इमेलबाट पठाउनुहोस्', 'g.free': 'सुरुवाती अवधिमा निःशुल्क।',
    'g.msg.hello': 'नमस्ते, म १:१ परामर्श लिन चाहन्छु।', 'g.msg.subject': 'अङ्कज्योति १:१ गुरु अनुरोध', 'g.msg.name': 'नाम',

    'err.date': 'कृपया सही जन्म मिति राख्नुहोस्।', 'err.time': 'कृपया जन्म समय राख्नुहोस् वा "थाहा छैन" मा टिक लगाउनुहोस्।',
    'err.place': 'कृपया सहर वा जिल्ला छान्नुहोस्, वा अक्षांश र देशान्तर राख्नुहोस्।', 'err.offset': 'कृपया सही UTC अन्तर राख्नुहोस्।',
  },
};

let lang = 'en';
try {
  const saved = localStorage.getItem(LANG_KEY);
  lang = saved === 'ne' || saved === 'en' ? saved : ((navigator.language || '').toLowerCase().startsWith('ne') ? 'ne' : 'en');
} catch { /* ignore */ }

export const DICT = D;
export const getLang = () => lang;
export function setLang(l) {
  lang = l === 'ne' ? 'ne' : 'en';
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* ignore */ }
}
export const t = (key) => D[lang][key] ?? D.en[key] ?? key;
export const monthName = (i) => MONTHS[lang][i];

export function applyStatic() {
  document.documentElement.lang = lang;
  document.title = t('app.title');
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
}
