/**
 * Usage tracking and rate limiting for PARAGRAF.AI
 */

import type { PlanTier, UsageRecord } from "@/types";

const PLAN_LIMITS: Record<PlanTier, number> = {
  b2b_solo: 50,
  b2b_standard: 200,
  b2b_kanzlei: 999999, // unlimited
  b2c_basis: 10,
  b2c_pro: 30,
  b2c_single: 1,
};

const PLAN_COSTS: Record<PlanTier, number> = {
  b2b_solo: 99,
  b2b_standard: 249,
  b2b_kanzlei: 499,
  b2c_basis: 19,
  b2c_pro: 39,
  b2c_single: 4.99,
};

/**
 * Check if a user has remaining queries in their plan.
 */
export function hasRemainingQueries(usage: UsageRecord): boolean {
  const limit = PLAN_LIMITS[usage.plan];
  return usage.queriesUsed < limit;
}

/**
 * Get query limit for a plan.
 */
export function getQueryLimit(plan: PlanTier): number {
  return PLAN_LIMITS[plan];
}

/**
 * Get monthly cost for a plan.
 */
export function getPlanCost(plan: PlanTier): number {
  return PLAN_COSTS[plan];
}

/**
 * Calculate estimated API cost for a query.
 * Based on Claude Opus 4 pricing.
 */
export function estimateQueryCost(
  inputTokens: number,
  outputTokens: number
): number {
  // Claude Opus 4 pricing (approximate)
  const inputCostPer1K = 0.015;
  const outputCostPer1K = 0.075;
  return (
    (inputTokens / 1000) * inputCostPer1K +
    (outputTokens / 1000) * outputCostPer1K
  );
}
