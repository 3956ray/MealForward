2026-12-14 · [F06 wallet picker and cancellation](../../../../docs/verification/runs/2026-12-14T10-01-36-635Z-42fe1511/README.md) at bb8d117. Browser login and logout passed for a synthetic supporter. Select a wallet, review the account and click 签名登录 before signing. Real extension approval and multi-role flows were outside this run.

2026-12-14 · [Main checkout rerun](../../../../docs/verification/2026-12-14-audit-sync.md) at 138ddfe. Three fresh isolated HTTP runs and 664 tests passed. Use the contract recipe to repeat. Permanent closure in the browser is still unverified.

2026-12-14 · [V4 ledger checks](../../../../docs/verification/2026-12-14-v4-ledger.md). Foundry 134 passes including 14 V4 cases, 1,024 randomized inputs and 2,048 invariant steps. Five read-projection proofs passed under stated assumptions. V4 closure, V4 long-unused and compatibility HTTP all passed separately. V4 browser closure and independent security review remain open. Earlier snapshots below are historical.

2026-12-14 · [V4 tools and evidence](../../../../docs/verification/runs/2026-12-14-tools/README.md). Slither confirmed code structure, policy constants and both V4 build pins. Halmos checked five properties of a separate arithmetic model. Both evidence classes supplement the earlier F02–F05 regression. Independent security review remains open.

2026-12-14 · [Contract review and Pstack evidence](../../../../docs/verification/2026-12-14-contracts.md), c5df53a. F02–F05 local contract assertions passed. Seven V4 cases within 127 Foundry passes. Both HTTP runs completed. V4 covers automatic settlement and long-unused refunds. Compatibility covers permanent closure. [Reproduce](../features/contracts.md). V4 full-stack closure and independent audit remain open.

2026-12-14 · [F06 wallet login and F02–F04 local regression](../../../../docs/verification/2026-12-14-wallet-regression.md). Use preview-v4 with fresh synthetic accounts. Impact is available on this local target. Physical camera and live wallet verification remain separate.

Earlier V4 work on `codex/mealforward-v4-pstack-20261213` is recorded in the [P1 browser and CI report](../../../../docs/verification/2026-12-13-p1.md). Use `preview-v4` for three roles. The default `preview` runs the compatibility contract. For the UI regression after 7710ffd require both network labels to agree with doctor (31337 and contractVersion 4). Check the latest HANDOFF for run evidence. Historical work below predates this run.

Earlier review: [2026-12-13 repository baseline](../../../../docs/verification/2026-12-13-repo-baseline.md). The November snapshot below is historical.

# Current handoff snapshot — 2026-11-17

Main checkout: `/Users/mili/Documents/Developer/mealforward-phase6-release`.
Repository: https://github.com/3956ray/MealForward
Branch: `codex/mealforward-product-mvp-20261031`; HEAD: `4285f31fae93e6dbc35d0a44f47e174c48cbcb6e` plus existing uncommitted V4 changes. HEAD alone does not identify the tested code; use run provenance hashes. Never overwrite those changes during verification.

This snapshot reconciles HANDOFF and retained evidence, not a fresh execution. Later HANDOFF entries supersede it. Production/CI status has not been queried.

| Feature | Latest retained evidence | Still needed |
|---|---|---|
| F01 Navigation/language | Nov 17 browser: language switch, public routes, back/reload persistence, menu | Private-route authorization, responsive and keyboard matrix |
| F02 Publish/fund | Nov 17 V4 HTTP/PG/Anvil: SIWE, publish/catalog, exact approval/funding | Real browser form/payment journey, atomic wallet batch |
| F03 Claim/voucher | Nov 17 V4 HTTP: platform gas, original-wallet lookup | Browser journey, negative private-access cases |
| F04 Handover/settlement | Nov 17 V4 HTTP: automatic settlement | Browser handover, exact time boundaries; do not call this V3 acceptance |
| F05 Closure/refund | Nov 17 V4 HTTP: 180-day partial refund, protected voucher, expiry refund | Permanent closure not rerun Nov 17; financial UI and recovery branches |

Evidence root `docs/verification/runs/`: V4 `2026-11-17T08-32-59-838Z-3b25ebda`; browser `2026-11-17T08-33-18-206Z-e8b9a79f`. Report: `docs/verification/2026-11-17-refresh.md`. Both cleanup records show stopped owned services and retained evidence. Source/component/HTTP/browser/real-wallet/public-production remain distinct evidence classes.

## Historical next steps from November

1. Start `preview-v4`, wait for PREVIEW_READY, confirm doctor and seeded catalog. Investigate the observed impact-page unavailable-data warning with fresh instance checks and sanitized observations; root cause is unknown. Navigation success does not prove aggregation correctness.
2. Drive F02/F03/F04 with synthetic local identities and capture actions plus visible outcomes. Check financial side effects against confirmed chain evidence. Do not substitute old screenshots for new runs.
3. Drive V4 F05 closure and refund UI separately from the compatibility `verify` scenario. Confirm requirement uncertainties before assertions; no product fixes or deployment implied by verification.

CUA connectivity is no longer a known blocker. Real-wallet/public acceptance, independent review and production V4 readiness remain unproven. Fixed 180 days starts at each funding confirmation; valid vouchers retain original expiry and platform pays refund gas. These recorded user decisions override earlier historical undecided notes.
