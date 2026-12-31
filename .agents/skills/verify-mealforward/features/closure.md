# F05 — Permanent closure and refunds

## Sub-features
Invalidate unused vouchers, return original payer's funds once, release affected recipient cooldown, preserve handed-over liabilities.

## How to get to it (user POV)
Exercise only a disposable preview-v4 kitchen. Count the seed and any additional funded portions before closing. Record payer and merchant balance baselines in role aliases. Include one valid unused voucher and one handed-over portion when the fixture allows. Use [F06](wallet-login.md) as merchant, then 我的 → 商家工作台 (mobile 工作台) → 厨房设置 (`#merchant/settings`) → 永久停业与退款. 今日休息 is a separate setting.

Check that 审核永久停业 is disabled until acknowledgement. Review the irreversible effect, confirm the original closure with 核对无误，钱包确认, and query only that operation. Use 刷新停业与退款状态 to inspect each batch. On V4 the platform processes eligible refunds without a second merchant signature. Never export the payer or payee address fields. As supporter check 我的支持 → 已退款 and actual balance changes. As recipient check invalidation, no code and eligibility at another kitchen where available. Check the handed-over merchant payout via [F04](fulfillment.md).

## Driving it with local HTTP and Codex CUA
The compatibility `verify` HTTP scenario funds three 7-unit meals, hands over one, claims a second unused voucher, then closes the kitchen. Expect unused voucher CANCELLED, its wallet nextEligibleAt=0, 14 units refunded to original donor. Repeat same refund request: same confirmed operation and no second balance increase. Create another kitchen/meal and claim using the released wallet; expect eligible. Finally settle the already handed-over 7 units to merchant.

## V4 long-unused funding and closure

Use the [contract recipe](contracts.md) and the [confirmed policy](../../../../docs/superpowers/2026-11-11-unused-funding-refund.md). In verify-v4 the worker processes a separate deadline for each funding block timestamp plus 15,552,000 seconds. Verify the funding transaction is final. At the deadline, stop new claims from that batch, refund unused eligible portions to the original payer, and protect each valid voucher until its own expiry. Handed-over portions remain payable. Check orders and actual balance changes rather than relying on status labels. Platform submission is automatic. Eligibility time does not guarantee immediate payment.

Permanent closure cancels unused vouchers immediately and releases affected cooldowns. Today-rest is a separate setting. The [V4 Foundry cases](../../../../mvp-contracts/test/ProductEscrowV4.t.sol#L133) cover distinct timestamps, just before and at deadline, expiry, settlement, and closure after a partial refund. Verify-v4 returns after the long-unused scenario. Run verify separately for compatibility closure. Run `node .agents/skills/verify-mealforward/scripts/run.mjs verify-closure-v4` for V4 closure HTTP on a fresh instance. Expect 14 TEST refunded, 7 settled and a separate 5 TEST active at the next kitchen. Verify the payer balance and the order, cooldown release, successful second claim, merchant credit and 5 TEST escrow liability. Do not apply those fixed HTTP amounts to a seeded browser preview. Reconcile its actual batches, including the seed, against each independent transfer. Partial RPC failures and mixed-version histories need separate runs.
