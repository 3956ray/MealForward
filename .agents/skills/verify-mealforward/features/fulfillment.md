# F04 — Handover to merchant funds

## Sub-features
Check short code, exclusive processing, actual handover acknowledgement, chain time, manual legacy settlement, V3 platform automatic settlement.

## How to get to it (user POV)
Recipient shows code in original meal window → merchant 工作台 / 验券 (`#merchant/verify`) → check → start processing → actually hand over meal → confirm once. Observe 收款记录 (`#merchant/payouts`).

## Driving it with local HTTP and Codex CUA
Compatibility runner obtains AWAITING_HANDOVER + canConfirmHandover, submits handover and waits CONFIRMED. It later advances only Anvil +181 seconds, submits **merchant manual** settlement, checks merchant balance +7 test-USDC and escrow balance equals remaining liability, even after the kitchen closes.
Expected V3 user requirement: after confirmed handover and >=180 chain seconds platform submits to immutable merchant address; closing browser cannot stop it. This runner does **not** exercise V3. A separate V3 worker instance/run, persisted queue, finalized transfer evidence and browser closure are required. The new `verify-v4` scenario now exercises real PG-backed automatic settlement together with refunds on local V4. V3 real-chain automatic-settlement regression also runs in the backend suite. These still do not prove actual MetaMask/public deployment or browser closure, and must not be labelled as such.

## Gotchas
+181 success does not prove 179 rejection, exact 180 boundary, exclusive concurrency, retry safety or arbitrary caller restrictions. Need explicit negative/race tests. A countdown or “已到账” label is not transfer evidence. Free host sleeping can delay execution; do not promise arrival at exactly second 180.
