// ============================================================================
// SITE CONFIG: the ONE place to switch the site from "all free" to "paid tiers".
//
//   PAYWALL_ENABLED = false  -> everything is free (launch mode). Deep features show a
//                               "Free during launch" badge so users see what will become paid.
//   PAYWALL_ENABLED = true   -> features whose tier is above the user's plan show a lock card.
//
// See docs/GO_PAID.md for the full checklist (payments, server-side enforcement).
// ============================================================================

export const CONFIG = {
  PAYWALL_ENABLED: false,

  BRAND: { name: 'Ankjyoti', nameNe: 'अङ्कज्योति', tagline: { en: 'Know your numbers. Know your path.', ne: 'आफ्नो अङ्क चिनौं, आफ्नो बाटो बुझौं।' } },

  // 1:1 guru requests. Fill these in before launch; empty values fall back to a mailto draft.
  GURU: { whatsapp: '', email: 'hello@example.com' },

  // Optional link used on the remedies tab (e.g. your Rudraksha shop). Leave '' to hide.
  RUDRAKSHA_SHOP_URL: '',

  // Plans in ascending order. A user on 'deep' can open 'free' and 'deep' features.
  PLANS: {
    free: { rank: 0, name: { en: 'Free reading', ne: 'निःशुल्क पाठ' } },
    deep: { rank: 1, name: { en: 'Deep reading', ne: 'गहिरो पाठ' } },
    guru: { rank: 2, name: { en: '1:1 Guru session', ne: '१:१ गुरु परामर्श' } },
  },

  // Feature -> minimum plan. Change a tier here and the whole UI follows.
  FEATURES: {
    overview: 'free',
    numbers: 'free',
    name: 'free',
    lifenum: 'deep',
    chart: 'free',
    dasha: 'deep',
    deep: 'deep',
    loshu: 'deep',
    remedies: 'deep',
    compat: 'deep',
    print: 'deep',
    guru: 'guru',
  },
};
