// Immutable funded terms use sorted, non-overlapping [start, end) minutes in UTC+8.
// The pickup requirement is independent of any longer on-chain cooldown policy.
const DAY = 86400, OFFSET = 8 * 3600, HORIZON = 2 * 3600;
const localMidnight = now => Math.floor((now + OFFSET) / DAY) * DAY - OFFSET;

export function windowEnd(windows, now) {
  const day = localMidnight(now);
  const slot = windows.find(([start,end]) => day + start * 60 <= now && now < day + end * 60);
  return slot ? day + slot[1] * 60 : 0;
}

// null means at least one second of overlap. At exactly expiry a voucher is
// already invalid, so e.g. for 17:00 the first valid second is 15:00:01.
export function claimWindowBlock(windows, now) {
  const day = localMidnight(now);
  const slot = windows.find(([,end]) => day + end * 60 > now);
  const nextPickupAt = slot ? day + slot[0] * 60 : day + DAY + windows[0][0] * 60;
  if (nextPickupAt < now + HORIZON) return null;
  return {error:'CLAIM_WINDOW_UNAVAILABLE', nextClaimAt:nextPickupAt - HORIZON + 1, nextPickupAt};
}

// Different funded versions of the same meal can have different hours.
// Keep FIFO among usable batches. Otherwise report the earliest next opportunity.
export function selectClaimBatch(batches, storeId, mealId, now) {
  let earliest, firstTime = Infinity;
  for (const entry of batches) {
    if (entry.intent.storeId !== storeId || entry.intent.mealId !== mealId || entry.claimable === 0n) continue;
    const blocked = claimWindowBlock(entry.meal.windows, now);
    if (!blocked) return entry;
    if (blocked.nextClaimAt < firstTime) {
      earliest = entry;
      firstTime = blocked.nextClaimAt;
    }
  }
  return earliest;
}
