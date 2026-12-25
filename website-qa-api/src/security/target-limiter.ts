/**
 * Ephemeral in-memory per-target rate limiter (no database, auto-pruned TTL).
 */
const targetHits = new Map<string, number[]>();

export function allowTargetAudit(origin: string, maxPerMin: number, now = Date.now()): boolean {
  const windowMs = 60_000;
  const prev = (targetHits.get(origin) || []).filter(ts => now - ts < windowMs);
  if (prev.length >= maxPerMin) {
    targetHits.set(origin, prev);
    return false;
  }
  prev.push(now);
  targetHits.set(origin, prev);

  // Bound memory if many distinct targets are tested
  if (targetHits.size > 1000) {
    for (const [k, list] of targetHits.entries()) {
      if (list.every(ts => now - ts >= windowMs)) targetHits.delete(k);
    }
  }
  return true;
}
