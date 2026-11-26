// Small built-in place list (no network needed). offset = standard-time UTC offset in hours.
// Users can always type their own latitude / longitude / offset. DST is not applied automatically.
const C = (id, en, ne, country, lat, lon, offset) => ({ id, en, ne, country, lat, lon, offset });

export const CITIES = [
  C('kathmandu', 'Kathmandu', 'काठमाडौं', 'NP', 27.7172, 85.3240, 5.75),
  C('pokhara', 'Pokhara', 'पोखरा', 'NP', 28.2096, 83.9856, 5.75),
  C('lalitpur', 'Lalitpur', 'ललितपुर', 'NP', 27.6644, 85.3188, 5.75),
  C('bhaktapur', 'Bhaktapur', 'भक्तपुर', 'NP', 27.6710, 85.4298, 5.75),
  C('biratnagar', 'Biratnagar', 'विराटनगर', 'NP', 26.4525, 87.2718, 5.75),
  C('birgunj', 'Birgunj', 'वीरगञ्ज', 'NP', 27.0104, 84.8777, 5.75),
  C('butwal', 'Butwal', 'बुटवल', 'NP', 27.7006, 83.4484, 5.75),
  C('dharan', 'Dharan', 'धरान', 'NP', 26.8065, 87.2846, 5.75),
  C('janakpur', 'Janakpur', 'जनकपुर', 'NP', 26.7288, 85.9260, 5.75),
  C('nepalgunj', 'Nepalgunj', 'नेपालगञ्ज', 'NP', 28.0500, 81.6167, 5.75),
  C('hetauda', 'Hetauda', 'हेटौंडा', 'NP', 27.4287, 85.0322, 5.75),
  C('bharatpur', 'Bharatpur', 'भरतपुर', 'NP', 27.6833, 84.4333, 5.75),
  C('dhangadhi', 'Dhangadhi', 'धनगढी', 'NP', 28.6833, 80.6000, 5.75),
  C('itahari', 'Itahari', 'इटहरी', 'NP', 26.6646, 87.2718, 5.75),
  C('ilam', 'Ilam', 'इलाम', 'NP', 26.9087, 87.9265, 5.75),
  C('jomsom', 'Jomsom', 'जोमसोम', 'NP', 28.7806, 83.7231, 5.75),
  C('lumbini', 'Lumbini', 'लुम्बिनी', 'NP', 27.4833, 83.2767, 5.75),
  C('gorkha', 'Gorkha', 'गोरखा', 'NP', 28.0000, 84.6333, 5.75),
  C('delhi', 'Delhi', 'दिल्ली', 'IN', 28.6139, 77.2090, 5.5),
  C('mumbai', 'Mumbai', 'मुम्बई', 'IN', 19.0760, 72.8777, 5.5),
  C('kolkata', 'Kolkata', 'कोलकाता', 'IN', 22.5726, 88.3639, 5.5),
  C('varanasi', 'Varanasi', 'वाराणसी', 'IN', 25.3176, 82.9739, 5.5),
  C('chennai', 'Chennai', 'चेन्नई', 'IN', 13.0827, 80.2707, 5.5),
  C('bengaluru', 'Bengaluru', 'बेंगलुरु', 'IN', 12.9716, 77.5946, 5.5),
  C('hyderabad', 'Hyderabad', 'हैदराबाद', 'IN', 17.3850, 78.4867, 5.5),
  C('siliguri', 'Siliguri', 'सिलिगुडी', 'IN', 26.7271, 88.3953, 5.5),
  C('dhaka', 'Dhaka', 'ढाका', 'BD', 23.8103, 90.4125, 6),
  C('colombo', 'Colombo', 'कोलम्बो', 'LK', 6.9271, 79.8612, 5.5),
  C('dubai', 'Dubai', 'दुबई', 'AE', 25.2048, 55.2708, 4),
  C('doha', 'Doha', 'दोहा', 'QA', 25.2854, 51.5310, 3),
  C('riyadh', 'Riyadh', 'रियाद', 'SA', 24.7136, 46.6753, 3),
  C('kuwait', 'Kuwait City', 'कुवेत सिटी', 'KW', 29.3759, 47.9774, 3),
  C('kualalumpur', 'Kuala Lumpur', 'क्वालालम्पुर', 'MY', 3.1390, 101.6869, 8),
  C('singapore', 'Singapore', 'सिङ्गापुर', 'SG', 1.3521, 103.8198, 8),
  C('bangkok', 'Bangkok', 'बैंकक', 'TH', 13.7563, 100.5018, 7),
  C('hongkong', 'Hong Kong', 'हङकङ', 'HK', 22.3193, 114.1694, 8),
  C('beijing', 'Beijing', 'बेइजिङ', 'CN', 39.9042, 116.4074, 8),
  C('shanghai', 'Shanghai', 'सङ्घाई', 'CN', 31.2304, 121.4737, 8),
  C('hangzhou', 'Hangzhou', 'हाङझाउ', 'CN', 30.2741, 120.1551, 8),
  C('jinhua', 'Jinhua', 'जिन्हुआ', 'CN', 29.0792, 119.6474, 8),
  C('tokyo', 'Tokyo', 'टोकियो', 'JP', 35.6762, 139.6503, 9),
  C('seoul', 'Seoul', 'सोल', 'KR', 37.5665, 126.9780, 9),
  C('manila', 'Manila', 'मनिला', 'PH', 14.5995, 120.9842, 8),
  C('london', 'London', 'लण्डन', 'GB', 51.5072, -0.1276, 0),
  C('paris', 'Paris', 'पेरिस', 'FR', 48.8566, 2.3522, 1),
  C('berlin', 'Berlin', 'बर्लिन', 'DE', 52.5200, 13.4050, 1),
  C('newyork', 'New York', 'न्युयोर्क', 'US', 40.7128, -74.0060, -5),
  C('losangeles', 'Los Angeles', 'लस एन्जलस', 'US', 34.0522, -118.2437, -8),
  C('toronto', 'Toronto', 'टोरन्टो', 'CA', 43.6532, -79.3832, -5),
  C('sydney', 'Sydney', 'सिड्नी', 'AU', -33.8688, 151.2093, 10),
  C('melbourne', 'Melbourne', 'मेलबर्न', 'AU', -37.8136, 144.9631, 10),
];

export const cityLabel = (c, lang) => `${c[lang]} (${c.country})`;

export function findCityByLabel(text) {
  const t = String(text || '').trim().toLowerCase();
  if (!t) return null;
  return CITIES.find((c) => `${c.en} (${c.country})`.toLowerCase() === t || `${c.ne} (${c.country})` === text.trim()
    || c.en.toLowerCase() === t || c.ne === text.trim()) || null;
}
