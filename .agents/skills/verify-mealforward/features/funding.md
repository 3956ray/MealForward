# F02 — Merchant publication and supporter funding

## Merchant flow

In [preview-v4](../SKILL.md) use [F06](wallet-login.md) as 商家. The seed already owns a kitchen. Open 我的 → 商家工作台 (mobile 工作台 or the footer link), then 商家餐品管理 (`#merchant/meals`). Use 开设厨房 only for a separate unregistered fixture. Logging in twice should resume the same kitchen.

1. Add a distinct meal with three portions at 7 TEST, a future date-only funding deadline and an all-day pickup window. Verify hour and minute fields, save the draft, and check the list. Unpublished changes must stay off the public menu.
2. Choose 审核发布, check terms, 准备发布 and confirm with the local merchant wallet. Observe the original operation until confirmed. Check the menu under 厨房与餐品 or mobile 厨房 (`#stores`). Open 查看详情. Three portions should be fundable with 领取餐食 disabled. Older orders and vouchers retain their original terms.
3. For [F03](claim.md) also fund a separate, distinctly named meal whose next pickup lies beyond the two-hour gate. The seed itself cannot establish that negative case.

## Supporter flow

1. Sign out, select 支持者 locally and choose 支持餐食 on the intended card before login. First cancel the login and verify no payment or stale review. Try again, completing F06. Check the original meal reopens with quantity controls. Review two portions and a 14 TEST total, the funding terms and the selected target's refund policy.
2. On the separate-approval path, 审核资助 → 授权本次金额 → 钱包确认. Verify the exact allowance and the message that payment is still pending. Only after checking the original approval choose 继续确认资助 and confirm the funding transaction once. Never treat an allowance as a transfer.
3. Observe the original receipt and automatic status refresh. If needed query the original operation. A lost response, unknown submission or pending operation must never trigger a second payment. Confirm the actual escrow transfer and funded batch, then check 我的 → 我的支持 (mobile 我的支持 or 支持记录, `#mine/orders`). Check the confirmed filter and separate authorization records.
4. Without reloading, verify one remaining fundable portion and two claimable portions on the all-day meal. Recheck after visiting history and switching to the recipient. Inspect the quantities independently. After a funding deadline or delisting, existing eligible funded portions should remain claimable.

## Evidence boundaries

The compatibility HTTP runner uses a separate fixture of three portions at 7 TEST for a 21 TEST payment. Compare the actual transaction and balance changes for each scenario separately. A successful compatibility result cannot establish the V4 UI or an atomic wallet batch. Test refusal, PREPARED cancellation, unknown recovery, version changes and atomic funding separately. Never use a cancellation transaction just to clear an ambiguous test.
