# F03 — Platform-paid Claim and private voucher

## Sub-features
Eligibility, funded inventory, claim without recipient transaction confirmation, original-wallet-only voucher, short-lived display credential.

## How to get to it (user POV)
Recipient logs in → 厨房 → funded meal → 领取 → 我的餐券 (`#mine/coupons`) → open voucher → 出示取餐码. Use the original meal time window and expiry shown on the voucher.

## Driving it with local HTTP and Codex CUA
Full HTTP scenario claims during today-rest, runs the platform claim processor, waits CONFIRMED, compares recipient native balance before/after (unchanged), and reads voucher with original session. Expect successful platform-paid claim and retrievable voucher. For browser seed preview, choose recipient local bridge, log in and claim: a sign-in message is distinct from a claim transaction. Observe private voucher after success; do not save its code/link in public artifacts.
Negative cases: log out/switch wallet then open saved link; expect private contents withheld, not the prior wallet's voucher. Test these separately before claiming access-control acceptance.

## Gotchas
Local test policy is not proof of production 72-hour configuration. Test interval/expiry 2h, formal 72h is a requirement; inspect selected manifest before timing assertions. Never inject a session or bypass auth to reach a blocked page. Cross-contract wallet cooldown, expiry return-to-pool and concurrent claims remain separate scenarios.
