# F05 — Permanent closure and refunds

## Sub-features
Invalidate unused vouchers, return original payer's funds once, release affected recipient cooldown, preserve handed-over liabilities.

## How to get to it (user POV)
Merchant 工作台 → 厨房设置 (`#merchant/settings`) → permanent-closure danger section → acknowledge closure → original refund records. This is distinct from 今日休息; exercise only disposable kitchens.

## Driving it with local HTTP and Codex CUA
The compatibility `verify` HTTP scenario funds three 7-unit meals, hands over one, claims a second unused voucher, then closes the kitchen. Expect unused voucher CANCELLED, its wallet nextEligibleAt=0, 14 units refunded to original donor. Repeat same refund request: same confirmed operation and no second balance increase. Create another kitchen/meal and claim using the released wallet; expect eligible. Finally settle the already handed-over 7 units to merchant.

## Gotchas
This expectation comes from the user's explicit closure decision, not current code. “Refund initiated” is not money received. Keep refund batch, payer and target version consistent. User finalized the long-unused refund period as exactly 180 days (15,552,000 seconds) on 2026-11-11, superseding the earlier half-year wording. This requirement is integrated locally in the uncommitted V4 candidate; the 2026-11-17 HTTP/PG/Anvil run covers partial refund, valid-voucher protection and expiry refund. It is not production or browser acceptance. The user confirmed each funding transaction’s on-chain confirmation time as its independent start; deadline = that confirmation time + 15,552,000 seconds. Verify different funding timestamps produce different deadlines and test just-before/at-deadline boundaries; do not start from frontend submission time. User confirmed platform-paid automatic submission; valid vouchers retain their original expiry, unused units refund afterward. V4 worker, shared nonce recovery, order API and bilingual refund UI are now integrated locally. Run `run.mjs verify-v4` for the real HTTP/PG/Anvil journey; component tests do not substitute for financial-flow browser verification, which remains untested; CUA connectivity recovered on 2026-11-17. See docs/superpowers/2026-11-11-unused-funding-refund.md and docs/verification/runs/2026-11-11-unused-refund/. Today-rest expiry returns to pool; permanent closure follows refund rules. Browser danger-dialog ergonomics, partial RPC failure and V2/V3 concurrent histories are not proven by this positive local scenario.
