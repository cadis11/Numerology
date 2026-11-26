// Static reference data (bilingual names, lords, Vimshottari constants, Naamakshar syllables).
// NOTE FOR REVIEWERS (guru team): the syllable table follows the common Hindi/Nepali
// Chu-Che-Cho-La convention. Regional variants exist; confirm before treating as final.

export const PLANETS = {
  sun: { en: 'Sun', ne: 'सूर्य' },
  moon: { en: 'Moon', ne: 'चन्द्र' },
  mars: { en: 'Mars', ne: 'मंगल' },
  mercury: { en: 'Mercury', ne: 'बुध' },
  jupiter: { en: 'Jupiter', ne: 'गुरु' },
  venus: { en: 'Venus', ne: 'शुक्र' },
  saturn: { en: 'Saturn', ne: 'शनि' },
  rahu: { en: 'Rahu', ne: 'राहु' },
  ketu: { en: 'Ketu', ne: 'केतु' },
};

export const RASHIS = [
  { en: 'Aries', ne: 'मेष', lord: 'mars' },
  { en: 'Taurus', ne: 'वृष', lord: 'venus' },
  { en: 'Gemini', ne: 'मिथुन', lord: 'mercury' },
  { en: 'Cancer', ne: 'कर्कट', lord: 'moon' },
  { en: 'Leo', ne: 'सिंह', lord: 'sun' },
  { en: 'Virgo', ne: 'कन्या', lord: 'mercury' },
  { en: 'Libra', ne: 'तुला', lord: 'venus' },
  { en: 'Scorpio', ne: 'वृश्चिक', lord: 'mars' },
  { en: 'Sagittarius', ne: 'धनु', lord: 'jupiter' },
  { en: 'Capricorn', ne: 'मकर', lord: 'saturn' },
  { en: 'Aquarius', ne: 'कुम्भ', lord: 'saturn' },
  { en: 'Pisces', ne: 'मीन', lord: 'jupiter' },
];

// Vimshottari order and years (total 120).
export const DASHA_ORDER = ['ketu', 'venus', 'sun', 'moon', 'mars', 'rahu', 'jupiter', 'saturn', 'mercury'];
export const DASHA_YEARS = { ketu: 7, venus: 20, sun: 6, moon: 10, mars: 7, rahu: 18, jupiter: 16, saturn: 19, mercury: 17 };

// 27 nakshatras. Syllables: Devanagari + Latin (dev = Devanagari akshara, lat = Latin key).
// Latin keys use plain letters; the retroflex/dental split is flagged with `retro: true`.
const S = (dev, lat, retro = false) => ({ dev, lat, retro });

