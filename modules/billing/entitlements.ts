/**
 * Plan & feature entitlement helpers for Linkdeck Free vs Pro capabilities.
 */

export type PlanTier = "free" | "pro";

export type ProFeature =
  | "customDomain"
  | "hideBranding"
  | "unlimitedPages"
  | "advancedAnalytics"
  | "zeroFeeCommerce";

export interface PlanLimits {
  maxPages: number;
  customDomain: boolean;
  hideBranding: boolean;
  advancedAnalytics: boolean;
  zeroFeeCommerce: boolean;
}

export const PLAN_LIMITS: Record<PlanTier, PlanLimits> = {
  free: {
    maxPages: 3,
    customDomain: false,
    hideBranding: false,
    advancedAnalytics: true,
    zeroFeeCommerce: false,
  },
  pro: {
    maxPages: 50,
    customDomain: true,
    hideBranding: true,
    advancedAnalytics: true,
    zeroFeeCommerce: true,
  },
};

export function getPlanLimits(tier: PlanTier = "free"): PlanLimits {
  return PLAN_LIMITS[tier] || PLAN_LIMITS.free;
}

export function canUseFeature(tier: PlanTier, feature: ProFeature): boolean {
  const limits = getPlanLimits(tier);
  switch (feature) {
    case "customDomain":
      return limits.customDomain;
    case "hideBranding":
      return limits.hideBranding;
    case "unlimitedPages":
      return limits.maxPages > 3;
    case "advancedAnalytics":
      return limits.advancedAnalytics;
    case "zeroFeeCommerce":
      return limits.zeroFeeCommerce;
  }
}
