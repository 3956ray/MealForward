# MealForward Feature Map

Core features, prioritized for user discovery and money/fulfilment safety. Expectations reference [source decisions](../references/sources.md); execution instructions are not acceptance evidence. Read the latest run report in `docs/verification/` for what actually passed.

| ID | Feature / entry | Preconditions | Evidence required |
|---|---|---|---|
| F01 | [Navigation and language](navigation.md) — `/product-v2/index.html#home` | Public seeded local preview | Real browser actions and observed language/route |
| F02 | [Publish and fund a meal](funding.md) — `#merchant/meals`, `#stores` | Merchant + donor, local test assets | Confirmed catalog/funding plus UI for form behavior |
| F03 | [Claim and private voucher](claim.md) — `#stores`, `#mine/coupons` | Funded portion, eligible recipient | Platform-paid chain operation, private access checks |
| F04 | [Handover and settlement](fulfillment.md) — `#merchant/verify`, `#merchant/payouts` | Valid voucher, merchant session | Chain handover/time/recipient balance; V3 worker separately |
| F05 | [Closure and refunds](closure.md) — `#merchant/settings` | Own kitchen with unused + handed-over portions | Cancellation, eligibility release, original payer balance |
| F06 | [Wallet login](wallet-login.md) — 钱包登录 / 我的 | Local synthetic wallet | Cancel, sign, inspect verified account, switch, sign out and check private access |

Coverage is assertion-level. A positive HTTP path passing does not mark all sub-features verified. Dashboard aggregation, responsive matrix, accessibility, external/mobile wallets, failures/restarts and cross-version migration are outside this initial map; add separate maps when working on them.

See [dated coverage and next verification work](../references/current-status.md).

December 13: [current local tests, V4 HTTP proof and public V3 status](../../../../docs/verification/2026-12-13-repo-baseline.md). See the [V4 three-role browser run](../../../../docs/verification/2026-12-13-p1.md) for F02–F04 and the remaining negative cases.

Earlier run: `docs/verification/2026-11-17-refresh.md` (2026-11-17): F01 browser navigation/language covered; V4 HTTP assertions covered separately; impact aggregation warning remains unverified.
