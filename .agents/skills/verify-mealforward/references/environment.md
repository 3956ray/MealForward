# Environment investigation — 2026-11-11

Run from the root of your main checkout. This historical investigation started at `4285f31fae93e6dbc35d0a44f47e174c48cbcb6e`. See [HANDOFF.md](../../../../HANDOFF.md) for current deployment and verification status.

## Entrypoints and tools

- Product frontend: `t1-intents/mvp-client/catalog-entry.jsx`, `catalog-product.jsx`, `site-layout.jsx`, `site-route.mjs`; build `npm run build:catalog --prefix t1-intents/mvp-client`, output `t1-intents/public/product-v2`.
- Local all-in-one harness: `t1-intents/product-v2/acceptance-stack.mjs` / `acceptance.README.md`. Module import does not start services. Start is empty; seed prepares one kitchen/three meals/seven funded portions. Random loopback ports, fresh PG data, private Unix socket, synthetic wallets generated in memory, no .env/cloud/production keys.
- `npm test --prefix t1-intents/mvp-client`: Node tests including jsdom. `node --test t1-intents/product-v2/acceptance-stack.test.mjs t1-intents/product-v2/acceptance-wallet.test.mjs`: launch/bridge tests, full stack case opt-in via `MEALFORWARD_RUN_LOCAL_ACCEPTANCE=1`.
- Foundry tests in `mvp-contracts`; `forge build` only builds, does not equal contract test pass. Current build has existing lint notices.
- `mvp-client/tests/catalog-browser.mjs`: existing Playwright mock-API UI suite. Its screenshots live in a temporary directory deleted by cleanup. Do not cite them as durable artifacts; do not execute its browser driver when current Agent browser policy requires CUA.
- Production URL from prior HANDOFF: https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html . Last recorded deployed commit e5aa6e0; **not rechecked this round**. No deployment needed for skill work.

## Identity / data prerequisites

SIWE: pre-session → challenge → wallet signature → backend session and CSRF. Connecting a provider alone is not login. Never persist session headers/raw signatures. Local bridge is not MetaMask. Thirdweb Client ID is optional for this harness; its absence does not authorize replacing the current connector or pretending that SDK integration is verified.

Local compatibility scenario uses `ProductEscrow` artifact and manual settlement. Current product V3 automatic worker, target registry, multi-version eligibility and real wallet batch capability require separate configured validation. No cloud data is needed for this baseline.

`verify` must start empty: do not call seed first, because the scenario creates its own users/business data. `preview` seeds and is for browser paths. Restart uses a new run directory, not old wallets/data. Time travel belongs only to local Anvil; acceptance runner moves +181 seconds and does not test the 179-second rejection boundary.

## Evidence classes

Source inspection ≠ unit test ≠ real HTTP/PG/local-chain ≠ browser with local bridge ≠ actual MetaMask ≠ public production. Mark each separately, including skips. HTTP runner verifies exact approval then separate funding; it does not prove one-confirmation atomic batch support.

## 2026-11-11 V4 continuation

`run.mjs verify-v4` and `preview-v4` explicitly pass contractVersion 4 to the local acceptance stack. They deploy only to fresh 31337 and pin V4 code/version/180-day policy before enabling its existing PG-backed runtime. Default legacy modes remain unchanged. V4 automatic refunds are wired through runtime, chain adapter and shared platform outbox; production reviewed-deployment allowlist remains unchanged and does not admit V4 yet. Source and component tests plus actual HTTP/PG/local-chain evidence are recorded in docs/verification/2026-11-11-v4-integration.md.

## Current status

See [current handoff snapshot](current-status.md) for the Nov 17 evidence and browser recovery. The original investigation above is historical, not a current production-state check.
