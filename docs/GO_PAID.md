# Switching on paid tiers

Everything is free today. The paid structure is already in the code; this is the checklist to turn it on.

## 1. Choose what is paid (no code changes needed)

`js/config.js` -> `FEATURES` maps each tab to a minimum plan (`free` / `deep` / `guru`). Move a feature between tiers by editing one line. Plan names and ranks live in `PLANS`.

## 2. Flip the switch

Set `PAYWALL_ENABLED: true` in `js/config.js`. Deep and Guru tabs then show a lock card and the ✨ "Free during launch" badges disappear. `python3 tests/paywall.py` proves the lock behaviour.

## 3. Take payment (`js/payments.js`)

Implement `startCheckout(plan)`:

- Nepal: Khalti or eSewa (and/or bank QR).
- International: a card provider such as Stripe or Lemon Squeezy.
- Create the checkout session in a Vercel API route (`api/checkout.js`), never in the browser, so keys stay secret.
- The provider's webhook hits `api/webhook.js`, which records the purchase (Supabase table, Vercel KV or similar) against an account or signed token.

## 4. Enforce on the server (important)

Client-side locks only hide UI; anyone can read the JS. Before charging real money:

1. Create `api/report.js` that imports `buildReading` and `buildInsights` from `lib/` (they are pure, JSON-based and Node-compatible) and returns the Deep sections only after verifying the user's entitlement.
2. Stop shipping Deep-only content to unpaid browsers: serve the Deep panels from that endpoint, and keep only Free calculations in the client.
3. `setPlan()` in `js/access.js` should be fed by that verified entitlement, not by `localStorage`.

## 5. 1:1 guru sessions

`CONFIG.GURU` holds the WhatsApp number or email that receives requests. For paid sessions add a booking and payment step (calendar link plus checkout) before the message is sent, and keep the reading summary attached so the guru has context.

## 6. Legal and trust

Add terms, refund policy, a privacy page, and keep the disclaimer on every reading. If you store accounts, the "nothing leaves your device" statements in `js/i18n.js` must be updated.
