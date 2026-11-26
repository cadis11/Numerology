// Access layer: every feature asks `hasAccess(featureId)` before rendering.
// Today (PAYWALL_ENABLED=false) it always says yes. Later it reads the user's plan.
//
// IMPORTANT: client-side checks only hide UI. When paid launches, move the deep generators
// (lib/reading.js + lib/insights.js are already pure and JSON-based) behind a Vercel API route
// that verifies the plan on the server. See docs/GO_PAID.md.

import { CONFIG } from './config.js';

const PLAN_KEY = 'jm_plan';

export function getPlan() {
  try {
    const p = localStorage.getItem(PLAN_KEY);
    if (p && CONFIG.PLANS[p]) return p;
  } catch { /* storage unavailable */ }
  return 'free';
}

export function setPlan(plan) {
  if (!CONFIG.PLANS[plan]) return;
  try { localStorage.setItem(PLAN_KEY, plan); } catch { /* ignore */ }
}

export const featureTier = (id) => CONFIG.FEATURES[id] || 'free';

export function hasAccess(featureId) {
  if (!CONFIG.PAYWALL_ENABLED) return true;
  return CONFIG.PLANS[getPlan()].rank >= CONFIG.PLANS[featureTier(featureId)].rank;
}

/** 'free' | 'launch-free' (will become paid) | 'locked' */
export function featureState(featureId) {
  const tier = featureTier(featureId);
  if (tier === 'free') return 'free';
  return hasAccess(featureId) ? (CONFIG.PAYWALL_ENABLED ? 'unlocked' : 'launch-free') : 'locked';
}
