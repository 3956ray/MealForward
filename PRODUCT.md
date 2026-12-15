# Product

<!-- impeccable:product-schema 1 -->

This brief describes the intended redesign. For shipped behavior, see [HANDOFF.md](HANDOFF.md).

## Platform

web

## Users

- **Meal Supporters (资助者)**: Individuals who want to prepay for one or more hot meals at real neighborhood kitchens with verifiable on-chain escrow and transparent fulfillment tracking.
- **Meal Recipients (领取者)**: People in the neighborhood who need a warm meal quietly and with dignity — zero income proof, zero personal explanation, gas fees sponsored by the platform, redeeming in person with a short-lived 2-minute 6-digit code/QR during dining hours.
- **Partner Kitchens / Merchants (合作厨房 / 商家)**: Independent neighborhood kitchens that publish meal offerings, verify short-lived pickup codes, hand over meals, and receive automatic escrow settlement after the 180-second post-handover window.

## Product Purpose

**留膳 · MealForward** ("留一膳，待一人 / A little kindness, forward") connects prepaid meal support with dignified neighborhood meal pickup. Every funded meal enters an on-chain escrow pool (`ProductEscrowV3` on Monad Testnet 10143), becomes claimable by anyone who needs it, and settles to the originating kitchen's fixed address only after verified in-person meal handover plus a 180-second window.

Success on the public surface means a first-time visitor immediately understands the dignified pay-it-forward mechanism, trusts that every meal is accounted for, and can smoothly browse kitchens, filter for supportable or claimable meals, and start supporting or claiming a meal in seconds on both mobile (390px) and desktop (1440px).

## Positioning

Unlike opaque charity donation portals or technical Web3 DeFi dashboards, MealForward pairs real neighborhood meal hospitality with verifiable on-chain escrow accounting — keeping recipients free of stigma or gas fees while giving supporters clear meal-by-meal fulfillment traceability.

## Operating Context

- Bilingual Chinese (`zh-CN`, default) and English (`en-US`) web application built from `t1-intents/mvp-client/` via `esbuild` into `t1-intents/public/product-v2/`.
- Accessed on both desktop browsers and mobile wallet browsers (390px, 768px, 1440px viewports).
- Public routes: `#home`, `#stores`, `#store/:id`, `#impact` (alias `#ledger`), `#about`, plus `#how` anchor.
- Authenticated / operational routes: `#mine/coupons` (`#voucher=...`), `#mine/orders`, `#merchant/*`, `#register`.
- Wallet sign-in uses an explicit MetaMask or Phantom selection. The current build still asks for a second click on the site. For the redesign, request connection on selection, then request the SIWE signature from that same provider without an intervening site button. Only the person using the extension may approve. Offer cancellation throughout and ignore stale results. See the [acceptance criteria](docs/juice-1/FRONTEND-BRIEF.md).

## Capabilities and Constraints

- **Stack**: React 19, esbuild, `@radix-ui/react-dialog`, `lucide-react`, `recharts`, `qrcode.react`, `viem`, `@wagmi/core`.
- **Stylesheet contract**: `t1-intents/mvp-client/source.css` is asserted verbatim by automated tests (`tests/product.test.mjs`); all Product V2 visual redesign lives in `t1-intents/mvp-client/catalog.css` (and component JSX/JS under `t1-intents/mvp-client/`).
- **Security & business invariants**: Do not alter smart contracts, V2/V3 API contracts, wallet login/signature/account-change guards, `UNKNOWN` recovery rules (query original only, never resend), 180-second settlement rules, or privacy boundaries (never expose private recipient refs or voucher secrets publicly).
- **Zero-regression contract**: All applicable frontend unit/DOM tests (`MF_TEST_LOCAL_PROVIDER=1 npm test --prefix t1-intents/mvp-client`) and browser acceptance tests (`tests/catalog-browser.mjs`) must pass; all bilingual strings must be maintained in `t1-intents/mvp-client/messages-en.json`.
- **Network honesty**: Always display verified network banner (`Monad Testnet · 测试资产无货币价值` / `本地验收网络 · 31337 · 测试资产无货币价值`), never claim mainnet or monetary value.

## Brand Commitments

- **Name**: `留膳 · MealForward` (external lowercase identifier `mealforward`).
- **Tagline**: `留一膳，待一人。` / `A little kindness, forward` / `One meal. A kind gesture.`
- **Redesign mandate (`juice-1`)**: User explicitly authorized replacing the previous Warm Kitchen cream/forest-green visual identity from scratch with a fresh, cohesive, high-craft visual direction and tactile frontend interactions ("juice"), to be documented in `DESIGN.md`.

## Evidence on Hand

- Real local photography assets bundled by `build-catalog.mjs`: `t1-intents/mvp-client/assets/hero-meal.jpg`, `bowl.jpg`, `vegetables.jpg` (generic dish illustrations must remain clearly labeled as meal illustrations, not verified merchant photos).
- Real on-chain catalog and impact API endpoints (`/v1/product/catalog`, `/v1/product/impact`, `/v1/product/configuration`).
- Do not fabricate kitchen reviews, fake live counts, invented partner testimonials, or mainnet claims.

## Product Principles

1. **Dignity before charity**: Supporting and claiming a meal feel equally respected — never patronizing, never clinical.
2. **Real kitchens, clear status**: Dining windows (UTC+8), price per meal, remaining supportable portions, and claimable portions are immediately scannable.
3. **Verifiable without crypto jargon**: Escrow safety, gas sponsorship, and the 180-second settlement rule are explained in plain human language.
4. **Tactile clarity ("juice")**: Interactive states — hover, active press, filter transitions, search feedback, modal entry — respond crisply while respecting `prefers-reduced-motion`.

## Accessibility & Inclusion

- Keyboard navigable across all links, filters, menus, and dialogs (focus trap, Escape dismissal, focus restoration).
- Minimum 44px touch targets on mobile and desktop controls.
- WCAG AA contrast (≥4.5:1 body text, ≥3:1 large text), skip-to-content link, clear `aria-current` / `aria-pressed` / `role="alert"` / `role="status"` semantics, and full `prefers-reduced-motion` compliance.
