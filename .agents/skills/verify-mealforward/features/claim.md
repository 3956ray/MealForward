# F03 — Platform-paid Claim and private voucher

## Sub-features
Eligibility, funded inventory, claim without recipient transaction confirmation, original-wallet-only voucher, short-lived display credential.

## How to get to it (user POV)
Recipient logs in → 厨房 → funded meal → 领取 → 我的餐券 (`#mine/coupons`) → open voucher → 出示取餐码. Use the original meal time window and expiry shown on the voucher.

## Two-hour pickup gate · product decision 2026-12-29

Use the funded version's daily UTC+8 slots. The half-open interval from claim through two hours must overlap a pickup interval by at least one second. A separate longer lifetime or cooldown does not extend this gate. The existing informational rest flag is outside this change.

1. In preview-v4 publish and fund a meal whose next opening is over two hours away. Sign in as recipient and click 领取餐食. Expect no confirmation, voucher or platform transaction, an explicit no-quota-used message, and both next claim and pickup date/time in Beijing time. Check an overnight case. At 14:00 with 11:00–14:00 and 17:00–20:00 slots, expect 15:00:01 and 17:00:00. A 15:00:00 voucher expires at opening.
2. Without changing wallets, claim a currently available meal. Confirm exactly one issued voucher on the funded batch, no native fee for the recipient and no reduction of the first batch. Complete F04. Keep codes and voucher links out of evidence.
3. Run claims.test.mjs and runtime.test.mjs for refusal at review, confirmation and queue processing. Use fresh Foundry V4 tests for inclusion after close, immutable versions and next-day boundaries. A definitive rejection releases the pending request. Never resend an unknown transaction. Existing deployed contracts have no retroactive change.

## Driving it with local HTTP and Codex CUA
Full HTTP scenario claims during today-rest, runs the platform claim processor, waits CONFIRMED, compares recipient native balance before/after (unchanged), and reads voucher with original session. Expect successful platform-paid claim and retrievable voucher. For browser seed preview, choose recipient local bridge, log in and claim: a sign-in message is distinct from a claim transaction. Observe private voucher after success; do not save its code/link in public artifacts.
Negative cases: log out/switch wallet then open saved link; expect private contents withheld, not the prior wallet's voucher. Test these separately before claiming access-control acceptance.

## Gotchas
Local test policy is not proof of production 72-hour configuration. Test interval/expiry 2h, formal 72h is a requirement; inspect selected manifest before timing assertions. Never inject a session or bypass auth to reach a blocked page. Cross-contract wallet cooldown, expiry return-to-pool and concurrent claims remain separate scenarios.
