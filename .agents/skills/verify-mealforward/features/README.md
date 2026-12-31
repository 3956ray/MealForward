# MealForward Feature Map

[F02–F05 contract checks](contracts.md) · [December 14 evidence](../../../../docs/verification/2026-12-14-contracts.md). V4 timing, partial refunds and automatic settlement have distinct Foundry and local integration assertions. [V4 closure and ledger evidence](../../../../docs/verification/2026-12-14-v4-ledger.md) covers automatic payouts separately from the compatibility HTTP route.

Core features, prioritized for user discovery and money/fulfilment safety. Expectations reference [source decisions](../references/sources.md); execution instructions are not acceptance evidence. Read the latest run report in `docs/verification/` for what actually passed.

| ID | Feature / entry | Preconditions | Evidence required |
|---|---|---|---|
| F01 | [Navigation and language](navigation.md) — `/product-v2/index.html#home` | Public seeded local preview | Desktop and mobile navigation, Español / English / 中文, historical version when available |
| F02 | [Publish and fund a meal](funding.md) — `#merchant/meals`, `#stores` | Merchant + donor, local test assets | Confirmed catalog/funding plus UI for form behavior |
| F03 | [Claim and private voucher](claim.md) — `#stores`, `#mine/coupons` | Funded portion, eligible recipient | Disabled before login when blocked, stale 409, platform-paid issuance and original-wallet access |
| F04 | [Handover and settlement](fulfillment.md) — `#merchant/verify`, `#merchant/payouts` | Valid voucher, merchant session | Chain handover time and merchant balance, V4 worker separately from V3 |
| F05 | [Closure and refunds](closure.md) — `#merchant/settings` | Own kitchen with unused + handed-over portions | Separate permanent closure from 180-day refunds. Check cancellation, eligibility and payer balance. |
| F06 | [Wallet login](wallet-login.md) — 钱包登录 / 我的 | Local synthetic wallet | One provider choice, checked SIWE, cancellation, switch, logout and private access |

For a fresh [V4 browser run](../SKILL.md), begin with F01 and F06, publish and fund as merchant and supporter in F02, claim as recipient in F03, then return to the merchant for F04. Use a separate disposable kitchen for F05. In each step record what refreshed automatically, what required an explicit query and what is proved by finalized chain evidence.

Track each assertion separately. A successful HTTP path does not establish browser behavior. The width, language, accessibility and history checks are scoped samples. Mark real mobile devices, external wallets, historical data, camera, failures and restarts unavailable unless independently exercised.

See [dated coverage and next verification work](../references/current-status.md).

December 13: [current local tests, V4 HTTP proof and public V3 status](../../../../docs/verification/2026-12-13-repo-baseline.md). See the [V4 three-role browser run](../../../../docs/verification/2026-12-13-p1.md) for F02–F04 and the remaining negative cases.

Earlier run: `docs/verification/2026-11-17-refresh.md` (2026-11-17): F01 browser navigation/language covered; V4 HTTP assertions covered separately; impact aggregation warning remains unverified.
