# F04 — Handover to merchant funds

## Sub-features
Check short code, exclusive processing, actual handover acknowledgement, chain time, manual legacy settlement, V3 and V4 platform automatic settlement.

[Contract evidence](contracts.md) distinguishes the V4 Foundry +179 rejection and +180 success from actual worker completion. The V4 integrated scenario advances to the funding refund deadline, so its final merchant balance proves eventual payment only. The compatibility path below uses manual settlement.

## How to get to it (user POV)
Recipient opens the original voucher in its valid pickup window and selects 生成短时取餐码. Keep the value in memory. Change local identity and use [F06](wallet-login.md) as merchant. Open 我的 → 商家工作台 (mobile 工作台), then 验券与结算 (`#merchant/verify`). Enter the code and select 检查餐券 → 开始处理此餐券. Verify the meal, simulate handover, acknowledge it, and confirm once. Open 收款记录 (`#merchant/payouts`). Never retain the typed code or the merchant's full receiving address in evidence.

## Driving it with local HTTP and Codex CUA
Compatibility runner obtains AWAITING_HANDOVER + canConfirmHandover, submits handover and waits CONFIRMED. It later advances only Anvil +181 seconds, submits **merchant manual** settlement, checks merchant balance +7 test-USDC and escrow balance equals remaining liability, even after the kitchen closes.
Expected V3 user requirement: after confirmed handover and >=180 chain seconds platform submits to immutable merchant address; closing browser cannot stop it. This runner does **not** exercise V3. A separate V3 worker instance/run, persisted queue, finalized transfer evidence and browser closure are required. The new `verify-v4` scenario now exercises real PG-backed automatic settlement together with refunds on local V4. V3 real-chain automatic-settlement regression also runs in the backend suite. These still do not prove actual MetaMask/public deployment or browser closure, and must not be labelled as such.

## Gotchas
+181 success does not prove 179 rejection, exact 180 boundary, exclusive concurrency, retry safety or arbitrary caller restrictions. Need explicit negative/race tests. A countdown or “已到账” label is not transfer evidence. Free host sleeping can delay execution; do not promise arrival at exactly second 180.

## V4 browser check

Run `preview-v4` and wait for PREVIEW_READY. Use a new meal distinct from the seeded ones. In the original wallet generate the short code only when ready to switch identities. Never save a code, QR, private link or signing prompt. In the merchant session check the code, confirm the meal, start processing, verify the disabled confirmation before acknowledging the simulated handover, then confirm once with the local merchant wallet. Query only the original request until confirmed. Use 刷新处理记录 and 刷新结算记录 separately. Automatic claim and funding receipt checks do not establish automatic payout list refresh. Close the test tab while pending and leave the worker running. Compare the Funded batch and Claimed, HandedOver and Settled voucher IDs in memory, the immutable payee, block timestamps and ERC-20 balance delta. Reopen the local URL, sign in again if needed and inspect 收款记录. Keep time and gas evidence distinct from browser labels.

After handover, expect 交餐已确认 in the operation history. The payout list alone indicates pending or settled. After worker settlement, refresh both lists, reopen the original operation and verify no stale pending label for that voucher. Use the transaction and balance checks above to establish payment.

## Pickup input

On the verification page check for 开启相机扫码 and manual entry. With an authorized camera, scan a synthetic six-digit QR. Check that video stops, leading zeros remain and the result is only entered, with no automatic check, reservation or submission. Reject unrelated QR payloads and keep manual input available when permission fails. Without a camera, record the manual path and component tests separately.
