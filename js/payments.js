// Payment hook. Intentionally a stub while the site is free.
// When going paid: implement `startCheckout` with your providers (e.g. Khalti / eSewa for Nepal,
// Stripe or similar for international), have the provider webhook call a Vercel API route that
// records the entitlement, then `setPlan()` (client) AND verify server-side. See docs/GO_PAID.md.

import { CONFIG } from './config.js';

export async function startCheckout(plan) {
  if (!CONFIG.PAYWALL_ENABLED) return { ok: true, free: true };
  // eslint-disable-next-line no-console
  console.warn(`Checkout for "${plan}" is not wired up yet. See docs/GO_PAID.md.`);
  return { ok: false, reason: 'not-configured' };
}
