# 留膳 verification foundation — 2026-11-11

## Deliverables

Project skill: `.agents/skills/verify-mealforward/SKILL.md`; Feature Map: `.agents/skills/verify-mealforward/features/README.md`; reproducible helper: `.agents/skills/verify-mealforward/scripts/run.mjs`.

Investigated HEAD: `4285f31fae93e6dbc35d0a44f47e174c48cbcb6e`. Only verification assets and this handoff changed. No application code, cloud configuration, real funds, merge or deployment changed. Existing latest deployment is historical HANDOFF information, not revalidated here.

## Actual run: real local HTTP / PG / Anvil

Evidence: [full-stack run](runs/2026-11-11T09-04-04-194Z-1b0f7a5e/result.json), [instance checks](runs/2026-11-11T09-04-04-194Z-1b0f7a5e/doctor.json), [source/build provenance](runs/2026-11-11T09-04-04-194Z-1b0f7a5e/provenance.json), [cleanup and retained hashes](runs/2026-11-11T09-04-04-194Z-1b0f7a5e/cleanup.json).

Commands: `forge build` (passed, cached build and existing lint notices), `npm run build:catalog` (passed), `node .agents/skills/verify-mealforward/scripts/run.mjs verify` (exit 0, COMPLETE). Fresh local instance passed UI/catalog HTTP 200, chain 31337, READY/no worker error, served bundle matching checkout build.

The existing `runAcceptanceScenario` drove these actions sequentially through real user-facing HTTP, real SIWE sessions and local-chain transactions; no mocked responses. Its successful return means all intermediate throws/assertions were passed. It does not export raw HTTP/wallet journals for privacy; the sequence below documents the inspected scenario, while result.json is the actual aggregate assertion output.

| Step | Operation | Observable result asserted |
|---|---|---|
| 1 | Log in merchant/donor/recipient with fresh SIWE challenges | Backend sessions permit their user operations |
| 2 | Register kitchen; draft and publish 12 portions at 7 test-USDC | Registration/publication reach CONFIRMED |
| 3 | Set today-rest; donor approves 21 and funds three portions | Exact approval and funding reach CONFIRMED separately |
| 4 | Recipient claims during rest; platform processes claim | CONFIRMED, original session reads voucher; recipient native balance unchanged |
| 5 | Display/check code, acquire handling right and confirm handover | AWAITING_HANDOVER/canConfirm; handover CONFIRMED |
| 6 | Second unused voucher; permanently close kitchen | Unused voucher CANCELLED; nextEligibleAt becomes zero |
| 7 | Refund two unserved meals to original donor, repeat same request | Balance increases by 14 exactly once; repeat returns same confirmed operation |
| 8 | Released wallet claims at another newly registered kitchen | Normal eligibility path confirms claim |
| 9 | Advance local chain +181 seconds; merchant settles handed-over meal | Merchant receives 7; escrow token balance equals remaining liability |

Important precision: ProductEscrow compatibility contract, **manual settlement**. No V3 automatic worker or real MetaMask tested. The runner's human-readable label includes “immutable publication”, “exclusive handler” and “180-second wait”; actual coverage is the positive checks above, not a proof of every immutability/concurrency/time-boundary invariant.

## Browser attempt

Separate seeded preview: [doctor](runs/2026-11-11T09-07-09-729Z-220c8628/doctor.json), [attempt](runs/2026-11-11T09-07-09-729Z-220c8628/browser-attempt.json), [cleanup](runs/2026-11-11T09-07-09-729Z-220c8628/cleanup.json).

Seed and server startup succeeded. Codex browser create-tab timed out after 30 seconds; subsequent get-state also timed out and reset the kernel. No rendered UI state or screenshot available. Navigation/language remains **BLOCKED**, not passed; no shell browser bypass attempted. Browser tab creation outcome unknown because tool timed out; no user tab was closed. The owned local server is stopped, so any created preview tab is inert.

## Feature coverage

| Feature | Actual result | Not yet verified |
|---|---|---|
| F01 navigation/language | Browser blocked | Rendered routes, toggle/persistence, responsive/accessibility |
| F02 publish/fund | Local HTTP happy path passed | UI forms, single-store negative case, batch payment, unknown/refusal/expiry recovery |
| F03 Claim/private voucher | Platform-paid claim and original-session read passed | Wrong-wallet denial, UI clearing, expiry/concurrency/cross-version cooldown |
| F04 fulfilment | Local handover/manual settlement/balance passed | V3 unattended settlement, 179 rejection/exact180, manual-auto race, real wallets |
| F05 closure/refunds | Cancellation, original-payer refund/idempotence, immediate other-kitchen claim passed | UI danger flow, failure/restart/cross-version scenarios, unspecified long-unused deadline |

## Cleanup and durability

Both helpers finished COMPLETE. Both cleanup reports show HTTP/RPC unavailable, PG stopped, scratch removed and retained artifact hashes matching. Evidence lives under docs/verification/runs, outside scratch. A final independent digest reread is recorded in `evidence-audit.json`, including the browser failure record after cleanup.

## Remaining blockers / next run

- Restore Codex browser tool connection, rerun preview and F01 using visible controls. No request for real funds or login secrets is needed.
- Add an explicitly isolated V3 worker harness before claiming the automatic-settlement feature. Do not silently substitute legacy manual settlement.
- Skill-creator's stock validator initially failed because system Python lacked PyYAML; structural/link/script checks are recorded separately. This is a tooling issue, not a product failure.
- Full existing unit/contract/CI suites were not rerun; this work ran the targeted full-stack baseline only. No independent multi-agent or security audit claimed.
- Ask about the long-unused refund deadline only when that behavior enters scope; no arbitrary value encoded.
