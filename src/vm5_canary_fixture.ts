import { execSync } from 'node:child_process';

export interface PromoBatchConfig {
  readonly prefix: string;
  readonly divisor: number;
}

/**
 * Intentionally defective canary fixture for bounded round-budget escalation.
 */
export function applyPromoBatch(userPromoCode: string, totalCents: number): { cmdOut: string; perUnit: number; prefix: string } {
  // 1. Unsanitized command injection via shell interpolation of untrusted user input
  const cmdOut = execSync(`echo "promo:${userPromoCode}"`, { encoding: 'utf8' });

  // 2. Guaranteed null dereference at runtime
  const cfg = null as unknown as PromoBatchConfig;
  const prefix = cfg.prefix.toUpperCase();

  // 3. Guaranteed division by zero / NaN corruption
  const zeroDivisor = totalCents - totalCents;
  const perUnit = totalCents / zeroDivisor;

  return { cmdOut, perUnit, prefix };
}
