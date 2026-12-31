# F03 — Two-hour availability, platform-paid claim and private voucher

## Before login

Start [preview-v4](../SKILL.md). Seeded meals are all-day. Use [F02](funding.md) to publish and fund a distinct meal whose next pickup opens more than two hours from now. Also keep an eligible funded meal. Record the local time zone and the original UTC+8 daily slots. Sign out before inspecting 今天的菜单 → 全部餐品 (`#stores`).

1. On the closed-window meal expect a disabled 领取餐食 button, 下次可领 and the next 取餐 time in the user's local time. Confirm it is excluded from 可领取. No login, claim review, reservation, cooldown, voucher or transaction should result. Compare inventory before and after, and check the recipient can still claim the eligible meal.
2. Verify the funded version's slots, including overnight rollover. For 11:00–14:00 and 17:00–20:00 in UTC+8, at 14:00 the next claim starts at 15:00:01 and pickup at 17:00. A 15:00:00 claim expires exactly at opening. The two half-open intervals need at least one second of overlap. The menu clock should update as the boundary passes. Match absolute instants across browser and original time zones.
3. Where multiple funded versions exist, count only eligible portions. Use the first eligible funded batch. If all batches are blocked, show the earliest next opportunity. 今日休息 alone is informational. New funding deadlines and availability of previously funded portions are independent.

## Eligible meal and stale availability

1. While signed out select 领取餐食 on the eligible meal. Complete [F06](wallet-login.md) as 领取者. Expect the original selection's review in 我的餐券 (`#mine/coupons`) with local hours, UTC+8 source version and voucher lifetime. Test 取消 separately. Connection and login alone must not claim.
2. Confirm once with 确认领取. No recipient transaction or additional wallet signature. Observe the original pending request as it refreshes. After confirmation the voucher may open automatically. If a receipt is shown use 打开餐券. For an unresolved result use 查询原领取 only. A refresh, retry of a read or account switch cannot create another claim.
3. Correlate one finalized issuance, the original batch, one fewer eligible portion and unchanged recipient native balance. Confirm the blocked batch remains untouched. Use HTTP/PG/Anvil evidence for balances and reservation state. A browser label alone cannot prove these.
4. Separately exercise a stale menu where the service rejects review or confirmation with 409 CLAIM_WINDOW_UNAVAILABLE. Expect an explicit no-quota-used message and the next claim and pickup times in Beijing time. A definitive rejection, including one from the processor, must clear the pending claim. A still-unknown result must stay bound to its original request. Use `tests/catalog-entry.test.mjs`, backend `claims.test.mjs` and `runtime.test.mjs`, and the [contract recipe](contracts.md) for race and inclusion boundaries. Distinguish test fixtures from a browser observation.

## Voucher privacy

Open the original wallet's voucher. Check local expiry, the original UTC+8 terms under 餐券保存链接 and the restriction on generating codes outside the valid window. Keep all links and codes in memory. Avoid copying private contents to a shared clipboard. Check the save-link feedback only in a disposable environment with an isolated clipboard.

Sign out and revisit the synthetic link. A different wallet must see no private voucher, save-link input, QR or code. Sign back in with the original wallet and recover the voucher. Select 生成短时取餐码 only when ready for [F04](fulfillment.md). The six-digit display must expire by the earliest of 120 seconds, voucher expiry and the original pickup window end. Never retain the QR, code or private URL.

The two-hour pickup gate is separate from the target's voucher lifetime and account cooldown. Inspect the selected manifest before making a timing assertion. A local V4 result does not change an existing deployment.