export const NAKSHATRAS = [
  { en: 'Ashwini', ne: 'अश्विनी', syl: [S('चु', 'chu'), S('चे', 'che'), S('चो', 'cho'), S('ला', 'la')] },
  { en: 'Bharani', ne: 'भरणी', syl: [S('ली', 'li'), S('लू', 'lu'), S('ले', 'le'), S('लो', 'lo')] },
  { en: 'Krittika', ne: 'कृत्तिका', syl: [S('अ', 'a'), S('ई', 'i'), S('उ', 'u'), S('ए', 'e')] },
  { en: 'Rohini', ne: 'रोहिणी', syl: [S('ओ', 'o'), S('वा', 'va'), S('वी', 'vi'), S('वू', 'vu')] },
  { en: 'Mrigashira', ne: 'मृगशिरा', syl: [S('वे', 've'), S('वो', 'vo'), S('का', 'ka'), S('की', 'ki')] },
  { en: 'Ardra', ne: 'आर्द्रा', syl: [S('कू', 'ku'), S('घ', 'gha'), S('ङ', 'nga'), S('छ', 'chha')] },
  { en: 'Punarvasu', ne: 'पुनर्वसु', syl: [S('के', 'ke'), S('को', 'ko'), S('हा', 'ha'), S('ही', 'hi')] },
  { en: 'Pushya', ne: 'पुष्य', syl: [S('हू', 'hu'), S('हे', 'he'), S('हो', 'ho'), S('डा', 'da', true)] },
  { en: 'Ashlesha', ne: 'आश्लेषा', syl: [S('डी', 'di', true), S('डू', 'du', true), S('डे', 'de', true), S('डो', 'do', true)] },
  { en: 'Magha', ne: 'मघा', syl: [S('मा', 'ma'), S('मी', 'mi'), S('मू', 'mu'), S('मे', 'me')] },
  { en: 'Purva Phalguni', ne: 'पूर्वफल्गुनी', syl: [S('मो', 'mo'), S('टा', 'ta', true), S('टी', 'ti', true), S('टू', 'tu', true)] },
  { en: 'Uttara Phalguni', ne: 'उत्तरफल्गुनी', syl: [S('टे', 'te', true), S('टो', 'to', true), S('पा', 'pa'), S('पी', 'pi')] },
  { en: 'Hasta', ne: 'हस्त', syl: [S('पू', 'pu'), S('ष', 'sha'), S('ण', 'na', true), S('ठ', 'tha', true)] },
  { en: 'Chitra', ne: 'चित्रा', syl: [S('पे', 'pe'), S('पो', 'po'), S('रा', 'ra'), S('री', 'ri')] },
  { en: 'Swati', ne: 'स्वाती', syl: [S('रू', 'ru'), S('रे', 're'), S('रो', 'ro'), S('ता', 'ta')] },
  { en: 'Vishakha', ne: 'विशाखा', syl: [S('ती', 'ti'), S('तू', 'tu'), S('ते', 'te'), S('तो', 'to')] },
  { en: 'Anuradha', ne: 'अनुराधा', syl: [S('ना', 'na'), S('नी', 'ni'), S('नू', 'nu'), S('ने', 'ne')] },
  { en: 'Jyeshtha', ne: 'ज्येष्ठा', syl: [S('नो', 'no'), S('या', 'ya'), S('यी', 'yi'), S('यू', 'yu')] },
  { en: 'Mula', ne: 'मूल', syl: [S('ये', 'ye'), S('यो', 'yo'), S('भा', 'bha'), S('भी', 'bhi')] },
  { en: 'Purva Ashadha', ne: 'पूर्वाषाढा', syl: [S('भू', 'bhu'), S('धा', 'dha'), S('फा', 'pha'), S('ढा', 'dha', true)] },
  { en: 'Uttara Ashadha', ne: 'उत्तराषाढा', syl: [S('भे', 'bhe'), S('भो', 'bho'), S('जा', 'ja'), S('जी', 'ji')] },
  { en: 'Shravana', ne: 'श्रवण', syl: [S('खी', 'khi'), S('खू', 'khu'), S('खे', 'khe'), S('खो', 'kho')] },
  { en: 'Dhanishta', ne: 'धनिष्ठा', syl: [S('गा', 'ga'), S('गी', 'gi'), S('गू', 'gu'), S('गे', 'ge')] },
  { en: 'Shatabhisha', ne: 'शतभिषा', syl: [S('गो', 'go'), S('सा', 'sa'), S('सी', 'si'), S('सू', 'su')] },
  { en: 'Purva Bhadrapada', ne: 'पूर्वभाद्रपद', syl: [S('से', 'se'), S('सो', 'so'), S('दा', 'da'), S('दी', 'di')] },
  { en: 'Uttara Bhadrapada', ne: 'उत्तरभाद्रपद', syl: [S('दू', 'du'), S('थ', 'tha'), S('झ', 'jha'), S('ञ', 'na')] },
  { en: 'Revati', ne: 'रेवती', syl: [S('दे', 'de'), S('दो', 'do'), S('चा', 'cha'), S('ची', 'chi')] },
].map((n, i) => ({ ...n, index: i, lord: DASHA_ORDER[i % 9] }));
